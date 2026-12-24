import { useMemo, useState } from "react";
import { DownloadButton } from "../components/DownloadButton";
import { ExamPreview } from "../components/ExamPreview";
import type { Bank } from "../hooks/useBank";
import { type PrintedExam, buildExams } from "../lib/exams";

export function ExamsPage({ bank }: { bank: Bank }) {
  const exams = useMemo(() => buildExams(bank.official), [bank.official]);
  const [open, setOpen] = useState<PrintedExam | null>(null);

  return (
    <section>
      <h2>Simulados em PDF</h2>
      <p className="muted">
        São 50 simulados de 30 questões. Juntos, eles passam pelas 1.500 questões oficiais sem repetir
        nenhuma. O gabarito comentado fica nas últimas páginas de cada PDF.
      </p>
      {bank.status === "loading" && <p className="muted">Carregando as questões oficiais…</p>}
      {bank.status === "error" && (
        <div className="note">Não consegui carregar as questões oficiais. Recarregue a página.</div>
      )}
      <div className="exams">
        {exams.map((exam) => (
          <div className="card" key={exam.number}>
            <h3>Simulado {exam.number}</h3>
            <span className="muted">{exam.questions.length} questões + gabarito</span>
            <div className="bar">
              <button
                type="button"
                className="pri"
                aria-label={`Visualizar simulado ${exam.number}`}
                onClick={() => setOpen(exam)}
              >
                Visualizar
              </button>
              <DownloadButton exam={exam} signs={bank.signs} label="Baixar" />
            </div>
          </div>
        ))}
      </div>
      {open && <ExamPreview exam={open} signs={bank.signs} onClose={() => setOpen(null)} />}
    </section>
  );
}
