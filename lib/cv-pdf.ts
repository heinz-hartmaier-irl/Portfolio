import { siteContent } from "@/lib/site-content";
import type { Locale } from "@/lib/locale";

type PdfLine = {
  text: string;
  size?: number;
  gapAfter?: number;
};

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const LEFT_MARGIN = 48;
const TOP_START = 780;
const BOTTOM_MARGIN = 54;

function toPdfSafeAscii(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E]/g, "-");
}

function escapePdfText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text: string, maxLength = 84) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [""];

  const lines: string[] = [];
  let current = "";
  const words = cleaned.split(" ").flatMap((word) => {
    if (word.length <= maxLength) return [word];
    const chunks: string[] = [];
    for (let index = 0; index < word.length; index += maxLength) {
      chunks.push(word.slice(index, index + maxLength));
    }
    return chunks;
  });

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxLength && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function pushWrapped(lines: PdfLine[], text: string, size = 11, gapAfter = 0) {
  const wrapped = wrapText(toPdfSafeAscii(text));
  wrapped.forEach((line, index) => {
    lines.push({ text: line, size, gapAfter: index === wrapped.length - 1 ? gapAfter : 0 });
  });
}

function buildContentLines(locale: Locale) {
  const content = siteContent[locale];
  const profile = content.profile;
  const pages = content.pages;
  const lines: PdfLine[] = [];

  lines.push({ text: toPdfSafeAscii(profile.name), size: 22, gapAfter: 8 });
  pushWrapped(lines, profile.role, 13);
  pushWrapped(lines, profile.baseline, 11, 12);
  pushWrapped(lines, `Email: ${profile.email}`, 10);
  pushWrapped(lines, `GitHub: ${profile.github}`, 10);
  pushWrapped(lines, `LinkedIn: ${profile.linkedin}`, 10, 14);

  pushWrapped(lines, pages.about.sectionOneTitle, 15, 4);
  pushWrapped(lines, pages.about.sectionOneText.replace("{name}", profile.name), 11, 8);
  pushWrapped(lines, pages.about.sectionTwoTitle, 15, 4);
  pushWrapped(lines, pages.about.sectionTwoText, 11, 8);
  pushWrapped(lines, pages.education.title, 15, 4);
  pushWrapped(lines, pages.education.firstTitle, 11, 2);
  pushWrapped(lines, pages.education.firstText, 11, 4);
  pushWrapped(lines, pages.education.secondText, 11, 8);
  pushWrapped(lines, pages.experience.title, 15, 4);
  pushWrapped(lines, pages.experience.internshipHeading, 11, 2);
  pushWrapped(lines, pages.experience.internshipDescription, 11, 8);
  pushWrapped(lines, pages.skills.title, 15, 4);
  pushWrapped(lines, pages.skills.heading, 11, 8);

  return lines;
}

function paginateLines(lines: PdfLine[]) {
  const pages: PdfLine[][] = [[]];
  let cursorY = TOP_START;

  for (const line of lines) {
    const lineHeight = (line.size ?? 11) + 5 + (line.gapAfter ?? 0);
    if (cursorY - lineHeight < BOTTOM_MARGIN && pages[pages.length - 1].length > 0) {
      pages.push([]);
      cursorY = TOP_START;
    }
    pages[pages.length - 1].push(line);
    cursorY -= lineHeight;
  }

  return pages;
}

function buildPageStream(lines: PdfLine[], pageIndex: number, pageCount: number) {
  const commands = ["BT"];
  let cursorY = TOP_START;

  for (const line of lines) {
    const fontSize = line.size ?? 11;
    commands.push(`/F1 ${fontSize} Tf`);
    commands.push(`1 0 0 1 ${LEFT_MARGIN} ${cursorY} Tm`);
    commands.push(`(${escapePdfText(line.text)}) Tj`);
    cursorY -= fontSize + 5 + (line.gapAfter ?? 0);
  }

  commands.push("/F1 8 Tf");
  commands.push(`1 0 0 1 ${PAGE_WIDTH - 85} 28 Tm`);
  commands.push(`(Page ${pageIndex + 1} / ${pageCount}) Tj`);
  commands.push("ET");
  return commands.join("\n");
}

function buildPdfBytes(locale: Locale) {
  const pages = paginateLines(buildContentLines(locale));
  const pageObjectIds = pages.map((_, index) => 5 + index * 2);
  const objects: string[] = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
  ];

  pages.forEach((pageLines, index) => {
    const stream = buildPageStream(pageLines, index, pages.length);
    const streamLength = Buffer.byteLength(stream, "ascii");
    const contentObjectId = 4 + index * 2;
    const pageObjectId = contentObjectId + 1;
    objects.push(`<< /Length ${streamLength} >>\nstream\n${stream}\nendstream`);
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjectId} 0 R >>`
    );
    if (pageObjectId !== pageObjectIds[index]) {
      throw new Error("PDF page object references are inconsistent.");
    }
  });

  let document = "%PDF-1.4\n";
  const offsets: number[] = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(document, "ascii"));
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(document, "ascii");
  document += `xref\n0 ${objects.length + 1}\n`;
  document += "0000000000 65535 f \n";
  document += offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return new TextEncoder().encode(document);
}

export function buildCvPdf(locale: Locale) {
  return buildPdfBytes(locale);
}
