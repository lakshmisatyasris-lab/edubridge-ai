
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Code2,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  UserRound,
} from "lucide-react";

type Question = {
  question: string;
  topic: string;
  keywords: string[];
};


const questionSets: Record<string, Question[]> = {
  Technical: [
    {
      question: "What is the difference between JDK, JRE and JVM in Java?",
      topic: "Java Fundamentals",
      keywords: ["jdk", "jre", "jvm", "development", "runtime"],
    },
    {
      question: "Explain the four main principles of Object-Oriented Programming.",
      topic: "OOP Concepts",
      keywords: ["encapsulation", "inheritance", "polymorphism", "abstraction"],
    },
    {
      question: "What is the difference between an array and a linked list?",
      topic: "Data Structures",
      keywords: ["memory", "index", "insertion", "deletion", "nodes"],
    },
    {
      question: "What is the difference between a primary key and a foreign key in SQL?",
      topic: "Database Management",
      keywords: ["unique", "null", "relationship", "table", "reference"],
    },
    {
      question: "What is time complexity? Explain Big O notation.",
      topic: "DSA",
      keywords: ["algorithm", "input", "complexity", "time", "growth"],
    },
    {
      question: "What is the difference between method overloading and method overriding in Java?",
      topic: "Java OOP",
      keywords: ["overloading", "overriding", "compile", "runtime", "polymorphism"],
    },
    {
      question: "Explain the difference between an abstract class and an interface in Java.",
      topic: "Java OOP",
      keywords: ["abstract", "interface", "implements", "extends", "methods"],
    },
    {
      question: "What is a stack? Explain its basic operations with an example.",
      topic: "Data Structures",
      keywords: ["lifo", "push", "pop", "peek", "stack"],
    },
    {
      question: "What is the difference between a process and a thread?",
      topic: "Operating Systems",
      keywords: ["process", "thread", "memory", "execution", "concurrency"],
    },
    {
      question: "What is normalization in database management?",
      topic: "DBMS",
      keywords: ["normalization", "redundancy", "database", "tables", "dependencies"],
    },
    {
      question: "Explain the difference between HTTP and HTTPS.",
      topic: "Computer Networks",
      keywords: ["http", "https", "encryption", "security", "ssl", "tls"],
    },
    {
      question: "What is recursion? Explain it with a simple example.",
      topic: "DSA",
      keywords: ["recursion", "function", "base case", "calling", "stack"],
    },
  ],

  HR: [
    {
      question: "Tell me about yourself.",
      topic: "Introduction",
      keywords: ["education", "skills", "projects", "strengths", "career"],
    },
    {
      question: "Why do you want to become a software engineer?",
      topic: "Career Motivation",
      keywords: ["problem solving", "technology", "development", "learning"],
    },
    {
      question: "What are your strengths and weaknesses?",
      topic: "Self Assessment",
      keywords: ["strength", "weakness", "improve", "learn", "example"],
    },
    {
      question: "Describe a challenging situation and how you handled it.",
      topic: "Problem Solving",
      keywords: ["challenge", "situation", "action", "result", "solution"],
    },
    {
      question: "Where do you see yourself in five years?",
      topic: "Career Goals",
      keywords: ["career", "growth", "skills", "experience", "contribute"],
    },
    {
      question: "Why should we hire you?",
      topic: "Self Presentation",
      keywords: ["skills", "strengths", "projects", "contribution", "learning"],
    },
    {
      question: "How do you handle pressure and tight deadlines?",
      topic: "Work Management",
      keywords: ["planning", "priorities", "time", "pressure", "communication"],
    },
    {
      question: "Tell me about a project you worked on and your contribution.",
      topic: "Project Experience",
      keywords: ["project", "team", "role", "contribution", "challenge"],
    },
    {
      question: "How do you respond to constructive criticism?",
      topic: "Adaptability",
      keywords: ["feedback", "improve", "learn", "accept", "growth"],
    },
    {
      question: "Do you prefer working independently or in a team? Why?",
      topic: "Teamwork",
      keywords: ["team", "collaboration", "communication", "independent"],
    },
    {
      question: "What motivates you to learn new technologies?",
      topic: "Learning Mindset",
      keywords: ["curiosity", "technology", "skills", "learning", "growth"],
    },
    {
      question: "What would you do if you disagreed with a team member?",
      topic: "Conflict Resolution",
      keywords: ["communication", "respect", "discussion", "solution", "team"],
    },
  ],
};

const additionalQuestionSets: Record<
  string,
  Record<string, Question[]>
> = {
  Technical: {
    Intermediate: [
      {
        question: "How does HashMap work internally in Java?",
        topic: "Java Collections",
        keywords: ["hashing", "buckets", "hashcode", "equals", "collision"],
      },
      {
        question: "How would you find the second-largest element in an array?",
        topic: "DSA",
        keywords: ["array", "traversal", "maximum", "second", "complexity"],
      },
      {
        question: "Explain exception handling in Java with an example.",
        topic: "Java",
        keywords: ["try", "catch", "finally", "throw", "exception"],
      },
      {
        question: "What is the difference between INNER JOIN and LEFT JOIN in SQL?",
        topic: "SQL",
        keywords: ["join", "matching", "left", "table", "null"],
      },
      {
        question: "Explain binary search and its time complexity.",
        topic: "DSA",
        keywords: ["binary search", "sorted", "middle", "logarithmic", "complexity"],
      },
      {
        question: "What is multithreading in Java and why is it useful?",
        topic: "Java",
        keywords: ["thread", "concurrency", "parallel", "synchronization"],
      },
    ],
    Advanced: [
      {
        question: "How would you design a URL shortening service like bit.ly?",
        topic: "System Design",
        keywords: ["database", "hashing", "scalability", "cache", "redirect"],
      },
      {
        question: "Explain deadlocks in operating systems and how to prevent them.",
        topic: "Operating Systems",
        keywords: ["deadlock", "mutex", "resources", "prevention", "avoidance"],
      },
      {
        question: "How would you optimize a slow SQL query on a large database?",
        topic: "Database Optimization",
        keywords: ["index", "query", "execution plan", "optimization", "join"],
      },
      {
        question: "Explain dynamic programming and how it differs from recursion.",
        topic: "Advanced DSA",
        keywords: ["dynamic programming", "memoization", "tabulation", "subproblems"],
      },
      {
        question: "How would you design a scalable online examination platform?",
        topic: "System Design",
        keywords: ["scalability", "database", "authentication", "concurrency", "availability"],
      },
      {
        question: "What is the difference between process synchronization and thread synchronization?",
        topic: "Operating Systems",
        keywords: ["synchronization", "process", "thread", "mutex", "semaphore"],
      },
    ],
  },

  HR: {
    Intermediate: [
      {
        question: "Describe a time you worked with a team to complete a difficult task.",
        topic: "Teamwork",
        keywords: ["team", "collaboration", "challenge", "contribution", "result"],
      },
      {
        question: "How would you manage multiple tasks with the same deadline?",
        topic: "Time Management",
        keywords: ["priority", "planning", "deadline", "organize", "communication"],
      },
      {
        question: "Tell me about a mistake you made and what you learned from it.",
        topic: "Self Improvement",
        keywords: ["mistake", "responsibility", "lesson", "improve", "experience"],
      },
      {
        question: "How would you explain a technical concept to a non-technical person?",
        topic: "Communication",
        keywords: ["simple", "example", "communication", "understanding", "explain"],
      },
      {
        question: "What would you do if you were assigned a task involving a technology you had never used?",
        topic: "Adaptability",
        keywords: ["research", "learning", "practice", "documentation", "adapt"],
      },
      {
        question: "How do you handle disagreements during a group project?",
        topic: "Conflict Resolution",
        keywords: ["listen", "respect", "discussion", "solution", "team"],
      },
    ],
    Advanced: [
      {
        question: "Tell me about a situation where you took ownership beyond your assigned responsibilities.",
        topic: "Leadership",
        keywords: ["ownership", "initiative", "responsibility", "impact", "result"],
      },
      {
        question: "How would you handle a disagreement with your manager about a technical decision?",
        topic: "Professional Judgment",
        keywords: ["evidence", "communication", "respect", "tradeoffs", "decision"],
      },
      {
        question: "Describe a situation where you had to make an important decision with incomplete information.",
        topic: "Decision Making",
        keywords: ["analysis", "risk", "decision", "information", "outcome"],
      },
      {
        question: "If your team missed an important deadline, how would you respond?",
        topic: "Accountability",
        keywords: ["responsibility", "communication", "recovery", "planning", "improvement"],
      },
      {
        question: "How would you balance product quality with a strict delivery deadline?",
        topic: "Work Strategy",
        keywords: ["priorities", "quality", "deadline", "tradeoffs", "testing"],
      },
      {
        question: "Describe how you would mentor a junior teammate who is struggling.",
        topic: "Leadership",
        keywords: ["mentoring", "patience", "guidance", "feedback", "learning"],
      },
    ],
  },
};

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
export default function MockInterviewPage() {
  const [category, setCategory] = useState("Technical");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
 const [answers, setAnswers] = useState<string[]>([]);
const [answer, setAnswer] = useState("");
const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
const [evaluating, setEvaluating] = useState(false);
const [evaluationError, setEvaluationError] = useState("");

  const questions = sessionQuestions;
  const currentQuestion = questions[currentIndex];

  const getFeedback = (text: string, keywords: string[]) => {
    const normalized = text.toLowerCase();
    const matched = keywords.filter((word) =>
      normalized.includes(word.toLowerCase())
    );

    if (text.trim().length < 30) {
      return {
        score: 1,
        title: "Add more detail",
        message:
          "Your answer is quite short. Explain the concept in more detail and include an example.",
        matched,
      };
    }

    if (matched.length >= 3) {
      return {
        score: 3,
        title: "Good answer",
        message:
          "You included several relevant concepts. Improve your answer further with a clear explanation and a practical example.",
        matched,
      };
    }

    if (matched.length >= 1) {
      return {
        score: 2,
        title: "Good start",
        message:
          "You mentioned some relevant concepts. Try to cover more important points and organize your explanation.",
        matched,
      };
    }

    return {
      score: 1,
      title: "Needs improvement",
      message:
        "Try including relevant technical terms, explaining your reasoning, and giving a simple example.",
      matched,
    };
  };

  

const startInterview = () => {
  const selectedQuestions =
    difficulty === "Beginner"
      ? questionSets[category]
      : additionalQuestionSets[category][difficulty];

  const availableQuestions = [...selectedQuestions];

  // Shuffle questions randomly
  for (let i = availableQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [availableQuestions[i], availableQuestions[j]] = [
      availableQuestions[j],
      availableQuestions[i],
    ];
  }

  // Select five unique questions
  setSessionQuestions(availableQuestions.slice(0, 5));

  setAnswers([]);
  setAnswer("");
  setEvaluations([]);
  setEvaluationError("");
  setEvaluating(false);
  setCurrentIndex(0);
  setFinished(false);
  setStarted(true);
};


 const submitAnswer = async () => {
  if (!answer.trim() || evaluating) return;

  setEvaluating(true);
  setEvaluationError("");

  try {
    const response = await fetch("/api/mock-interview/evaluate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  question: currentQuestion.question,
  answer: answer.trim(),
  category,
  difficulty,
  topic: currentQuestion.topic,
}),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || "Evaluation failed.");
    }

    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = answer.trim();
    setAnswers(updatedAnswers);

    const updatedEvaluations = [...evaluations];
    updatedEvaluations[currentIndex] = result.evaluation;
    setEvaluations(updatedEvaluations);

    setAnswer("");

   if (currentIndex === questions.length - 1) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Please log in again to save your interview history.");
  }

  const finalEvaluations = updatedEvaluations.filter(Boolean);

  const finalAverageScore = Math.round(
    finalEvaluations.reduce(
      (total, item) => total + item.score,
      0
    ) / finalEvaluations.length
  );

  const { error: saveError } = await supabase
    .from("mock_interview_history")
    .insert({
  user_id: user.id,
  category,
  difficulty,
  average_score: finalAverageScore,
  answers: updatedAnswers,
  evaluations: updatedEvaluations,
});
  if (saveError) {
    throw saveError;
  }

  setFinished(true);
} else {
  setCurrentIndex((previous) => previous + 1);
}
  } catch (error) {
    console.error("Evaluation error:", error);

    setEvaluationError(
      error instanceof Error
        ? error.message
        : "Unable to evaluate your answer. Please try again."
    );
  } finally {
    setEvaluating(false);
  }
};
  const averageScore = evaluations.length
  ? Math.round(
      evaluations.reduce((total, item) => total + item.score, 0) /
        evaluations.length
    )
  : 0;

  if (finished) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center sm:p-10">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
              <Trophy size={34} />
            </div>

            <p className="text-sm font-medium text-emerald-400">
              INTERVIEW COMPLETED
            </p>
            <h1 className="mt-3 text-3xl font-bold">
              Great effort!
            </h1>
            <p className="mt-3 text-slate-400">
              You completed your {category.toLowerCase()} practice session.
            </p>

            <div className="my-8 rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <p className="text-sm text-slate-400">Practice score</p>
              <p className="mt-2 text-5xl font-bold text-blue-400">
                {averageScore}%
              </p>
              <p className="mt-2 text-xs text-slate-500">
               AI-generated practice feedback. This is not an employer assessment.
              </p>
            </div>

            <div className="space-y-4 text-left">
              <h2 className="text-lg font-semibold">Answer feedback</h2>

            

                    
{answers.map((item, index) => {
  const evaluation = evaluations[index];

  if (!evaluation) return null;

  return (
    <div
      key={index}
      className="rounded-xl border border-slate-800 bg-slate-950 p-4"
    >
      <p className="text-sm font-semibold">
        {index + 1}. {questions[index].question}
      </p>

      <p className="mt-3 whitespace-pre-wrap text-sm text-slate-400">
        {item}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-semibold text-emerald-400">
          AI Score
        </span>
        <span className="text-xl font-bold text-blue-400">
          {evaluation.score}/100
        </span>
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div>
          <p className="font-semibold text-white">Technical Accuracy</p>
          <p className="mt-1 text-slate-400">{evaluation.accuracy}</p>
        </div>

        <div>
          <p className="font-semibold text-white">Understanding</p>
          <p className="mt-1 text-slate-400">{evaluation.understanding}</p>
        </div>

        <div>
          <p className="font-semibold text-white">Communication</p>
          <p className="mt-1 text-slate-400">{evaluation.communication}</p>
        </div>

        <div>
          <p className="font-semibold text-emerald-400">Strengths</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-400">
            {evaluation.strengths.map((strength, i) => (
              <li key={i}>{strength}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-amber-400">
            Areas to Improve
          </p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-400">
            {evaluation.improvements.map((improvement, i) => (
              <li key={i}>{improvement}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Suggested Answer</p>
          <p className="mt-1 whitespace-pre-wrap text-slate-400">
            {evaluation.modelAnswer}
          </p>
        </div>

        <div>
          <p className="font-semibold text-purple-400">
            Follow-up Question
          </p>
          <p className="mt-1 text-slate-400">
            {evaluation.followUpQuestion}
          </p>
        </div>
      </div>
    </div>
  );
})}

            </div>

            <button
              onClick={startInterview}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
            >
              <RotateCcw size={18} />
              Practice Again
            </button>

            <div>
              <Link
                href="/dashboard"
                className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!started) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-5xl">
         <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
  <Link
    href="/dashboard"
    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
  >
    <ArrowLeft size={17} />
    Back to Dashboard
  </Link>

  <Link
    href="/dashboard/mock-interview/history"
    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-blue-400 transition hover:border-blue-500 hover:bg-slate-800"
  >
    <Clock size={17} />
    View Interview History
  </Link>
</div>
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-purple-400">
              <Brain size={19} />
              INTERVIEW PREPARATION
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              AI Mock Interview
            </h1>

            <p className="mt-3 max-w-2xl text-slate-400">
              Practice answering interview questions, review your responses
              and identify areas where you can improve.
            </p>
          </div>
            <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
  <h2 className="text-lg font-semibold">Choose Difficulty Level</h2>
  <p className="mt-2 text-sm text-slate-400">
    Select the level that matches your interview preparation.
  </p>

  <div className="mt-5 grid gap-3 sm:grid-cols-3">
    {[
      {
        name: "Beginner",
        description: "Fundamental concepts",
        color: "emerald",
      },
      {
        name: "Intermediate",
        description: "Problem-solving skills",
        color: "blue",
      },
      {
        name: "Advanced",
        description: "Challenging concepts",
        color: "purple",
      },
    ].map((level) => (
      <button
        key={level.name}
        onClick={() => setDifficulty(level.name)}
        className={`rounded-xl border p-4 text-left transition ${
          difficulty === level.name
            ? "border-blue-500 bg-blue-500/10"
            : "border-slate-700 bg-slate-950 hover:border-slate-500"
        }`}
      >
        <p className="font-semibold">{level.name}</p>
        <p className="mt-1 text-xs text-slate-400">
          {level.description}
        </p>
        {difficulty === level.name && (
          <p className="mt-3 text-xs font-medium text-blue-400">
            Selected
          </p>
        )}
      </button>
    ))}
  </div>
</div>
          <div className="grid gap-5 md:grid-cols-2">
            <button
              onClick={() => setCategory("Technical")}
              className={`rounded-2xl border p-6 text-left transition ${
                category === "Technical"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-800 bg-slate-900 hover:border-slate-600"
              }`}
            >
              <Code2 className="mb-5 text-blue-400" size={30} />
              <h2 className="text-xl font-semibold">Technical Interview</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Practice Java, OOP, DSA, SQL and computer science
                fundamentals.
              </p>
              <p className="mt-4 text-xs text-blue-400">
                5 questions · Technical fundamentals
              </p>
            </button>

            <button
              onClick={() => setCategory("HR")}
              className={`rounded-2xl border p-6 text-left transition ${
                category === "HR"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-slate-800 bg-slate-900 hover:border-slate-600"
              }`}
            >
              <UserRound className="mb-5 text-purple-400" size={30} />
              <h2 className="text-xl font-semibold">HR Interview</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Practice introductions, strengths, weaknesses and career
                goals.
              </p>
              <p className="mt-4 text-xs text-purple-400">
                5 questions · Communication practice
              </p>
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="font-semibold">Your practice session</h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Clock className="text-blue-400" size={21} />
                <div>
                  <p className="text-sm font-medium">Self-paced</p>
                  <p className="text-xs text-slate-500">No time limit</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Brain className="text-purple-400" size={21} />
                <div>
                  <p className="text-sm font-medium">5 questions</p>
                  <p className="text-xs text-slate-500">Per session</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Sparkles className="text-emerald-400" size={21} />
                <div>
                  <p className="text-sm font-medium">Answer feedback</p>
                  <p className="text-xs text-slate-500">Basic rule-based review</p>
                </div>
              </div>
            </div>

            <button
              onClick={startInterview}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
            >
              Start Interview
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => setStarted(false)}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={17} />
          Exit Interview
        </button>

        <div className="mb-6 flex items-center justify-between">
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            {category} Interview
          </span>
          <span className="text-sm text-slate-400">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <div className="mb-8 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-500 transition-all"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
          <p className="text-sm font-medium text-blue-400">
            {currentQuestion.topic}
          </p>

          <h1 className="mt-4 text-2xl font-bold leading-relaxed">
            {currentQuestion.question}
          </h1>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Explain your answer clearly. Include examples wherever possible.
          </p>

          <label className="mb-3 mt-8 block text-sm font-medium">
            Your Answer
          </label>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your answer here..."
            rows={8}
            disabled={evaluating}
            className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-6 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
          />

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>Try to explain your answer in your own words.</span>
            <span>{answer.trim().length} characters</span>
          </div>
            {evaluationError && (
  <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
    {evaluationError}
  </p>
)}
          <button
  onClick={submitAnswer}
  disabled={!answer.trim() || evaluating}
  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
>
  {evaluating ? (
    <>
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      Evaluating with Gemini...
    </>
  ) : currentIndex === questions.length - 1 ? (
    <>
      Finish Interview
      <CheckCircle2 size={18} />
    </>
  ) : (
    <>
      Submit & Next
      <Send size={17} />
    </>
  )}
</button>
        </div>
      </div>
    </main>
  );
}
