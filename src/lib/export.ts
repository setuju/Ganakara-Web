/**
 * Client-side export helpers for Ganakara.
 * - CSV: via papaparse, UTF-8 BOM for Excel compatibility
 * - PDF: via jspdf + jspdf-autotable, brand-styled header
 *
 * Zero API calls — operates entirely on data already fetched by the page.
 */
import Papa from 'papaparse';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export interface ExportableTransaction {
  id: string;
  amount: string | number;
  type: 'income' | 'expense';
  category: string;
  raw_text?: string;
  occurred_at: string;
  runningBalance?: number;
}

export interface PdfExportOptions {
  title: string;
  subtitle?: string;
  includeRunningBalance?: boolean;
}

function amountNum(tx: ExportableTransaction): number {
  const a = typeof tx.amount === 'number' ? tx.amount : parseFloat(tx.amount);
  return Number.isFinite(a) ? a : 0;
}

function formatRupiah(n: number): string {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function dateStamp(): string {
  return new Date().toISOString().slice(0, 10);
}

export function exportToCsv(rows: ExportableTransaction[], filename?: string) {
  const data = rows.map((tx) => ({
    Tanggal: formatDate(tx.occurred_at),
    Keterangan: (tx.raw_text || '').replace(/\r?\n/g, ' '),
    Kategori: tx.category,
    Tipe: tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
    Nominal: amountNum(tx),
  }));
  const csv = Papa.unparse(data, { header: true, delimiter: ',', newline: '\r\n' });
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const name = filename || `ganakara-export-${dateStamp()}.csv`;
  triggerDownload(blob, name.endsWith('.csv') ? name : name + '.csv');
}

export function exportToPdf(
  rows: ExportableTransaction[],
  opts: PdfExportOptions,
  filename?: string,
) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // Brand header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(0, 82, 204);
  doc.text('Ganakara', 14, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text(opts.title, 14, 25);

  let y = 29;
  if (opts.subtitle) {
    doc.setFontSize(9);
    doc.setTextColor(110, 110, 110);
    doc.text(opts.subtitle, 14, y);
    y += 5;
  }

  // Summary block
  const income = rows.filter((r) => r.type === 'income').reduce((s, r) => s + amountNum(r), 0);
  const expense = rows.filter((r) => r.type === 'expense').reduce((s, r) => s + amountNum(r), 0);
  const net = income - expense;

  doc.setFontSize(9);
  doc.setTextColor(30, 30, 30);
  doc.text(`Total Pemasukan   : ${formatRupiah(income)}`, 14, y + 3);
  doc.text(`Total Pengeluaran : ${formatRupiah(expense)}`, 14, y + 8);
  doc.setFont('helvetica', 'bold');
  doc.text(`Saldo Akhir       : ${formatRupiah(net)}`, 14, y + 13);
  doc.setFont('helvetica', 'normal');

  const tableStartY = y + 18;

  const head = opts.includeRunningBalance
    ? [['Tanggal', 'Keterangan', 'Kategori', 'Nominal', 'Saldo Berjalan']]
    : [['Tanggal', 'Keterangan', 'Kategori', 'Nominal']];

  const body = rows.map((tx) => {
    const amt = amountNum(tx);
    const sign = tx.type === 'income' ? '+' : '-';
    const text = (tx.raw_text || '').replace(/\r?\n/g, ' ').slice(0, 45);
    const base: string[] = [
      formatDate(tx.occurred_at),
      text,
      tx.category,
      `${sign} ${formatRupiah(amt)}`,
    ];
    if (opts.includeRunningBalance) base.push(formatRupiah(tx.runningBalance ?? 0));
    return base;
  });

  autoTable(doc, {
    head,
    body,
    startY: tableStartY,
    styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak' },
    headStyles: { fillColor: [0, 82, 204], textColor: 255, fontStyle: 'bold', fontSize: 8 },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    columnStyles: opts.includeRunningBalance
      ? { 0: { cellWidth: 22 }, 2: { cellWidth: 32 }, 3: { cellWidth: 30, halign: 'right' }, 4: { cellWidth: 30, halign: 'right' } }
      : { 0: { cellWidth: 22 }, 2: { cellWidth: 32 }, 3: { cellWidth: 30, halign: 'right' } },
    margin: { left: 14, right: 14 },
    didDrawPage: (data) => {
      doc.setFontSize(7);
      doc.setTextColor(140, 140, 140);
      doc.text(`Dicetak pada ${new Date().toLocaleString('id-ID')}`, 14, pageH - 8);
      doc.text(`Halaman ${data.pageNumber}`, pageW - 24, pageH - 8);
    },
  });

  const name = filename || `ganakara-export-${dateStamp()}.pdf`;
  doc.save(name.endsWith('.pdf') ? name : name + '.pdf');
}
