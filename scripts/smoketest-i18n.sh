#!/bin/bash
# =========================================================
# Ganakara i18n Smoke Test
# Verifikasi teks ID dan EN di production.
# Penggunaan: ./smoketest-i18n.sh [BASE_URL]
# =========================================================

URL="${1:-https://ganakara-web.vercel.app}"
PASS=0
FAIL=0
TOTAL=0

# Warna
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

check() {
  local desc="$1"
  local url="$2"
  local expected="$3"
  TOTAL=$((TOTAL+1))
  
  # Ambil HTML
  local html=$(curl -s --max-time 10 "$url")
  
  if echo "$html" | grep -qi "$expected"; then
    echo -e "  ${GREEN}✅ PASS${NC} : $desc"
    PASS=$((PASS+1))
  else
    echo -e "  ${RED}❌ FAIL${NC} : $desc"
    echo "         Mengharapkan teks: '$expected' di $url"
    FAIL=$((FAIL+1))
  fi
}

echo "════════════════════════════════════════════════════════════"
echo " 🧪 GANAKARA i18n SMOKETEST"
echo " URL: $URL"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "[🇮🇩 BAHASA INDONESIA (ID)]"
# Dashboard
check "Dashboard ID: Judul & Selamat Datang" "$URL/id" "Selamat datang kembali"
check "Dashboard ID: QuickInput Placeholder" "$URL/id" "Ketik, ucapkan, atau scan struk"
# Journal
check "Journal ID: Judul Jurnal" "$URL/id/journal" "Jurnal Transaksi"
check "Journal ID: Tombol Tambah" "$URL/id/journal" "Tambah Transaksi"
# Ledger
check "Ledger ID: Judul Buku Besar" "$URL/id/ledger" "Buku Besar (Ledger)"
check "Ledger ID: Filter Bulan" "$URL/id/ledger" "Bulan Ini"
# Reports
check "Reports ID: Judul Laporan" "$URL/id/reports" "Laporan"
check "Reports ID: KPI Pemasukan" "$URL/id/reports" "Total Pemasukan"

echo ""
echo "[🇬🇧 BAHASA INGGRIS (EN)]"
# Dashboard
check "Dashboard EN: Judul & Welcome" "$URL/en" "Welcome back"
check "Dashboard EN: QuickInput Placeholder" "$URL/en" "Type, speak, or scan a receipt"
# Journal
check "Journal EN: Judul Jurnal" "$URL/en/journal" "Transaction Journal"
check "Journal EN: Tombol Tambah" "$URL/en/journal" "Add Transaction"
# Ledger
check "Ledger EN: Judul Buku Besar" "$URL/en/ledger" "General Ledger"
check "Ledger EN: Filter Bulan" "$URL/en/ledger" "This Month"
# Reports
check "Reports EN: Judul Laporan" "$URL/en/reports" "Analytics"
check "Reports EN: KPI Pemasukan" "$URL/en/reports" "Total Income"


echo ""
echo "[💱 CURRENCY PAGE]"
check "Currency ID: Judul Kurs" "$URL/id/currency" "Kurs Mata Uang"
check "Currency EN: Judul Kurs" "$URL/en/currency" "Exchange Rates"
echo ""
echo "[💱 FORMAT MATA UANG]"
check "Currency ID: Format Rupiah" "$URL/id/reports" "Rp"
check "Currency EN: Format Dollar/Pound (Tergantung setting default EN)" "$URL/en/reports" "$"

echo ""
echo "════════════════════════════════════════════════════════════"
if [ "$FAIL" -eq 0 ]; then
  echo -e " ${GREEN}✅ SEMUA TEST LULUS ($PASS/$TOTAL)${NC}"
else
  echo -e " ${RED}❌ ADA TEST GAGAL ($PASS/$TOTAL PASS)${NC}"
fi
echo "════════════════════════════════════════════════════════════"
