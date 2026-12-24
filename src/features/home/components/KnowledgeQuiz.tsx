"use client";

import Link from "next/link";
import { useState } from "react";
import { quizQuestions } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type Answers = Record<string, number | undefined>;

export function KnowledgeQuiz() {
  const [answers, setAnswers] = useState<Answers>({});

  const answeredCount = quizQuestions.filter((q) => answers[q.id] !== undefined).length;
  const score = quizQuestions.filter((q) => answers[q.id] === q.answerIndex).length;
  const finished = answeredCount === quizQuestions.length;

  const choose = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => (prev[questionId] !== undefined ? prev : { ...prev, [questionId]: optionIndex }));
  };

  return (
    <section aria-labelledby="quiz-title" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          id="quiz-title"
          eyebrow="Test yourself"
          title="Three quick questions"
          description="See how much you picked up from the journey above. Each answer comes with an explanation."
          align="center"
        />

        <ol className="space-y-6">
          {quizQuestions.map((q, qi) => {
            const chosen = answers[q.id];
            const answered = chosen !== undefined;
            return (
              <li key={q.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <fieldset>
                  <legend className="font-semibold text-navy-900">
                    {qi + 1}. {q.question}
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {q.options.map((opt, oi) => {
                      const isCorrect = oi === q.answerIndex;
                      const isChosen = chosen === oi;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          aria-pressed={isChosen}
                          onClick={() => choose(q.id, oi)}
                          className={cn(
                            "rounded-xl border px-4 py-3 text-left text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500",
                            !answered && "border-slate-300 hover:border-teal-500 hover:bg-teal-50",
                            answered && isCorrect && "border-emerald-500 bg-emerald-50 text-emerald-900",
                            answered && isChosen && !isCorrect && "border-red-400 bg-red-50 text-red-900",
                            answered && !isCorrect && !isChosen && "border-slate-200 text-slate-400"
                          )}
                        >
                          {opt}
                          {answered && isCorrect && <span className="sr-only"> (correct answer)</span>}
                          {answered && isChosen && !isCorrect && <span className="sr-only"> (your answer, incorrect)</span>}
                        </button>
                      );
                    })}
                  </div>
                  <div aria-live="polite">
                    {answered && (
                      <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">
                        <span className="font-semibold">{chosen === q.answerIndex ? "Correct. " : "Not quite. "}</span>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                </fieldset>
              </li>
            );
          })}
        </ol>

        <div aria-live="polite" className="mt-8 text-center">
          {finished ? (
            <div className="rounded-2xl bg-navy-900 p-6 text-white">
              <p className="text-2xl font-bold">
                You scored {score} / {quizQuestions.length}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="rounded-full px-5 py-2 text-sm font-semibold ring-1 ring-white/40 hover:bg-white/10"
                >
                  Try again
                </button>
                <Link href="/knowledge" className="rounded-full bg-flame-500 px-5 py-2 text-sm font-semibold text-navy-950 hover:bg-flame-400">
                  Visit the Knowledge Center
                </Link>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              {answeredCount} of {quizQuestions.length} answered
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
