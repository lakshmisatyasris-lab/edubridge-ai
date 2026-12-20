
"use client";

import { useEffect, useState } from "react";
import {
  Target,
  BookCheck,
  TrendingUp,
  BookOpen,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const careerSkills: Record<string, string[]> = {
  "software engineer": [
    "Java",
    "Python",
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "SQL",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Git and GitHub",
    "Problem Solving",
  ],
  "ai/ml engineer": [
    "Python",
    "Mathematics and Statistics",
    "Linear Algebra",
    "Data Structures and Algorithms",
    "Machine Learning",
    "Deep Learning",
    "SQL",
    "Data Analysis",
    "Natural Language Processing",
    "Git and GitHub",
  ],
  "data scientist": [
    "Python", "SQL", "Statistics", "Probability",
    "Data Analysis", "Pandas", "NumPy",
    "Data Visualization", "Machine Learning", "Power BI",
  ],
  "web developer": [
    "HTML", "CSS", "JavaScript", "TypeScript",
    "React", "Next.js", "Node.js", "SQL",
    "Git and GitHub", "REST APIs",
  ],
  "cloud engineer": [
    "Linux", "Computer Networking", "Python",
    "AWS", "Docker", "Kubernetes", "CI/CD",
    "Git and GitHub", "SQL", "Cloud Security",
  ],
};

function normalize(value: string) {
  const aliases: Record<string, string> = {
    dsa: "data structures and algorithms",
    oop: "object-oriented programming",
    oops: "object-oriented programming",
    git: "git and github",
    github: "git and github",
    os: "operating systems",
    cn: "computer networks",
    ml: "machine learning",
    dl: "deep learning",
    nlp: "natural language processing",
    js: "javascript",
    ts: "typescript",
    api: "rest apis",
  };

  const cleaned = value.trim().toLowerCase();
  return aliases[cleaned] || cleaned;
}

export default function LearningOverview() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [coverage, setCoverage] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [remainingCount, setRemainingCount] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    async function loadLearningOverview() {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        setError("Please log in to view your learning overview.");
        setLoading(false);
        return;
      }

      const metadata = authData.user.user_metadata || {};
      const roleKey = String(metadata.target_role || "")
        .trim()
        .toLowerCase();

      const requiredSkills = careerSkills[roleKey] || [];

      const rawSkills = metadata.skills;
      const studentSkills: string[] = Array.isArray(rawSkills)
        ? rawSkills.map(String)
        : typeof rawSkills === "string"
          ? rawSkills.split(",").map((s: string) => s.trim())
          : [];

      const normalizedStudentSkills = new Set(
        studentSkills.map(normalize)
      );

      const matchedSkills = requiredSkills.filter((skill) =>
        normalizedStudentSkills.has(normalize(skill))
      );

      const missingSkills = requiredSkills.filter(
        (skill) => !normalizedStudentSkills.has(normalize(skill))
      );

      const careerCoverage = requiredSkills.length
        ? Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
          )
        : 0;

      const { data, error: progressError } = await supabase
        .from("skill_learning_progress")
        .select("skill, is_completed")
        .eq("user_id", authData.user.id);

      if (progressError) {
        console.error("Dashboard progress error:", progressError);
        setError("Unable to load your learning statistics.");
        setLoading(false);
        return;
      }

      const completedSkills = new Set(
        (data || [])
          .filter((item) => item.is_completed)
          .map((item) => normalize(item.skill))
      );

      const completed = missingSkills.filter((skill) =>
        completedSkills.has(normalize(skill))
      ).length;

      const remaining = missingSkills.length - completed;

      const learningProgress = missingSkills.length
        ? Math.round((completed / missingSkills.length) * 100)
        : 0;

      setCoverage(careerCoverage);
      setCompletedCount(completed);
      setRemainingCount(remaining);
      setProgress(learningProgress);
      setLoading(false);
    }

    loadLearningOverview();
  }, []);

  if (loading) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <Loader2 className="mx-auto animate-spin text-violet-600" size={28} />
        <p className="mt-3 text-sm text-slate-500">
          Loading your learning overview...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-red-200 bg-white p-6">
        <div className="flex items-center gap-2 text-red-600">
          <AlertCircle size={20} />
          <p className="text-sm">{error}</p>
        </div>
      </section>
    );
  }

  const stats = [
    {
      title: "Career Skill Coverage",
      value: `${coverage}%`,
      description: "Required skills in your profile",
      icon: Target,
      color: "bg-violet-100 text-violet-700",
    },
    {
      title: "Courses Completed",
      value: completedCount,
      description: "Recommended courses completed",
      icon: BookCheck,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Courses Remaining",
      value: remainingCount,
      description: "Recommended courses to complete",
      icon: BookOpen,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Learning Progress",
      value: `${progress}%`,
      description: "Completion of recommended courses",
      icon: TrendingUp,
      color: "bg-blue-100 text-blue-700",
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Your Learning Overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Track your career skill coverage and learning progress.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <span className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </span>
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                {stat.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">
            Recommended Course Completion
          </h3>
          <span className="font-bold text-violet-700">{progress}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-violet-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          {completedCount} completed out of{" "}
          {completedCount + remainingCount} recommended courses.
        </p>
      </div>
    </section>
  );
}
