import { type PrintedExam, LETTERS, answerLetter } from "./exams";
import { signsOf } from "./bank";
import type { Sign, SignMap } from "./types";

type Color = [number, number, number];

const INK: Color = [21, 25, 28];
const GREEN: Color = [0, 101, 58];
const GRAY: Color = [77, 90, 85];
const LINE: Color = [217, 224, 220];
const WHITE: Color = [255, 255, 255];

// A4, in points.
const PAGE_WIDTH = 595.28;
const LEFT = 48;
const WIDTH = 499;
const TOP = 56;
const BOTTOM = 786;
const SIGN_SIZE = 72;

const REPLACEMENTS: Record<string, string> = {
  "“": '"',
  "”": '"',
  "‘": "'",
  "’": "'",
  "–": "-",
  "—": "-",
  "…": "...",
  "≥": ">=",
  "≤": "<=",
  "→": "->",
};

/** The PDF's built-in font only has Latin-1 characters. */
export const toLatin1 = (text: string): string =>
  text.replace(/[^\n\x20-\xff]/g, (char) => REPLACEMENTS[char] ?? "");

interface Picture {
  data: string;
  /** Width over height. */
  ratio: number;
}

/** jsPDF doesn't draw SVG: the sign goes through a canvas. */
async function rasterize(sign: Sign): Promise<Picture> {
  const image = new Image();
  image.src = sign.src;
  await image.decode();
  const scale = 220 / Math.max(image.naturalWidth, image.naturalHeight);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL("image/jpeg", 0.9), ratio: canvas.width / canvas.height };
}

/** The exam as an A4 PDF: questions first, then the answers on pages of their own. */
export async function createExamPdf(exam: PrintedExam, signs: SignMap): Promise<Blob> {
  // Loaded only when someone asks for a PDF: it is bigger than the rest of the site.
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const title = `Simulado ${exam.number}`;
  let y = 0;

  const font = (size: number, bold: boolean, color: Color) => {
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
  };
  const wrap = (text: string, width: number, size: number, bold = false): string[] => {
    font(size, bold, INK);
    return pdf.splitTextToSize(toLatin1(text), width) as string[];
  };
  const height = (lines: string[], size: number) => lines.length * size * 1.32;
  const write = (lines: string[], x: number, size: number, bold = false, color = INK) => {
    font(size, bold, color);
    for (const line of lines) {
      pdf.text(line, x, y + size * 0.8);
      y += size * 1.32;
    }
  };
  const newPage = () => {
    pdf.addPage();
    y = TOP;
  };
  /** Keeps a block whole: if it doesn't fit, it starts on the next page. */
  const reserve = (space: number) => {
    if (y + space > BOTTOM) newPage();
  };

  pdf.setProperties({ title: `${title} - CNH` });
  pdf.setFillColor(...GREEN);
  pdf.rect(0, 0, PAGE_WIDTH, 92, "F");
  font(24, true, WHITE);
  pdf.text(title, LEFT, 44);
  font(11, false, WHITE);
  pdf.text("Prova teórica da CNH: questões do banco nacional da Senatran", LEFT, 62);
  pdf.text("Material de estudo independente, sem vínculo com o Detran ou a Senatran", LEFT, 77);
  y = 112;
  write(
    ["Data: ____/____/______        Tempo: 60 minutos        Acertos: ______ de 30 (passa com 20)"],
    LEFT,
    11,
    false,
    GRAY,
  );
  y += 14;

  for (const [i, { question, order }] of exam.questions.entries()) {
    const text = wrap(`${i + 1}. ${question.text}`, WIDTH, 11.5, true);
    const options = order.map((o) => wrap(question.options[o], WIDTH - 24, 11));
    const pictures = await Promise.all(signsOf(question, signs).map(rasterize));
    reserve(
      height(text, 11.5) +
        4 +
        (pictures.length ? SIGN_SIZE + 8 : 0) +
        options.reduce((sum, lines) => sum + height(lines, 11) + 3, 0),
    );
    write(text, LEFT, 11.5, true);
    y += 4;
    if (pictures.length) {
      pictures.forEach(({ data, ratio }, k) => {
        const h = ratio > 1 ? SIGN_SIZE / ratio : SIGN_SIZE;
        pdf.addImage(data, "JPEG", LEFT + k * 90, y, h * ratio, h);
      });
      y += SIGN_SIZE + 8;
    }
    options.forEach((lines, k) => {
      font(11, true, GREEN);
      pdf.text(`${LETTERS[k]})`, LEFT + 4, y + 8.8);
      write(lines, LEFT + 24, 11);
      y += 3;
    });
    y += 13;
  }

  newPage();
  write(["Gabarito"], LEFT, 20, true, GREEN);
  y += 6;
  const cell = { width: WIDTH / 10, height: 26 };
  exam.questions.forEach((printed, i) => {
    const x = LEFT + (i % 10) * cell.width;
    const top = y + Math.floor(i / 10) * cell.height;
    pdf.setDrawColor(...LINE);
    pdf.rect(x, top, cell.width, cell.height);
    font(11, false, GRAY);
    pdf.text(String(i + 1), x + 7, top + 17);
    font(12, true, GREEN);
    pdf.text(answerLetter(printed), x + 30, top + 17);
  });
  y += Math.ceil(exam.questions.length / 10) * cell.height + 20;

  write(["Comentários"], LEFT, 15, true, GREEN);
  y += 6;
  exam.questions.forEach((printed, i) => {
    const { question } = printed;
    const answer = wrap(
      `${i + 1}. ${answerLetter(printed)}) ${question.options[question.correct]}`,
      WIDTH,
      11,
      true,
    );
    const comment = wrap(question.explanation, WIDTH, 11);
    const note = question.note ? wrap(`Atenção: ${question.note}`, WIDTH, 11) : [];
    reserve(height([...answer, ...comment, ...note], 11));
    write(answer, LEFT, 11, true);
    write(comment, LEFT, 11, false, GRAY);
    write(note, LEFT, 11, false, GREEN);
    y += 8;
  });

  const pages = pdf.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page);
    font(10, false, GRAY);
    pdf.text(`${title} - página ${page} de ${pages}`, LEFT, 818);
  }
  return pdf.output("blob");
}

export async function downloadExam(exam: PrintedExam, signs: SignMap): Promise<void> {
  const url = URL.createObjectURL(await createExamPdf(exam, signs));
  const link = document.createElement("a");
  link.href = url;
  link.download = `simulado-cnh-${String(exam.number).padStart(2, "0")}.pdf`;
  link.click();
  // Not at once: some browsers only start reading the file after the click.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
