
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Brain,
  CalendarDays,
  Loader2,
  Trophy,
  AlertCircle,
  Eye,
  X,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Evaluation = {
  score: number;
  accuracy: string;
  understanding: string;
  communication: string;
  strengths: string[];
  improvements: string[];
  modelAnswer: string;
  followUpQuestion: string;
};

type Interview = {
  id: string;
  category: string;
  average_score: number;
  answers: string[];
  evaluations: Evaluation[];
  created_at: string;
  difficulty: string;
};

export default function InterviewHistoryPage() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [selectedInterview, setSelectedInterview] =
    useState<Interview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHistory() {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          window.location.href = "/auth/login";
          return;
        }

        const { data, error: historyError } = await supabase
          .from("mock_interview_history")
          .select("id, category, difficulty, average_score, answers, evaluations, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (historyError) {
          throw historyError;
        }

        setInterviews((data || []) as Interview[]);
      } catch (err) {
        console.error("Interview history error:", err);
        setError("Unable to load your interview history. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard/mock-interview"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Mock Interview
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-purple-400">
            <Brain size={19} />
            YOUR PRACTICE RECORDS
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Interview History
          </h1>

          <p className="mt-3 text-slate-400">
            Review your previous interview sessions, scores and progress.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-10 text-slate-400">
            <Loader2 className="animate-spin" size={22} />
            Loading your interview history...
          </div>
        ) : error ? (
          <div className="flex items-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-300">
            <AlertCircle size={20} />
            {error}
          </div>
        ) : interviews.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
            <Brain className="mx-auto mb-4 text-purple-400" size={38} />
            <h2 className="text-xl font-semibold">No interviews yet</h2>
            <p className="mt-2 text-sm text-slate-400">
              Complete your first mock interview to see your results here.
            </p>
            <Link
              href="/dashboard/mock-interview"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
            >
              Start an Interview
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">
              {interviews.length} completed interview
              {interviews.length === 1 ? "" : "s"}
            </p>

            {interviews.map((interview) => (
              <button
                key={interview.id}
                type="button"
                onClick={() => setSelectedInterview(interview)}
                className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-blue-500 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        interview.category === "Technical"
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-purple-500/10 text-purple-400"
                      }`}
                    >
                      {interview.category} Interview
                      <span className="text-sm text-gray-500">
  {interview.difficulty} Level
</span>
                    </span>

                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                      <CalendarDays size={16} />
                      {new Date(interview.created_at).toLocaleString()}
                    </div>

                    <p className="mt-2 text-sm text-slate-500">
                      {interview.answers?.length || 0} questions completed
                    </p>

                    <p className="mt-3 flex items-center gap-2 text-sm font-medium text-blue-400">
                      <Eye size={16} />
                      View detailed feedback
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950 px-5 py-3 text-center">
                    <Trophy className="mx-auto mb-1 text-amber-400" size={20} />
                    <p className="text-2xl font-bold text-blue-400">
                      {interview.average_score}%
                    </p>
                    <p className="text-xs text-slate-500">
                      Average score
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {selectedInterview && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-4 sm:p-8">
            <div className="mx-auto my-6 max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-purple-400">
                    INTERVIEW REPORT
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    {selectedInterview.category} Interview
                    <p className="text-sm text-slate-400 mt-1">
  Difficulty: {selectedInterview.difficulty}
</p>
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    {new Date(selectedInterview.created_at).toLocaleString()}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedInterview(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                  aria-label="Close feedback"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-5 text-center">
                <Trophy className="mx-auto mb-2 text-amber-400" size={28} />
                <p className="text-sm text-slate-400">Overall interview score</p>
                <p className="mt-1 text-4xl font-bold text-blue-400">
                  {selectedInterview.average_score}%
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {selectedInterview.answers.length} questions completed
                </p>
              </div>

              <div className="mt-7 space-y-5">
                <h3 className="text-lg font-semibold">
                  Individual Answer Feedback
                </h3>

                {selectedInterview.answers.map((answer, index) => {
                  const evaluation = selectedInterview.evaluations?.[index];

                  return (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-700 bg-slate-950 p-4 sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-semibold">
                          Question {index + 1}
                        </h4>
                        {evaluation && (
                          <span className="shrink-0 rounded-lg bg-blue-500/10 px-3 py-1 font-bold text-blue-400">
                            {evaluation.score}/100
                          </span>
                        )}
                      </div>

                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase text-slate-500">
                          Your Answer
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                          {answer}
                        </p>
                      </div>

                      {!evaluation ? (
                        <p className="mt-4 text-sm text-amber-400">
                          Detailed feedback is unavailable for this answer.
                        </p>
                      ) : (
                        <div className="mt-5 space-y-4 text-sm">
                          <div>
                            <p className="font-semibold text-white">
                              Technical Accuracy
                            </p>
                            <p className="mt-1 leading-6 text-slate-400">
                              {evaluation.accuracy}
                            </p>
                          </div>

                          <div>
                            <p className="font-semibold text-white">
                              Understanding
                            </p>
                            <p className="mt-1 leading-6 text-slate-400">
                              {evaluation.understanding}
                            </p>
                          </div>

                          <div>
                            <p className="font-semibold text-white">
                              Communication
                            </p>
                            <p className="mt-1 leading-6 text-slate-400">
                              {evaluation.communication}
                            </p>
                          </div>

                          <div>
                            <p className="flex items-center gap-2 font-semibold text-emerald-400">
                              <CheckCircle2 size={16} />
                              Strengths
                            </p>
                            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-400">
                              {(evaluation.strengths || []).map(
                                (strength, i) => (
                                  <li key={i}>{strength}</li>
                                )
                              )}
                            </ul>
                          </div>

                          <div>
                            <p className="font-semibold text-amber-400">
                              Areas to Improve
                            </p>
                            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-400">
                              {(evaluation.improvements || []).map(
                                (improvement, i) => (
                                  <li key={i}>{improvement}</li>
                                )
                              )}
                            </ul>
                          </div>

                          <div>
                            <p className="font-semibold text-white">
                              Suggested Answer
                            </p>
                            <p className="mt-2 whitespace-pre-wrap leading-6 text-slate-400">
                              {evaluation.modelAnswer}
                            </p>
                          </div>

                          <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-3">
                            <p className="flex items-center gap-2 font-semibold text-purple-400">
                              <MessageSquare size={16} />
                              Follow-up Question
                            </p>
                            <p className="mt-2 text-slate-300">
                              {evaluation.followUpQuestion}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setSelectedInterview(null)}
                className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
              >
                Close Interview Report
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
