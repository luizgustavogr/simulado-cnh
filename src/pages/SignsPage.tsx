import { type ReactNode, useState } from "react";
import type { Bank } from "../hooks/useBank";
import type { Quiz } from "../hooks/useQuiz";
import { goToQuiz } from "../hooks/useRoute";
import { shuffle } from "../lib/shuffle";

const GROUPS = [
  { title: "Regulamentação", prefix: "R" },
  { title: "Advertência", prefix: "A" },
];

const FONT = "Overpass, sans-serif";

/** Indication signs are drawn here: the bank has no pictures of them. */
const INDICATION: { name: string; drawing: ReactNode }[] = [
  {
    name: "Indicação de destino (verde)",
    drawing: (
      <>
        <rect x="4" y="22" width="92" height="56" rx="6" fill="#00653a" stroke="#fff" strokeWidth="2" />
        <rect x="8" y="26" width="84" height="48" rx="4" fill="none" stroke="#fff" strokeWidth="2" />
        <text x="42" y="56" fontSize="15" fill="#fff" textAnchor="middle" fontFamily={FONT} fontWeight="600">
          Centro
        </text>
        <polygon points="72,42 84,50 72,58" fill="#fff" />
      </>
    ),
  },
  {
    name: "Serviço auxiliar (azul): hospital",
    drawing: (
      <>
        <rect x="14" y="14" width="72" height="72" rx="6" fill="#1f5fae" />
        <rect x="24" y="24" width="52" height="52" rx="3" fill="#fff" />
        <text x="50" y="66" fontSize="40" fontWeight="800" fill="#1f5fae" textAnchor="middle" fontFamily={FONT}>
          H
        </text>
      </>
    ),
  },
  {
    name: "Atrativo turístico (marrom)",
    drawing: (
      <>
        <rect x="14" y="14" width="72" height="72" rx="6" fill="#7a4a24" />
        <path d="M28 70 L44 40 L54 56 L62 46 L74 70 Z" fill="#fff" />
      </>
    ),
  },
];

const HEADING = { gridColumn: "1 / -1", margin: "8px 0 0" };

interface TileProps {
  /** Practises the questions about this sign. */
  onPractice: () => void;
  picture: ReactNode;
  testing: boolean;
  children: ReactNode;
}

/** In test mode, a click reveals the name; otherwise it goes to the questions. */
function Tile({ picture, testing, onPractice, children }: TileProps) {
  const [shown, setShown] = useState(false);
  const content = (
    <>
      {picture}{" "}
      <span className="n">{children}</span>
    </>
  );
  if (!testing) {
    return (
      <button type="button" className="sg" title="Treinar questões desta placa" onClick={onPractice}>
        {content}
      </button>
    );
  }
  return (
    <button type="button" className={shown ? "sg show" : "sg"} onClick={() => setShown(!shown)}>
      {content}
    </button>
  );
}

export function SignsPage({ bank, quiz }: { bank: Bank; quiz: Quiz }) {
  const [testing, setTesting] = useState(false);
  const signs = Object.values(bank.signs).filter((s) => s.name);

  /** A stray click on a sign must not throw away an exam already being answered. */
  function practice(start: () => void) {
    const { session } = quiz;
    const answering =
      session && !session.practice && !session.finished && session.answers.some((a) => a !== null);
    if (answering && !window.confirm("Você tem uma prova em andamento. Sair dela para treinar esta placa?")) {
      return;
    }
    start();
    goToQuiz();
  }

  const practiceSign = (code: string) =>
    practice(() =>
      quiz.startWith(
        shuffle(bank.official.filter((q) => q.signs?.includes(code)).map((q) => q.id)),
      ),
    );

  return (
    <section>
      <h2>Placas pela forma e pela cor</h2>
      <p className="muted">
        São as placas que aparecem com figura nas questões oficiais; o número mostra em quantas.
        Regulamentação manda (círculo branco com borda vermelha; só o Pare é octógono e o Dê a preferência
        é triângulo). Advertência avisa (losango amarelo). Indicação orienta (verde, azul ou marrom).
        Toque em uma placa para treinar as questões sobre ela; no modo teste, o toque revela o nome. Atenção à p. 66 da apostila: as figuras de "curva
        acentuada à esquerda" e "à direita" estão trocadas lá; aqui estão certas.
      </p>
      <div className="bar" style={{ margin: "10px 0 16px" }}>
        <button type="button" className="chip" aria-pressed={testing} onClick={() => setTesting(!testing)}>
          Modo teste: esconder nomes
        </button>
        <button
          type="button"
          className="pri"
          disabled={!signs.length}
          onClick={() => {
            quiz.startPractice({ topic: "", filter: "figura" });
            goToQuiz();
          }}
        >
          Treinar questões com figura
        </button>
      </div>
      {bank.status === "error" && (
        <div className="note">Não consegui carregar as figuras das placas. Recarregue a página.</div>
      )}
      <div className={testing ? "signs hideN" : "signs"}>
        {signs.length > 0 &&
          GROUPS.map(({ title, prefix }) => [
            <h3 key={title} style={HEADING}>
              {title}
            </h3>,
            ...signs
              .filter((s) => s.code.startsWith(prefix))
              .sort((a, b) => b.questionCount - a.questionCount)
              .map((s) => (
                <Tile
                  key={s.code}
                  testing={testing}
                  onPractice={() => practiceSign(s.code)}
                  picture={<img src={s.src} alt={`Placa ${s.code}`} loading="lazy" />}
                >
                  {s.name}
                  <small>
                    {s.code} · {s.questionCount} {s.questionCount === 1 ? "questão" : "questões"}
                  </small>
                </Tile>
              )),
          ])}
        <h3 style={HEADING}>Indicação</h3>
        {INDICATION.map(({ name, drawing }) => (
          <Tile
            key={name}
            testing={testing}
            // No code links the drawings to questions: they open the whole topic.
            onPractice={() => practice(() => quiz.startPractice({ topic: "plind", filter: "todas" }))}
            picture={
              <svg viewBox="0 0 100 100" aria-hidden="true">
                {drawing}
              </svg>
            }
          >
            {name}
          </Tile>
        ))}
      </div>
      <h3>Hierarquia da sinalização</h3>
      <ol className="facts2" style={{ paddingLeft: 20, listStyle: "decimal" }}>
        <li>
          <b>Ordens do agente de trânsito</b>: valem acima de tudo, até de semáforo vermelho.
        </li>
        <li>
          <b>Semáforo</b>: vale sobre as placas (verde com placa "Dê a preferência": siga o semáforo).
        </li>
        <li>
          <b>Placas de regulamentação</b>: valem sobre as marcas no pavimento.
        </li>
        <li>
          <b>Marcas no pavimento</b>, depois as normas gerais de circulação.
        </li>
      </ol>
      <h3>Cores no pavimento</h3>
      <ul className="facts2">
        <li>
          <b>Amarela</b>: separa fluxos opostos, proíbe estacionar, marca lombada.
        </li>
        <li>
          <b>Branca</b>: fluxos no mesmo sentido, faixa de pedestre, linha de retenção, setas.
        </li>
        <li>
          <b>Vermelha</b>: ciclovia e ciclofaixa. <b>Azul</b>: vaga de pessoa com deficiência.
        </li>
        <li>
          <b>Linha contínua</b> proíbe ultrapassar ou mudar de faixa; <b>tracejada</b> permite.
        </li>
      </ul>
    </section>
  );
}
