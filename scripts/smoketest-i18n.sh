#!/bin/bash
URL="${1:-https://ganakara-web.vercel.app}"
PASS=0; FAIL=0; TOTAL=0
GREEN='\033[0;32m'; RED='\033[0;31m'; NC='\033[0m'

check() {
  TOTAL=$((TOTAL+1))
  local html=$(curl -s --max-time 10 "$2")
  if echo "$html" | grep -qi "$3"; then
    echo -e "  ${GREEN}✅ PASS${NC} : $1"; PASS=$((PASS+1))
  else
    echo -e "  ${RED}❌ FAIL${NC} : $1 (Missing: '$3')"; FAIL=$((FAIL+1))
  fi
}

echo "════════════════════════════════════════════════════════════"
echo " 🧪 GANAKARA SMOKETEST - ALL PAGES"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "[🇮🇩 BAHASA INDONESIA (ID)]"
check "Dashboard ID" "$URL/id" "Selamat datang kembali"
check "Journal ID" "$URL/id/journal" "Jurnal Transaksi"
check "Ledger ID" "$URL/id/ledger" "Buku Besar"
check "Reports ID" "$URL/id/reports" "Laporan"
check "Currency ID" "$URL/id/currency" "Kurs Mata Uang"

echo ""
echo "[🇬🇧 BAHASA INGGRIS (EN)]"
check "Dashboard EN" "$URL/en" "Welcome back"
check "Journal EN" "$URL/en/journal" "Transaction Journal"
check "Ledger EN" "$URL/en/ledger" "General Ledger"
check "Reports EN" "$URL/en/reports" "Analytics"
check "Currency EN" "$URL/en/currency" "Exchange Rates"

echo ""
echo "[📊 API & DATA]"
# Cek apakah API berhasil mengembalikan rate
API_RATE=$(curl -s "https://ganakara-api.onrender.com/currency-rates" | grep -o '"USD":[0-9.]*')
if [ -n "$API_RATE" ]; then
  echo -e "  ${GREEN}✅ PASS${NC} : API Currency Rates ($API_RATE)"
  PASS=$((PASS+1))
else
  echo -e "  ${RED}❌ FAIL${NC} : API Currency Rates"
  FAIL=$((FAIL+1))
fi
TOTAL=$((TOTAL+1))

echo ""
echo "════════════════════════════════════════════════════════════"
if [ "$FAIL" -eq 0 ]; then echo -e " ${GREEN}✅ ALL TESTS PASS ($PASS/$TOTAL)${NC}"
else echo -e " ${RED}❌ $FAIL TESTS FAILED ($PASS/$TOTAL PASS)${NC}"; fi
echo "════════════════════════════════════════════════════════════"
