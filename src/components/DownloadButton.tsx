import { useState } from "react";
import { downloadExam } from "../lib/examPdf";
import type { PrintedExam } from "../lib/exams";
import type { SignMap } from "../lib/types";

interface Props {
  exam: PrintedExam;
  signs: SignMap;
  label: string;
}

export function DownloadButton({ exam, signs, label }: Props) {
  const [state, setState] = useState<"idle" | "working" | "failed">("idle");

  async function download() {
    setState("working");
    try {
      await downloadExam(exam, signs);
      setState("idle");
    } catch (error) {
      console.error("Could not create the PDF", error);
      setState("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={state === "working"}
        aria-label={`${label} do simulado ${exam.number}`}
        onClick={download}
      >
        {state === "working" ? "Gerando…" : label}
      </button>
      {state === "failed" && (
        <span role="alert" className="small">
          Não consegui gerar o PDF. Confira a internet e tente de novo.
        </span>
      )}
    </>
  );
}
