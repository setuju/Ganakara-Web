#!/bin/bash
WEB_URL="http://localhost:3000"
API_URL="http://localhost:3001"
MOCK_ID="11111111-1111-1111-1111-111111111111"

PASS=0; FAIL=0; TOTAL=0
GREEN='\033[0;32m'; RED='\033[0;31m'; YELLOW='\033[1;33m'; NC='\033[0m'

check_web() {
  TOTAL=$((TOTAL+1))
  local html=$(curl -s --max-time 10 "$WEB_URL$2")
  if echo "$html" | grep -qi "$3"; then
    echo -e "  ${GREEN}✅ PASS${NC} : $1"
    PASS=$((PASS+1))
  else
    echo -e "  ${RED}❌ FAIL${NC} : $1"
    local preview=$(echo "$html" | tr -d '\n' | cut -c 1-100)
    echo -e "     ${YELLOW}Preview HTML:${NC} ${preview}..."
    FAIL=$((FAIL+1))
  fi
}

check_api() {
  TOTAL=$((TOTAL+1))
  local response=$(curl -s --max-time 10 -H "x-user-id: $MOCK_ID" "$API_URL$2")
  if echo "$response" | grep -qi "$3"; then
    echo -e "  ${GREEN}✅ PASS${NC} : $1"
    PASS=$((PASS+1))
  else
    echo -e "  ${RED}❌ FAIL${NC} : $1"
    FAIL=$((FAIL+1))
  fi
}

# FASE WARM-UP: Paksa Next.js mengompilasi semua rute sebelum diuji
echo ""
echo -e "${YELLOW}[🔥 WARM-UP] Memaksa Next.js mengompilasi semua halaman...${NC}"
URLS=("/id" "/id/journal" "/id/ledger" "/id/reports" "/id/currency" "/en" "/en/journal" "/en/ledger" "/en/reports" "/en/currency")
for url in "${URLS[@]}"; do
  echo -n "     $url: "
  for i in {1..40}; do
    CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 "$WEB_URL$url" 2>/dev/null)
    if [ "$CODE" = "200" ]; then echo -e "${GREEN}Ready${NC}"; break; fi
    echo -n "."
    sleep 1
  done
done
echo ""

echo "════════════════════════════════════════════════════════════"
echo " 🧪 LOCAL SMOKETEST (API & WEB)"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "[🔌 API Health & Data]"
check_api "API Health" "/health" '"status":"healthy"'
check_api "API Currency Rates" "/currency-rates" '"base":"IDR"'
check_api "API Transactions" "/transactions" '"data":\['

echo ""
echo "[🇮🇩 BAHASA INDONESIA (ID)]"
check_web "Dashboard ID" "/id" "Selamat datang"
check_web "Journal ID" "/id/journal" "Jurnal Transaksi"
check_web "Ledger ID" "/id/ledger" "Buku Besar"
check_web "Reports ID" "/id/reports" "Laporan"
check_web "Currency ID" "/id/currency" "Kurs Mata Uang"

echo ""
echo "[🇬🇧 BAHASA INGGRIS (EN)]"
check_web "Dashboard EN" "/en" "Welcome back"
check_web "Journal EN" "/en/journal" "Transaction Journal"
check_web "Ledger EN" "/en/ledger" "General Ledger"
check_web "Reports EN" "/en/reports" "Analytics"
check_web "Currency EN" "/en/currency" "Exchange Rates"

echo ""
echo "════════════════════════════════════════════════════════════"
if [ "$FAIL" -eq 0 ]; then echo -e " ${GREEN}✅ ALL TESTS PASS ($PASS/$TOTAL)${NC}"
else echo -e " ${RED}❌ $FAIL TESTS FAILED ($PASS/$TOTAL PASS)${NC}"; fi
echo "════════════════════════════════════════════════════════════"

if [ "$FAIL" -gt 0 ]; then exit 1; fi
