
"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Circle,
  Clock,
  GraduationCap,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Course = {
  skill: string;
  title: string;
  provider: string;
  level: string;
  url: string;
  description: string;
};

const courseCatalog: Course[] = [
  {
    skill: "python",
    title: "Python Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/python/",
    description: "Learn Python syntax, variables, loops and functions.",
  },
  {
    skill: "data structures and algorithms",
    title: "DSA Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/dsa/",
    description: "Learn data structures and algorithm fundamentals.",
  },
  {
    skill: "object-oriented programming",
    title: "Java Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/java/",
    description: "Study classes, objects, inheritance and polymorphism.",
  },
  {
    skill: "sql",
    title: "SQL Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/sql/",
    description: "Learn database queries, filtering and joins.",
  },
  {
    skill: "dbms",
    title: "MySQL Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/mysql/",
    description: "Explore relational database concepts using MySQL.",
  },
  {
    skill: "git and github",
    title: "Git Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/git/",
    description: "Learn version control and code management.",
  },
  {
    skill: "operating systems",
    title: "Operating Systems Fundamentals",
    provider: "GeeksforGeeks",
    level: "Beginner",
    url: "https://www.geeksforgeeks.org/operating-systems/",
    description: "Explore processes, memory management and scheduling.",
  },
  {
    skill: "computer networks",
    title: "Computer Networks Tutorial",
    provider: "GeeksforGeeks",
    level: "Beginner",
    url: "https://www.geeksforgeeks.org/computer-network-tutorials/",
    description: "Understand networking concepts and protocols.",
  },
  {
    skill: "problem solving",
    title: "Algorithm Practice",
    provider: "HackerRank",
    level: "Beginner",
    url: "https://www.hackerrank.com/domains/algorithms",
    description: "Practice programming problems and logical thinking.",
  },
  {
    skill: "java",
    title: "Java Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/java/",
    description: "Strengthen Java fundamentals with examples.",
  },
];

function normalize(value: string) {
  const aliases: Record<string, string> = {
    dsa: "data structures and algorithms",
    oop: "object-oriented programming",
    oops: "object-oriented programming",
    git: "git and github",
    github: "git and github",
    os: "operating systems",
    cn: "computer networks",
  };

  const cleaned = value.trim().toLowerCase();
  return aliases[cleaned] || cleaned;
}

export default function CourseRecommendations({
  missingSkills,
}: {
  missingSkills: string[];
}) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingSkill, setSavingSkill] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProgress() {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        setError("Please log in to access your learning progress.");
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from("skill_learning_progress")
        .select("skill, is_completed")
        .eq("user_id", authData.user.id);

      if (fetchError) {
  console.log(
    "FETCH ERROR DETAILS:",
    JSON.stringify({
      message: fetchError.message,
      details: fetchError.details,
      hint: fetchError.hint,
      code: fetchError.code,
    })
  );

  setError("Unable to load your learning progress.");
  setLoading(false);
  return;
}

      setCompleted(
        (data || [])
          .filter((item) => item.is_completed)
          .map((item) => normalize(item.skill))
      );

      setLoading(false);
    }

    loadProgress();
  }, []);

  
async function toggleComplete(skill: string) {
  const supabase = createClient();
  const key = normalize(skill);
  const wasCompleted = completed.includes(key);

  setSavingSkill(key);
  setError("");

  const { data: authData, error: authError } =
    await supabase.auth.getUser();

  if (authError || !authData.user) {
    setError("Please log in again to save your progress.");
    setSavingSkill(null);
    return;
  }

  const { data: savedData, error: saveError } = await supabase
    .from("skill_learning_progress")
    .upsert(
      {
        user_id: authData.user.id,
        skill: key,
        is_completed: !wasCompleted,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,skill" }
    )
    .select();

  if (saveError) {
    console.error("SAVE FAILED:", saveError);
    setError(`Save failed: ${saveError.message}`);
    setSavingSkill(null);
    return;
  }

  console.log("SAVE SUCCESS:", savedData);

  setCompleted((previous) =>
    wasCompleted
      ? previous.filter((item) => item !== key)
      : [...previous, key]
  );

  setSavingSkill(null);
    setCompleted((previous) =>
      wasCompleted
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );

    setSavingSkill(null);
  }

  const recommendations = missingSkills.map((skill) => ({
    skill,
    course: courseCatalog.find(
      (item) => normalize(item.skill) === normalize(skill)
    ),
  }));

  const completedCount = recommendations.filter(({ skill }) =>
    completed.includes(normalize(skill))
  ).length;

  const total = recommendations.length;
  const progress =
    total > 0 ? Math.round((completedCount / total) * 100) : 0;

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center mb-8">
        <Loader2 className="animate-spin text-blue-600 mx-auto mb-3" size={30} />
        <p className="text-slate-600">Loading your learning progress...</p>
      </div>
    );
  }

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="text-blue-600" size={25} />
            <span className="text-sm font-semibold text-blue-700">
              PERSONALIZED LEARNING
            </span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            Recommended Courses
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Learning resources selected from your skill gaps.
          </p>
        </div>

        <div className="bg-blue-50 rounded-xl p-4 min-w-40">
          <p className="text-sm text-blue-700 font-medium">
            Courses completed
          </p>
          <p className="text-2xl font-bold text-blue-900">
            {completedCount}/{total}
          </p>
        </div>
      </div>

      <div className="mb-7">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-slate-700">
            Learning progress
          </span>
          <span className="font-bold text-blue-700">{progress}%</span>
        </div>

        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {total === 0 ? (
        <div className="text-center py-8">
          <CheckCircle2 className="mx-auto text-green-600 mb-3" size={35} />
          <h3 className="font-bold text-slate-900">
            No missing skills identified!
          </h3>
          <p className="text-sm text-slate-500 mt-2">
            Keep practicing and improving your skills.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map(({ skill, course }) => {
            const key = normalize(skill);
            const isCompleted = completed.includes(key);
            const isSaving = savingSkill === key;

            return (
              <div
                key={skill}
                className="border border-slate-200 rounded-xl p-5 hover:border-blue-300 transition"
              >
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div className="bg-blue-50 text-blue-700 p-2.5 rounded-lg">
                    <BookOpen size={22} />
                  </div>

                  {isCompleted ? (
                    <span className="text-xs font-semibold text-green-700 bg-green-50 px-3 py-1.5 rounded-full">
                      Completed
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-orange-700 bg-orange-50 px-3 py-1.5 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-500 mb-1">
                  Skill: {skill}
                </p>

                {course ? (
                  <>
                    <h3 className="font-bold text-lg text-slate-900">
                      {course.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      {course.description}
                    </p>

                    <div className="flex items-center gap-3 mt-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <GraduationCap size={14} />
                        {course.provider}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {course.level}
                      </span>
                    </div>

                    <a
                      href={course.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2.5 text-sm font-semibold"
                    >
                      Open Course <ExternalLink size={15} />
                    </a>
                  </>
                ) : (
                  <>
                    <h3 className="font-bold text-lg text-slate-900">
                      Learning resources for {skill}
                    </h3>
                    <p className="text-sm text-slate-500 mt-2">
                      A curated course for this skill will be added soon.
                    </p>
                  </>
                )}

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => toggleComplete(skill)}
                  className={`mt-3 flex items-center justify-center gap-2 w-full border rounded-lg py-2.5 text-sm font-semibold disabled:opacity-60 ${
                    isCompleted
                      ? "border-green-200 text-green-700 bg-green-50"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      Saving...
                    </>
                  ) : isCompleted ? (
                    <>
                      <CheckCircle2 size={16} />
                      Mark as incomplete
                    </>
                  ) : (
                    <>
                      <Circle size={16} />
                      Mark as completed
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-slate-400 mt-6">
        Your learning progress is saved to your EduBridge account.
      </p>
    </section>
  );
}
