export function Footer() {
  return (
    <footer>
      <p className="muted small" style={{ marginTop: 40 }}>
        Site independente, sem vínculo com o Detran ou a Senatran. Seu progresso fica salvo só neste
        navegador.
      </p>
      <p className="muted small">
        Questões oficiais:{" "}
        <a href="https://sp.sindautoescola.org.br/assets/files/detran/28108973169455ea3a391d.pdf">
          Banco Nacional de Questões, versão 1.0
        </a>{" "}
        (Senatran), extraído do PDF por três projetos no GitHub, com gabaritos idênticos:{" "}
        <a href="https://github.com/Roundeprigous/simulado-cnh">Roundeprigous</a>,{" "}
        <a href="https://github.com/ricodealma/simula_cnh">ricodealma</a> e{" "}
        <a href="https://github.com/IsmarWolf/carteira-de-primeira">IsmarWolf</a>. Regra de 20 acertos
        em 30:{" "}
        <a href="https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf">
          Resolução Contran 1.020/2025
        </a>
        . As questões marcadas "Apostila" foram escritas a partir do manual nacional e não são oficiais.
      </p>
      <p className="muted small">
        Figuras das placas: Wikimedia Commons (arquivos "Brasil_*.svg"), de DNIT e Denatran em domínio
        público e de Amateria1121 e Big guy 637, algumas sob{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.pt-br">CC BY-SA 3.0</a>; cinco vêm
        da apostila da Senatran.
      </p>
    </footer>
  );
}
