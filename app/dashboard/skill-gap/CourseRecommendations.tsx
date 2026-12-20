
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
    skill: "java",
    title: "Java Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/java/",
    description: "Learn Java syntax, OOP, classes and programming fundamentals.",
  },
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
    provider: "GeeksforGeeks",
    level: "Beginner",
    url: "https://www.geeksforgeeks.org/data-structures/",
    description: "Study arrays, linked lists, trees, sorting and algorithms.",
  },
  {
    skill: "object-oriented programming",
    title: "Java OOP Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/java/java_oop.asp",
    description: "Understand classes, objects, inheritance and polymorphism.",
  },
  {
    skill: "sql",
    title: "SQL Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/sql/",
    description: "Learn queries, filtering, joins and database operations.",
  },
  {
    skill: "dbms",
    title: "Database Management Tutorial",
    provider: "GeeksforGeeks",
    level: "Beginner",
    url: "https://www.geeksforgeeks.org/dbms/",
    description: "Explore relational databases, normalization and transactions.",
  },
  {
    skill: "operating systems",
    title: "Operating Systems",
    provider: "GeeksforGeeks",
    level: "Beginner",
    url: "https://www.geeksforgeeks.org/operating-systems/",
    description: "Study processes, memory management and scheduling.",
  },
  {
    skill: "computer networks",
    title: "Computer Networks",
    provider: "GeeksforGeeks",
    level: "Beginner",
    url: "https://www.geeksforgeeks.org/computer-network-tutorials/",
    description: "Understand networking concepts and communication protocols.",
  },
  {
    skill: "git and github",
    title: "Git Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/git/",
    description: "Learn version control, commits and GitHub workflows.",
  },
  {
    skill: "problem solving",
    title: "Algorithm Practice",
    provider: "HackerRank",
    level: "Beginner",
    url: "https://www.hackerrank.com/domains/algorithms",
    description: "Practice coding challenges and logical problem solving.",
  },
  {
    skill: "mathematics and statistics",
    title: "Statistics and Probability",
    provider: "Khan Academy",
    level: "Beginner",
    url: "https://www.khanacademy.org/math/statistics-probability",
    description: "Build foundations in statistics and probability.",
  },
  {
    skill: "linear algebra",
    title: "Essence of Linear Algebra",
    provider: "3Blue1Brown",
    level: "Beginner",
    url: "https://www.3blue1brown.com/topics/linear-algebra",
    description: "Understand vectors, matrices and linear transformations.",
  },
  {
    skill: "machine learning",
    title: "Machine Learning Crash Course",
    provider: "Google",
    level: "Beginner",
    url: "https://developers.google.com/machine-learning/crash-course",
    description: "Learn ML concepts, models and practical exercises.",
  },
  {
    skill: "deep learning",
    title: "Deep Learning Course",
    provider: "fast.ai",
    level: "Intermediate",
    url: "https://course.fast.ai/",
    description: "Explore neural networks and practical deep learning.",
  },
  {
    skill: "sql",
    title: "SQL Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/sql/",
    description: "Practice SQL queries and relational database concepts.",
  },
  {
    skill: "data analysis",
    title: "Data Analytics Tutorials",
    provider: "Kaggle",
    level: "Beginner",
    url: "https://www.kaggle.com/learn",
    description: "Practice data analysis with hands-on learning exercises.",
  },
  {
    skill: "natural language processing",
    title: "NLP Course",
    provider: "Hugging Face",
    level: "Intermediate",
    url: "https://huggingface.co/learn/nlp-course",
    description: "Learn NLP, transformers and language models.",
  },
  {
    skill: "statistics",
    title: "Statistics and Probability",
    provider: "Khan Academy",
    level: "Beginner",
    url: "https://www.khanacademy.org/math/statistics-probability",
    description: "Learn descriptive statistics and statistical reasoning.",
  },
  {
    skill: "probability",
    title: "Probability",
    provider: "Khan Academy",
    level: "Beginner",
    url: "https://www.khanacademy.org/math/statistics-probability",
    description: "Understand probability, distributions and applications.",
  },
  {
    skill: "pandas",
    title: "Pandas Getting Started",
    provider: "Pandas",
    level: "Beginner",
    url: "https://pandas.pydata.org/docs/getting_started/",
    description: "Learn data manipulation and analysis using Pandas.",
  },
  {
    skill: "numpy",
    title: "NumPy Quickstart",
    provider: "NumPy",
    level: "Beginner",
    url: "https://numpy.org/doc/stable/user/quickstart.html",
    description: "Learn arrays, numerical operations and scientific computing.",
  },
  {
    skill: "data visualization",
    title: "Data Visualization",
    provider: "Kaggle",
    level: "Beginner",
    url: "https://www.kaggle.com/learn/data-visualization",
    description: "Learn to create charts and communicate data insights.",
  },
  {
    skill: "power bi",
    title: "Power BI Learning",
    provider: "Microsoft Learn",
    level: "Beginner",
    url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi",
    description: "Learn dashboards, reports and business intelligence.",
  },
  {
    skill: "html",
    title: "HTML Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/html/",
    description: "Learn webpage structure and HTML elements.",
  },
  {
    skill: "css",
    title: "CSS Tutorial",
    provider: "W3Schools",
    level: "Beginner",
    url: "https://www.w3schools.com/css/",
    description: "Learn styling, layouts, responsive design and animations.",
  },
  {
    skill: "javascript",
    title: "JavaScript Guide",
    provider: "MDN",
    level: "Beginner",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    description: "Learn JavaScript fundamentals and browser programming.",
  },
  {
    skill: "typescript",
    title: "TypeScript Handbook",
    provider: "TypeScript",
    level: "Beginner",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    description: "Learn types, interfaces and TypeScript fundamentals.",
  },
  {
    skill: "react",
    title: "React Learn",
    provider: "React",
    level: "Beginner",
    url: "https://react.dev/learn",
    description: "Learn components, props, state and React hooks.",
  },
  {
    skill: "next.js",
    title: "Next.js Learn",
    provider: "Next.js",
    level: "Beginner",
    url: "https://nextjs.org/learn",
    description: "Build full-stack applications using Next.js.",
  },
  {
    skill: "node.js",
    title: "Node.js Learn",
    provider: "Node.js",
    level: "Beginner",
    url: "https://nodejs.org/en/learn",
    description: "Learn server-side JavaScript and backend development.",
  },
  {
    skill: "rest apis",
    title: "REST API Guide",
    provider: "MDN",
    level: "Beginner",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides",
    description: "Understand HTTP requests, responses and web APIs.",
  },
  {
    skill: "linux",
    title: "Linux Journey",
    provider: "Linux Journey",
    level: "Beginner",
    url: "https://linuxjourney.com/",
    description: "Learn Linux commands, filesystems and administration.",
  },
  {
    skill: "aws",
    title: "AWS Cloud Practitioner",
    provider: "AWS",
    level: "Beginner",
    url: "https://skillbuilder.aws/",
    description: "Explore cloud computing and AWS services.",
  },
  {
    skill: "docker",
    title: "Docker Get Started",
    provider: "Docker",
    level: "Beginner",
    url: "https://docs.docker.com/get-started/",
    description: "Learn containers, images and Docker workflows.",
  },
  {
    skill: "kubernetes",
    title: "Kubernetes Basics",
    provider: "Kubernetes",
    level: "Intermediate",
    url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    description: "Learn container orchestration and deployments.",
  },
  {
    skill: "ci/cd",
    title: "GitHub Actions",
    provider: "GitHub",
    level: "Beginner",
    url: "https://docs.github.com/en/actions",
    description: "Learn automated testing, workflows and deployment.",
  },
  {
    skill: "cloud security",
    title: "AWS Security Learning",
    provider: "AWS",
    level: "Beginner",
    url: "https://docs.aws.amazon.com/security/",
    description: "Understand cloud security fundamentals and best practices.",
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

  try {
    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData.user) {
      throw new Error("Please log in again to save your progress.");
    }

    const { error: saveError } = await supabase
      .from("skill_learning_progress")
      .upsert(
        {
          user_id: authData.user.id,
          skill: key,
          is_completed: !wasCompleted,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,skill" }
      );

    if (saveError) {
      throw saveError;
    }

    setCompleted((previous) =>
      wasCompleted
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );
  } catch (error) {
    console.error("LEARNING PROGRESS ERROR:", error);

    setError(
      error instanceof Error
        ? error.message
        : "Unable to save your progress. Please try again."
    );
  } finally {
    setSavingSkill(null);
  }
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
