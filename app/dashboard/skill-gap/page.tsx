"use client";
import CourseRecommendations from "./CourseRecommendations";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Target,
  TrendingUp,
  Clock,
  AlertCircle,
  Loader2,
  GraduationCap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Career = {
  title: string;
  skills: string[];
};

const careerSkills: Record<string, Career> = {
  "software engineer": {
    title: "Software Engineer",
    skills: [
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
  },
  "ai/ml engineer": {
    title: "AI / ML Engineer",
    skills: [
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
  },
  "data scientist": {
    title: "Data Scientist",
    skills: [
      "Python",
      "SQL",
      "Statistics",
      "Probability",
      "Data Analysis",
      "Pandas",
      "NumPy",
      "Data Visualization",
      "Machine Learning",
      "Power BI",
    ],
  },
  "web developer": {
    title: "Web Developer",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "SQL",
      "Git and GitHub",
      "REST APIs",
    ],
  },
  "cloud engineer": {
    title: "Cloud Engineer",
    skills: [
      "Linux",
      "Computer Networking",
      "Python",
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Git and GitHub",
      "SQL",
      "Cloud Security",
    ],
  },
};

function normalize(value: string) {
  const aliases: Record<string, string> = {
    dsa: "data structures and algorithms",
    "data structures": "data structures and algorithms",
    oop: "object-oriented programming",
    oops: "object-oriented programming",
    git: "git and github",
    github: "git and github",
    os: "operating systems",
    cn: "computer networks",
    dbms: "dbms",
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

export default function SkillGapPage() {
  const [loading, setLoading] = useState(true);
  const [targetRole, setTargetRole] = useState("");
  const [studentSkills, setStudentSkills] = useState<string[]>([]);
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        window.location.href = "/auth/login";
        return;
      }

      const metadata = data.user.user_metadata || {};

      setStudentName(metadata.fullName || metadata.full_name || "Student");
      setTargetRole(metadata.target_role || "");

      const skills = metadata.skills;

      if (Array.isArray(skills)) {
        setStudentSkills(skills.map(String).filter(Boolean));
      } else if (typeof skills === "string") {
        setStudentSkills(
          skills.split(",").map((skill: string) => skill.trim()).filter(Boolean)
        );
      }

      setLoading(false);
    }

    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  const roleKey = targetRole.trim().toLowerCase();
  const career = careerSkills[roleKey];

  const matchedSkills = career
    ? career.skills.filter((required) =>
        studentSkills.some(
          (skill) => normalize(skill) === normalize(required)
        )
      )
    : [];

  const missingSkills = career
    ? career.skills.filter(
        (required) =>
          !studentSkills.some(
            (skill) => normalize(skill) === normalize(required)
          )
      )
    : [];

  const coverage = career
    ? Math.round((matchedSkills.length / career.skills.length) * 100)
    : 0;

  const prioritySkills = missingSkills.slice(0, 5);

  if (!career) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 md:p-10">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-8"
          >
            <ArrowLeft size={18} /> Back to Dashboard
          </Link>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
            <GraduationCap size={44} className="mx-auto text-blue-600 mb-4" />
            <h1 className="text-2xl font-bold text-slate-900 mb-3">
              Complete Your Career Profile
            </h1>
            <p className="text-slate-600 mb-6">
              We need your target career role to identify the skills you
              should learn and create your skill gap report.
            </p>
            <Link
              href="/dashboard/profile"
              className="inline-flex rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700"
            >
              Complete My Profile
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-5 md:p-10">
      <div className="max-w-6xl mx-auto">

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-8"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
              <Target size={25} />
            </div>
            <span className="text-sm font-semibold text-blue-700">
              YOUR CAREER DEVELOPMENT
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Skill Gap Analysis
          </h1>

          <p className="text-slate-600 mt-2">
            Hello {studentName}! Let's identify what you know and what
            you need to learn to become a {career.title}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500 text-sm">Career readiness coverage</span>
              <TrendingUp className="text-blue-600" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900">
              {coverage}%
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Based on skills listed in your profile
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500 text-sm">Skills identified</span>
              <BookOpen className="text-purple-600" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900">
              {matchedSkills.length}/{career.skills.length}
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Required skills found in your profile
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500 text-sm">Skills to develop</span>
              <Target className="text-orange-500" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900">
              {missingSkills.length}
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Skills not yet listed in your profile
            </p>
          </div>

        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Your Target Career
          </h2>
          <p className="text-slate-600 mb-5">
            Your current career goal is:
          </p>
          <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-800 px-5 py-3 rounded-xl font-semibold">
            <GraduationCap size={22} />
            {career.title}
          </div>

          <div className="mt-7">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-slate-700">
                Skill coverage
              </span>
              <span className="font-bold text-blue-700">{coverage}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all"
                style={{ width: `${coverage}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 className="text-green-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Skills in Your Profile
              </h2>
            </div>

            {matchedSkills.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-green-50 border border-green-200 text-green-800 px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm">
                No matching skills found yet. Add your current skills to
                your profile.
              </p>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-5">
              <AlertCircle className="text-orange-500" />
              <h2 className="text-xl font-bold text-slate-900">
                Skills You Need to Learn
              </h2>
            </div>

            {missingSkills.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    + {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-green-700 text-sm">
                All benchmark skills are listed in your profile!
              </p>
            )}
          </div>

        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Target className="text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">
              Recommended Learning Priorities
            </h2>
          </div>

          <p className="text-slate-600 text-sm mb-6">
            Start by focusing on these skills. We will build a
            time-based learning roadmap in the next stage.
          </p>

          {prioritySkills.length > 0 ? (
            <div className="space-y-3">
              {prioritySkills.map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </span>
                    <span className="font-medium text-slate-800">{skill}</span>
                  </div>
                  <span className="text-xs font-semibold text-orange-600">
                    To learn
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-green-700">
              No missing benchmark skills identified.
            </p>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex gap-4">
          <Clock className="text-blue-700 shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-blue-900 mb-2">
              Your Personalized Learning Roadmap
            </h3>
            <p className="text-sm text-blue-800">
              Next, we'll use your available study hours and target
              completion date to estimate learning time and create a
              daily and weekly plan for your career goal.
            </p>
          </div>
        </div>
        <CourseRecommendations missingSkills={missingSkills} />
        <p className="text-xs text-slate-500 mt-6">
          Note: This first report compares skills listed in your profile
          against a basic career benchmark. It does not test your actual
          proficiency or prove job readiness.
        </p>

      </div>
    </main>
  );
}
