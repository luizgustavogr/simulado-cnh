import { useEffect, useMemo, useState } from "react";
import { WORKBOOK_QUESTIONS } from "../data/workbook";
import { byId, fetchBank } from "../lib/bank";
import type { Question, QuestionMap, SignMap } from "../lib/types";

export interface Bank {
  status: "loading" | "ready" | "error";
  all: Question[];
  official: Question[];
  questions: QuestionMap;
  signs: SignMap;
}

/** Workbook questions ship with the app; the official ones and the signs are loaded. */
export function useBank(): Bank {
  const [status, setStatus] = useState<Bank["status"]>("loading");
  const [official, setOfficial] = useState<Question[]>([]);
  const [signs, setSigns] = useState<SignMap>({});

  useEffect(() => {
    let active = true;
    fetchBank().then(
      (bank) => {
        if (!active) return;
        setOfficial(bank.questions);
        setSigns(bank.signs);
        setStatus("ready");
      },
      (error: unknown) => {
        console.error("Could not load the official questions", error);
        if (active) setStatus("error");
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return useMemo(() => {
    const all = [...WORKBOOK_QUESTIONS, ...official];
    return { status, all, official, questions: byId(all), signs };
  }, [status, official, signs]);
}
