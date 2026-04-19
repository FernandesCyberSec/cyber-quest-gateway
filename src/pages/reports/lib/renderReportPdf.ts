import { jsPDF } from "jspdf";

interface PdfTable {
  /** Column headers in display order. */
  headers: string[];
  /** Each row: same length as headers. */
  rows: string[][];
  /** Optional column widths (relative weights). */
  widths?: number[];
}

interface PdfSection {
  heading: string;
  body?: string;
  bullets?: string[];
  fields?: Array<{ label: string; value: string }>;
  table?: PdfTable;
}

interface PdfOptions {
  title: string;
  subtitle?: string;
  legalLine: string;
  org?: string;
  author?: string;
  sections: PdfSection[];
  /** Hex-like accent color (RGB). Defaults to amber. */
  accent?: [number, number, number];
}

/**
 * Renders a structured A4 PDF used by every report template. Centralises
 * pagination, headers, footer with page numbers, and section rendering so
 * each template only declares its content.
 */
export function renderReportPdf(opts: PdfOptions): jsPDF {
  const accent = opts.accent ?? [245, 158, 11];
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  let y = margin;

  // Top accent bar
  doc.setFillColor(accent[0], accent[1], accent[2]);
  doc.rect(0, 0, pageW, 6, "F");

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(30, 30, 40);
  doc.text(opts.title, margin, y + 28);
  y += 40;

  if (opts.subtitle) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(110, 110, 120);
    doc.text(opts.subtitle, margin, y);
    y += 14;
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 130);
  doc.text(opts.legalLine, margin, y);
  y += 12;

  doc.text(`Date: ${new Date().toISOString().slice(0, 10)}`, margin, y);
  if (opts.org) doc.text(`Org: ${opts.org}`, margin + 200, y);
  if (opts.author) doc.text(`Author: ${opts.author}`, margin + 380, y);
  y += 24;

  const ensureSpace = (need: number) => {
    if (y + need > pageH - margin) { doc.addPage(); y = margin; }
  };

  for (const sec of opts.sections) {
    ensureSpace(40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(40, 40, 60);
    doc.text(sec.heading, margin, y);
    y += 6;
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(1);
    doc.line(margin, y, margin + 50, y);
    y += 16;

    if (sec.body) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10.5);
      doc.setTextColor(60, 60, 70);
      const lines = doc.splitTextToSize(sec.body, pageW - margin * 2);
      for (const line of lines) {
        ensureSpace(14);
        doc.text(line, margin, y);
        y += 14;
      }
      y += 6;
    }

    if (sec.fields?.length) {
      doc.setFontSize(10);
      for (const f of sec.fields) {
        ensureSpace(28);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(40, 40, 60);
        doc.text(f.label, margin, y);
        y += 12;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(60, 60, 70);
        const val = f.value || "—";
        const lines = doc.splitTextToSize(val, pageW - margin * 2);
        for (const line of lines) {
          ensureSpace(13);
          doc.text(line, margin, y);
          y += 13;
        }
        y += 6;
      }
    }

    if (sec.bullets?.length) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10.5);
      doc.setTextColor(60, 60, 70);
      for (const b of sec.bullets) {
        const lines = doc.splitTextToSize(`• ${b}`, pageW - margin * 2 - 10);
        for (const line of lines) {
          ensureSpace(14);
          doc.text(line, margin + 10, y);
          y += 14;
        }
      }
      y += 6;
    }

    y += 8;
  }

  // Footer with page numbers
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`${opts.title} · ${p}/${total}`, pageW / 2, pageH - 18, { align: "center" });
    doc.text("CyberStart Student — generated locally, no data transmitted.", pageW / 2, pageH - 8, { align: "center" });
  }

  return doc;
}
