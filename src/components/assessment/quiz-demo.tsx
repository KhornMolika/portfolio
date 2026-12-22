"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  LockKeyhole,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  {
    prompt: "Which OAuth2 grant is designed for machine-to-machine communication?",
    options: [
      "Authorization Code",
      "Client Credentials",
      "Implicit",
      "Resource Owner Password",
    ],
    answer: 1,
    explanation:
      "Client credentials lets services authenticate without a user context — the exact flow protecting the Assessment Service API.",
  },
  {
    prompt: "Which Argon2 variant is memory-hard and recommended for password hashing?",
    options: ["Argon2d", "Argon2i", "Argon2id", "PBKDF2"],
    answer: 2,
    explanation:
      "Argon2id combines data-independent and data-dependent memory access, making it the modern default for hashing secrets and passwords.",
  },
  {
    prompt: "Which transport powers the Assessment Service's live, Kahoot-style quiz sessions?",
    options: ["WebSockets with Socket.IO", "Server-Sent Events", "Long polling", "WebRTC data channels"],
    answer: 0,
    explanation:
      "Live sessions run over Socket.IO WebSockets, with Redis backing shared session state so multiple API instances stay in sync.",
  },
];

const letters = ["A", "B", "C", "D"];

export default function QuizDemo({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const radioGroupName = useId();

  const question = questions[index];
  const answered = selected !== null;
  const isCorrect = answered && selected === question.answer;

  const choose = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === question.answer) setScore((value) => value + 1);
  };

  const next = () => {
    if (index === questions.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div
      className={cn(
        "overflow-hidden border-2 border-ink bg-card text-ink shadow-[8px_8px_0_var(--ink)]",
        className,
      )}
    >
      <div className="flex h-11 items-center gap-2 border-b-2 border-ink bg-ink px-3 text-paper sm:px-4">
        <div className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red" />
          <span className="size-2.5 rounded-full bg-amber" />
          <span className="size-2.5 rounded-full bg-[#35c26a]" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 bg-white/10 px-3 py-1 text-[0.72rem] text-paper/80">
          <LockKeyhole className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">assessment-service / live preview</span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.72rem] font-semibold text-red">
          <Sparkles className="size-3" aria-hidden="true" />
          Try it
        </span>
      </div>

      <div className="p-5 sm:p-7">
        {finished ? (
          <div className="flex flex-col items-center py-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full border-2 border-ink bg-ink text-paper shadow-[4px_4px_0_var(--red)]">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </span>
            <p className="mt-6 text-[0.78rem] font-semibold tracking-[0.08em] text-muted uppercase">
              Your result
            </p>
            <p className="mt-2 font-display text-[3.8rem] leading-none tracking-[-0.04em] text-ink">
              {score}
              <span className="text-muted"> / {questions.length}</span>
            </p>
            <p className="mt-4 max-w-sm text-[0.98rem] leading-relaxed text-ink-soft">
              {score === questions.length
                ? "Engine working as intended. That is OAuth2, Argon2id and real-time delivery covered."
                : "Nice work — the explanations above are the same decisions documented in the service's ADRs."}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={restart}
                className="h-11 px-5 shadow-[3px_3px_0_var(--ink)]"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Try again
              </Button>
              <Button asChild className="h-11 px-5 shadow-[3px_3px_0_var(--red)]">
                <Link href="/work/assessment-service">
                  Read the case study
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
                {questions.map((_, step) => (
                  <span
                    key={step}
                    className={cn(
                      "h-2 flex-1",
                      step < index || (step === index && answered)
                        ? "bg-red"
                        : step === index
                          ? "bg-ink"
                          : "bg-ink/12",
                    )}
                  />
                ))}
              </div>
              <span className="shrink-0 text-[0.78rem] font-medium text-muted">
                Question {index + 1} of {questions.length} · Score {score}
              </span>
            </div>

            <fieldset className="mt-6">
              <legend className="font-display text-[clamp(1.35rem,2.15vw,2rem)] leading-[1.1] tracking-[-0.025em] text-ink uppercase">
                {question.prompt}
              </legend>

              <div className="mt-5 space-y-2.5">
                {question.options.map((option, optionIndex) => {
                  const isAnswer = optionIndex === question.answer;
                  const isPicked = selected === optionIndex;
                  const showCorrect = answered && isAnswer;
                  const showWrong = answered && isPicked && !isAnswer;

                  return (
                    <label key={option} className="block cursor-pointer">
                      <input
                        type="radio"
                        name={radioGroupName}
                        value={optionIndex}
                        checked={isPicked}
                        disabled={answered}
                        onChange={() => choose(optionIndex)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "flex items-center gap-3.5 border-2 px-4 py-3.5 text-[0.94rem] leading-snug transition-all duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red",
                          !answered &&
                            "border-ink/15 bg-paper text-ink hover:-translate-y-px hover:border-ink hover:bg-amber/35",
                          showCorrect && "border-ink bg-ink text-paper shadow-[3px_3px_0_var(--red)]",
                          showWrong && "border-red bg-red-soft text-ink",
                          answered &&
                            !isAnswer &&
                            !isPicked &&
                            "border-ink/10 bg-paper text-muted",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-6 shrink-0 items-center justify-center border-2 text-[0.7rem] font-bold",
                            showCorrect
                              ? "border-paper/50 bg-paper text-ink"
                              : showWrong
                                ? "border-red bg-red text-white"
                                : "border-ink/30 bg-card text-ink",
                          )}
                        >
                          {showCorrect ? (
                            <Check className="size-3.5" aria-hidden="true" />
                          ) : showWrong ? (
                            <XCircle className="size-3.5" aria-hidden="true" />
                          ) : (
                            letters[optionIndex]
                          )}
                        </span>
                        <span className="flex-1 font-medium">{option}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div aria-live="polite" className="min-h-[1px]">
              {answered && (
                <div className="mt-5 border-2 border-ink bg-paper p-4">
                  <p
                    className={cn(
                      "flex items-center gap-2 text-[0.86rem] font-semibold",
                      isCorrect ? "text-green" : "text-red-dark",
                    )}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="size-4" aria-hidden="true" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="size-4" aria-hidden="true" /> Not quite — the
                        answer is {question.options[question.answer]}.
                      </>
                    )}
                  </p>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-soft">
                    {question.explanation}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[0.8rem] text-muted">
                {answered
                  ? "Explanation from the service design notes."
                  : "Pick one answer to see instant feedback."}
              </p>
              {answered && (
                <Button
                  ref={nextButtonRef}
                  type="button"
                  onClick={next}
                  className="h-11 shrink-0 px-5 shadow-[3px_3px_0_var(--red)]"
                >
                  {index === questions.length - 1 ? "See result" : "Next question"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </>
        )}

        <noscript>
          <div className="mt-5 border-2 border-ink bg-paper p-4 text-sm leading-relaxed text-ink-soft">
            JavaScript is off, so the interactive quiz is paused. Answers: 1 — Client
            Credentials; 2 — Argon2id; 3 — WebSockets with Socket.IO.
          </div>
        </noscript>
      </div>
    </div>
  );
}
