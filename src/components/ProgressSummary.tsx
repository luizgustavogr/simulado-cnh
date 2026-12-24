import type { Bank } from "../hooks/useBank";
import type { Progress } from "../hooks/useProgress";

interface Props {
  bank: Bank;
  progress: Progress;
  daysLeft: number | null;
}

export function ProgressSummary({ bank, progress, daysLeft }: Props) {
  const total = bank.official.length;
  const seen = bank.official.filter((q) => progress.seen[q.id] !== undefined);
  const right = seen.filter((q) => progress.seen[q.id]).length;
  const left = total - seen.length;
  return (
    <div className="prog">
      <div>
        <b>
          {seen.length} de {total}
        </b>
        <span>oficiais já vistas</span>
      </div>
      <div>
        <b>{seen.length ? `${Math.round((right / seen.length) * 100)}%` : "–"}</b>
        <span>de acerto na última resposta (passa com 67%)</span>
      </div>
      {daysLeft !== null && daysLeft > 0 && left > 0 && (
        <div>
          <b>{Math.ceil(left / daysLeft)} por dia</b>
          <span>para ver todas até a prova</span>
        </div>
      )}
      <div>
        <label htmlFor="exam-date">Data da sua prova</label>
        <input
          id="exam-date"
          type="date"
          value={progress.examDate}
          onChange={(e) => progress.setExamDate(e.target.value)}
        />
      </div>
    </div>
  );
}
