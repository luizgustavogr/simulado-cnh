import { Bar } from "../components/Bar";
import { SUMMARY } from "../data/summary";
import { MODULES, MODULE_IDS, TOPICS, TOPIC_IDS } from "../data/topics";
import type { Bank } from "../hooks/useBank";
import type { Quiz } from "../hooks/useQuiz";
import { goToQuiz } from "../hooks/useRoute";
import { EXAM_SIZE } from "../lib/quiz";

const SPEEDS = [
  ["Trânsito rápido (urbana)", "80 km/h"],
  ["Arterial (urbana)", "60 km/h"],
  ["Coletora (urbana)", "40 km/h"],
  ["Local (urbana)", "30 km/h"],
  ["Rodovia pista dupla: carro, camioneta, moto", "110 km/h"],
  ["Rodovia pista dupla: demais veículos", "90 km/h"],
  ["Rodovia pista simples: carro, camioneta, moto", "100 km/h"],
  ["Rodovia pista simples: demais veículos", "90 km/h"],
  ["Estrada (não pavimentada)", "60 km/h"],
];

function BankStats({ bank, quiz }: { bank: Bank; quiz: Quiz }) {
  const { official } = bank;
  const modules = MODULE_IDS.map((id) => ({
    id,
    count: official.filter((q) => q.module === id).length,
  })).sort((a, b) => b.count - a.count);
  const topics = TOPIC_IDS.map((id) => ({ id, count: official.filter((q) => q.topic === id).length }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <h2>O que mais aparece no banco oficial</h2>
      <p className="muted">
        A prova sorteia 30 questões deste banco. A Senatran não divulga quantas saem de cada tema, então a
        melhor medida pública é o tamanho de cada módulo. A coluna da direita mostra quantas cairiam se o
        sorteio seguir a proporção.
      </p>
      <div className="weights">
        {modules.map(({ id, count }) => (
          <div className="row" key={id}>
            <span>
              {MODULES[id].name}
              <br />
              <span className="muted">{count} questões</span>
            </span>
            <Bar value={count} max={modules[0].count} />
            <span className="v">
              ~{Math.round((count / official.length) * EXAM_SIZE)} de {EXAM_SIZE}
            </span>
          </div>
        ))}
      </div>
      <h3>Assuntos por número de questões</h3>
      <p className="muted">
        As 1.500 questões foram classificadas por palavras-chave, então os números por assunto são
        aproximados. As páginas são da apostila nacional.
      </p>
      <div>
        {topics.map(({ id, count }) => (
          <div className="top" key={id}>
            <span>
              {TOPICS[id].name}
              <small>apostila, p. {TOPICS[id].pages}</small>
            </span>
            <Bar value={count} max={topics[0].count} />
            <span className="v">{count}</span>
            <button
              type="button"
              aria-label={`Treinar ${TOPICS[id].name}`}
              onClick={() => {
                quiz.startPractice({ topic: id, filter: "todas" });
                goToQuiz();
              }}
            >
              Treinar
            </button>
          </div>
        ))}
      </div>
      <h3>Onde o gabarito oficial diverge</h3>
      <p className="muted">Cinco questões têm problema conhecido. Na prova, marque o gabarito do banco.</p>
      <div>
        {official
          .filter((q) => q.note)
          .map((q) => (
            <div className="rev" key={q.id}>
              <div style={{ fontWeight: 600 }}>{q.text}</div>
              <div>
                <b className="ok">Gabarito:</b> {q.options[q.correct]}
              </div>
              <div className="muted">{q.note}</div>
            </div>
          ))}
      </div>
    </>
  );
}

export function SummaryPage({ bank, quiz }: { bank: Bank; quiz: Quiz }) {
  return (
    <section>
      {bank.official.length > 0 && <BankStats bank={bank} quiz={quiz} />}
      <h3>O que decorar</h3>
      <div className="grid2" style={{ marginTop: 18 }}>
        {SUMMARY.map((block) => (
          <div className="card" key={block.title}>
            <h3 style={{ marginTop: 0 }}>{block.title}</h3>
            <ul className="facts2">
              {block.facts.map((fact) => (
                <li key={fact.label}>
                  {fact.label}: <b style={{ whiteSpace: "normal" }}>{fact.value}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h3>Velocidades sem placa</h3>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Via</th>
              <th>Máxima</th>
              <th>Mínima</th>
            </tr>
          </thead>
          <tbody>
            {SPEEDS.map(([road, max], i) => (
              <tr key={road}>
                <td>{road}</td>
                <td>{max}</td>
                {i === 0 && (
                  <td rowSpan={SPEEDS.length}>Metade da máxima (ex.: arterial 60 → mínima 30)</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
