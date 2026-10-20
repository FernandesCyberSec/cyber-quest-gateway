import { jsPDF } from "jspdf";
import { addPdfFooter } from "@/shared/lib/pdfFooter";
import type { ReportTemplate } from "./types";

export function createTemplatePdf(tpl: ReportTemplate, lang: "pt" | "en") {
  const pick = (pt: string, en: string) => lang === "pt" ? pt : en;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 48;
  const width = doc.internal.pageSize.getWidth() - margin * 2;
  const bottom = doc.internal.pageSize.getHeight() - 76;
  let y = margin;
  const write = (text: string, size = 11, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    const lines: string[] = doc.splitTextToSize(text, width);
    for (const line of lines) {
      if (y + size * 1.4 > bottom) { doc.addPage(); y = margin; }
      doc.text(line, margin, y);
      y += size * 1.4;
    }
    y += 8;
  };
  write(pick(tpl.titlePt, tpl.titleEn), 20, true);
  write(pick(tpl.purposePt, tpl.purposeEn));
  write(`${pick("Base normativa", "Standard basis")}: ${tpl.basis}`);
  write(pick("Organização: ____   Versão: ____   Data: ____   Classificação: ____", "Organisation: ____   Version: ____   Date: ____   Classification: ____"));
  for (const section of tpl.sections) {
    if (y + 70 > bottom) { doc.addPage(); y = margin; }
    write(pick(section.headingPt, section.headingEn), 14, true);
    const fields = lang === "pt" ? section.fieldsPt : section.fieldsEn;
    for (const field of fields) {
      // Table columns become labelled blank fields, keeping every column legible.
      for (const label of field.split("|")) write(`${label.trim()}: ____________________`);
    }
  }
  addPdfFooter(doc, { lang });
  return doc;
}