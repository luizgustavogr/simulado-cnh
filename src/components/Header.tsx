import { ROUTES, type Route } from "../hooks/useRoute";

export function Header({ route, daysLeft }: { route: Route; daysLeft: number | null }) {
  return (
    <header className="band">
      <div className="wrap">
        <div className="sign">
          <div>
            <h1>Simulado CNH</h1>
            <div style={{ marginTop: 6 }}>
              Site independente de estudo, sem vínculo com o Detran ou a Senatran
            </div>
          </div>
          <div className="facts">
            <div>
              <b>30</b>questões
            </div>
            <div>
              <b>20</b>acertos p/ passar
            </div>
            <div>
              <b>1 h</b>mínimo de prova
            </div>
            {daysLeft !== null && daysLeft > 0 && (
              <div>
                <b>{daysLeft}</b>
                {daysLeft === 1 ? "dia" : "dias"} até a prova
              </div>
            )}
            {daysLeft === 0 && (
              <div>
                <b>Hoje</b>é a prova
              </div>
            )}
          </div>
        </div>
        <nav aria-label="Páginas">
          {Object.entries(ROUTES).map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === route ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
