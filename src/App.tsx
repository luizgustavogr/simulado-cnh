import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useBank } from "./hooks/useBank";
import { useProgress } from "./hooks/useProgress";
import { useQuiz } from "./hooks/useQuiz";
import { useRoute } from "./hooks/useRoute";
import { daysUntil } from "./lib/dates";
import { ExamsPage } from "./pages/ExamsPage";
import { FlashcardsPage } from "./pages/FlashcardsPage";
import { MistakesPage } from "./pages/MistakesPage";
import { QuizPage } from "./pages/QuizPage";
import { SignsPage } from "./pages/SignsPage";
import { SummaryPage } from "./pages/SummaryPage";

export function App() {
  const route = useRoute();
  const bank = useBank();
  const progress = useProgress();
  const quiz = useQuiz(bank, progress);
  const daysLeft = daysUntil(progress.examDate);

  return (
    <>
      <Header route={route} daysLeft={daysLeft} />
      <main className="band">
        <div className="wrap">
          {route === "simulado" && (
            <QuizPage bank={bank} progress={progress} quiz={quiz} daysLeft={daysLeft} />
          )}
          {route === "pdf" && <ExamsPage bank={bank} />}
          {route === "resumo" && <SummaryPage bank={bank} quiz={quiz} />}
          {route === "placas" && <SignsPage bank={bank} quiz={quiz} />}
          {route === "flashcards" && <FlashcardsPage />}
          {route === "erros" && <MistakesPage bank={bank} progress={progress} quiz={quiz} />}
          <Footer />
        </div>
      </main>
    </>
  );
}
