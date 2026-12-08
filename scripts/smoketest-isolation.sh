#!/bin/bash
# Multi-tenant workspace isolation smoke test
API_URL="${API_URL:-http://localhost:3001}"
PASS=0; FAIL=0; TOTAL=0
GREEN='\033[0;32m'; RED='\033[0;31m'; YELLOW='\033[1;33m'; NC='\033[0m'

check() {
  TOTAL=$((TOTAL+1))
  if [ "$2" = "$3" ]; then
    echo -e "  ${GREEN}✅ PASS${NC} : $1"
    PASS=$((PASS+1))
  else
    echo -e "  ${RED}❌ FAIL${NC} : $1 (expected='$2', got='$3')"
    FAIL=$((FAIL+1))
  fi
}

USER_A="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"
USER_B="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
TS=$(date +%s)
CAT_A="iso-a-$TS"
CAT_B="iso-b-$TS"

echo ""
echo "════════════════════════════════════════════════════════════"
echo " 🔒 WORKSPACE ISOLATION SMOKETEST"
echo "════════════════════════════════════════════════════════════"

echo ""
echo "[1] Create workspaces"
WS_A_ID=$(curl -s --max-time 10 -H "x-user-id: $USER_A" -H "Content-Type: application/json" \
  -X POST "$API_URL/workspaces" -d '{"name":"Iso WS A","type":"personal"}' \
  | grep -oE '"id":"[^"]+"' | head -1 | sed 's/"id":"//;s/"//')
WS_B_ID=$(curl -s --max-time 10 -H "x-user-id: $USER_B" -H "Content-Type: application/json" \
  -X POST "$API_URL/workspaces" -d '{"name":"Iso WS B","type":"personal"}' \
  | grep -oE '"id":"[^"]+"' | head -1 | sed 's/"id":"//;s/"//')
echo "   WS_A_ID=$WS_A_ID"
echo "   WS_B_ID=$WS_B_ID"

if [ -z "$WS_A_ID" ] || [ -z "$WS_B_ID" ]; then
  echo -e "  ${RED}❌ ABORT${NC}: workspace creation failed"
else
  check "WS_A created" "yes" "$([ -n "$WS_A_ID" ] && echo yes || echo no)"
  check "WS_B created" "yes" "$([ -n "$WS_B_ID" ] && echo yes || echo no)"

  echo ""
  echo "[2] Create transactions per workspace"
  curl -s --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A_ID" -H "Content-Type: application/json" \
    -X POST "$API_URL/transactions" \
    -d "{\"amount\":111,\"type\":\"expense\",\"category\":\"$CAT_A\",\"source\":\"manual\"}" > /dev/null
  curl -s --max-time 10 -H "x-user-id: $USER_B" -H "x-workspace-id: $WS_B_ID" -H "Content-Type: application/json" \
    -X POST "$API_URL/transactions" \
    -d "{\"amount\":222,\"type\":\"income\",\"category\":\"$CAT_B\",\"source\":\"manual\"}" > /dev/null

  RESP_A=$(curl -s --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A_ID" "$API_URL/transactions")
  RESP_B=$(curl -s --max-time 10 -H "x-user-id: $USER_B" -H "x-workspace-id: $WS_B_ID" "$API_URL/transactions")

  check "A sees $CAT_A"     "1" "$(echo "$RESP_A" | grep -c "$CAT_A" || true)"
  check "A does NOT see $CAT_B" "0" "$(echo "$RESP_A" | grep -c "$CAT_B" || true)"
  check "B sees $CAT_B"     "1" "$(echo "$RESP_B" | grep -c "$CAT_B" || true)"
  check "B does NOT see $CAT_A" "0" "$(echo "$RESP_B" | grep -c "$CAT_A" || true)"

  echo ""
  echo "[3] Cross-access (expect 403)"
  CODE_A2B=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_B_ID" "$API_URL/transactions")
  CODE_B2A=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 -H "x-user-id: $USER_B" -H "x-workspace-id: $WS_A_ID" "$API_URL/transactions")
  check "A → ws_B = 403" "403" "$CODE_A2B"
  check "B → ws_A = 403" "403" "$CODE_B2A"

  echo ""
  echo "[4] Same user, second workspace (isolation by workspace)"
  WS_A2_ID=$(curl -s --max-time 10 -H "x-user-id: $USER_A" -H "Content-Type: application/json" \
    -X POST "$API_URL/workspaces" -d '{"name":"Iso WS A2","type":"personal"}' \
    | grep -oE '"id":"[^"]+"' | head -1 | sed 's/"id":"//;s/"//')
  CAT_A2="iso-a2-$TS"
  if [ -n "$WS_A2_ID" ]; then
    curl -s --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A2_ID" -H "Content-Type: application/json" \
      -X POST "$API_URL/transactions" \
      -d "{\"amount\":333,\"type\":\"expense\",\"category\":\"$CAT_A2\",\"source\":\"manual\"}" > /dev/null
    RESP_A2=$(curl -s --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A2_ID" "$API_URL/transactions")
    RESP_A_FRESH=$(curl -s --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A_ID" "$API_URL/transactions")
    check "A sees $CAT_A2 in ws_A2"     "1" "$(echo "$RESP_A2" | grep -c "$CAT_A2" || true)"
    check "A does NOT see $CAT_A in ws_A2" "0" "$(echo "$RESP_A2" | grep -c "$CAT_A" || true)"
    check "A does NOT see $CAT_A2 in ws_A" "0" "$(echo "$RESP_A_FRESH" | grep -c "$CAT_A2" || true)"
  fi
fi

echo ""
echo "[5] POST /debts & /budgets (creation must not 500)"
DEBT_CODE=$(curl -s -o /tmp/iso_debt.json -w '%{http_code}' --max-time 10 \
  -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A_ID" -H "Content-Type: application/json" \
  -X POST "$API_URL/debts" \
  -d '{"type":"liability","counterparty":"IsoTest","principal":100000,"interestRate":0,"startDate":"2026-12-08","syncWithLedger":true}')
check "POST /debts (sync=true)" "201" "$DEBT_CODE"

BUDGET_CODE=$(curl -s -o /tmp/iso_budget.json -w '%{http_code}' --max-time 10 \
  -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A_ID" -H "Content-Type: application/json" \
  -X POST "$API_URL/budgets" \
  -d '{"name":"IsoTestBudget","targetAmount":50000,"timeframeValue":1,"timeframeUnit":"months","syncWithLedger":true}')
check "POST /budgets (sync=true)" "201" "$BUDGET_CODE"

TXS_SYNC=$(curl -s --max-time 10 -H "x-user-id: $USER_A" -H "x-workspace-id: $WS_A_ID" "$API_URL/transactions")
check "Debt sync-tx visible in ledger" "1" "$(echo "$TXS_SYNC" | grep -c 'Pinjaman dari IsoTest' || true)"
check "Budget sync-tx visible in ledger" "1" "$(echo "$TXS_SYNC" | grep -c 'Sinking Fund: IsoTestBudget' || true)"

echo ""
echo "════════════════════════════════════════════════════════════"
if [ "$FAIL" -eq 0 ]; then
  echo -e " ${GREEN}✅ ISOLATION PASS ($PASS/$TOTAL)${NC}"
else
  echo -e " ${RED}❌ $FAIL FAILED ($PASS/$TOTAL PASS)${NC}"
fi
echo "════════════════════════════════════════════════════════════"
if [ "$FAIL" -gt 0 ]; then exit 1; fi
