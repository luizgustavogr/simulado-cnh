import { useEffect, useEffectEvent, useState } from "react";
import { FLASHCARDS } from "../data/summary";
import { isShortcut } from "../lib/keyboard";
import { shuffle } from "../lib/shuffle";

export function FlashcardsPage() {
  const [cards, setCards] = useState(FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[index];

  function move(step: number) {
    setIndex((index + step + cards.length) % cards.length);
    setFlipped(false);
  }

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (!isShortcut(e)) return;
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
    // On a focused button, Space and Enter already press it.
    if (e.key === " " && !(e.target as HTMLElement).closest("button, a")) {
      e.preventDefault();
      setFlipped(!flipped);
    }
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);

  return (
    <section>
      <h2>Flashcards de decoreba</h2>
      <p className="muted">Toque no cartão para virar. Use as setas do teclado ou os botões para trocar.</p>
      <div className="flash">
        {/* A new key per card: the next one appears face up, without flipping its answer past. */}
        <button
          type="button"
          key={card.front}
          className={flipped ? "fc flip" : "fc"}
          onClick={() => setFlipped(!flipped)}
        >
          <span className="face front" aria-hidden={flipped}>
            {card.front}
          </span>
          <span className="face back" aria-hidden={!flipped}>
            {card.back}
          </span>
        </button>
      </div>
      <div className="bar" style={{ justifyContent: "center" }}>
        <button type="button" onClick={() => move(-1)}>
          Anterior
        </button>
        <span className="muted" style={{ minWidth: "5em", textAlign: "center" }}>
          {index + 1} / {cards.length}
        </span>
        <button type="button" className="pri" onClick={() => move(1)}>
          Próximo
        </button>
        <button
          type="button"
          onClick={() => {
            setCards(shuffle(cards));
            setIndex(0);
            setFlipped(false);
          }}
        >
          Embaralhar
        </button>
      </div>
    </section>
  );
}
