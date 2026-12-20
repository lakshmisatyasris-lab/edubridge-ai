
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Search,
  Sparkles,
  Target,
} from "lucide-react";

type Project = {
  title: string;
  description: string;
  technologies: string;
};

type ATSAnalyzerProps = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  degree: string;
  branch: string;
  college: string;
  graduationYear: string;
  cgpa: string;
  targetRole: string;
  skills: string;
  summary: string;
  projects: Project[];
  achievements: string;
  certifications: string;
};

const keywordLibrary = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "SQL",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Spring Boot",
  "REST API",
  "API",
  "Git",
  "GitHub",
  "Data Structures",
  "Algorithms",
  "OOP",
  "Object Oriented Programming",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "AWS",
  "Docker",
  "Machine Learning",
  "Artificial Intelligence",
  "Generative AI",
  "Problem Solving",
  "Communication",
  "Teamwork",
  "Leadership",
  "Agile",
  "Testing",
  "Debugging",
];

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ");
}

export default function ATSAnalyzer({
  fullName,
  email,
  phone,
  location,
  linkedin,
  github,
  portfolio,
  degree,
  branch,
  college,
  graduationYear,
  cgpa,
  targetRole,
  skills,
  summary,
  projects,
  achievements,
  certifications,
}: ATSAnalyzerProps) {
  const [jobDescription, setJobDescription] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const resumeText = [
    fullName,
    email,
    phone,
    location,
    linkedin,
    github,
    portfolio,
    degree,
    branch,
    college,
    graduationYear,
    cgpa,
    targetRole,
    skills,
    summary,
    ...projects.map(
      (project) =>
        `${project.title} ${project.description} ${project.technologies}`
    ),
    achievements,
    certifications,
  ]
    .join(" ")
    .toLowerCase();

  const analysis = useMemo(() => {
    const checks = [
      {
        name: "Full name",
        passed: Boolean(fullName.trim()),
        points: 8,
        suggestion: "Add your full name.",
      },
      {
        name: "Email address",
        passed: Boolean(email.trim()),
        points: 8,
        suggestion: "Add a professional email address.",
      },
      {
        name: "Phone number",
        passed: Boolean(phone.trim()),
        points: 5,
        suggestion: "Add your contact number.",
      },
      {
        name: "Education",
        passed: Boolean(
          degree.trim() &&
          branch.trim() &&
          college.trim() &&
          graduationYear.trim()
        ),
        points: 12,
        suggestion:
          "Complete your degree, branch, college and graduation year.",
      },
      {
        name: "Technical skills",
        passed: Boolean(skills.trim()),
        points: 15,
        suggestion:
          "Add relevant technical skills that you can demonstrate.",
      },
      {
        name: "Professional summary",
        passed: Boolean(summary.trim()),
        points: 12,
        suggestion:
          "Write a concise professional summary.",
      },
      {
        name: "Projects",
        passed: projects.some(
          (project) =>
            project.title.trim() &&
            project.description.trim()
        ),
        points: 15,
        suggestion:
          "Add at least one project with a clear description.",
      },
      {
        name: "Certifications",
        passed: Boolean(certifications.trim()),
        points: 5,
        suggestion:
          "Add relevant certifications if you have them.",
      },
      {
        name: "Achievements",
        passed: Boolean(achievements.trim()),
        points: 5,
        suggestion:
          "Include genuine achievements or leadership activities.",
      },
      {
        name: "Professional links",
        passed: Boolean(linkedin.trim() || github.trim() || portfolio.trim()),
        points: 5,
        suggestion:
          "Add a LinkedIn, GitHub or portfolio link if available.",
      },
      {
        name: "Project technologies",
        passed: projects.some(
          (project) => project.technologies.trim()
        ),
        points: 5,
        suggestion:
          "Mention the technologies used in your projects.",
      },
      {
        name: "Target role",
        passed: Boolean(targetRole.trim()),
        points: 5,
        suggestion:
          "Specify the role you are applying for.",
      },
    ];

    const totalPoints = checks.reduce(
      (total, check) => total + check.points,
      0
    );

    const earnedPoints = checks.reduce(
      (total, check) =>
        total + (check.passed ? check.points : 0),
      0
    );

    const score = Math.round(
      (earnedPoints / totalPoints) * 100
    );

    const suggestions = checks
      .filter((check) => !check.passed)
      .map((check) => check.suggestion);

    return {
      score,
      checks,
      suggestions,
    };
  }, [
    fullName,
    email,
    phone,
    linkedin,
    github,
    portfolio,
    degree,
    branch,
    college,
    graduationYear,
    targetRole,
    skills,
    summary,
    projects,
    certifications,
    achievements,
  ]);

  const keywordResults = useMemo(() => {
    if (!jobDescription.trim()) {
      return {
        matched: [],
        missing: [],
        total: 0,
      };
    }

    const description = normalize(jobDescription);
    const resume = normalize(resumeText);

    const relevantKeywords = keywordLibrary.filter((keyword) =>
      description.includes(normalize(keyword))
    );

    const matched = relevantKeywords.filter((keyword) =>
      resume.includes(normalize(keyword))
    );

    const missing = relevantKeywords.filter(
      (keyword) => !resume.includes(normalize(keyword))
    );

    return {
      matched,
      missing,
      total: relevantKeywords.length,
    };
  }, [jobDescription, resumeText]);

  const matchPercentage =
    keywordResults.total > 0
      ? Math.round(
          (keywordResults.matched.length /
            keywordResults.total) *
            100
        )
      : 0;

  function handleAnalyze() {
    setAnalyzed(true);
  }

  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
          <Activity size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-950">
            ATS Resume Analyzer
          </h2>
          <p className="text-sm text-slate-500">
            Check your resume readiness and job-description match.
          </p>
        </div>
      </div>

      {/* ATS score */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl bg-violet-50 p-5">
          <p className="text-sm font-semibold text-violet-800">
            Resume readiness score
          </p>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-5xl font-bold text-violet-700">
              {analysis.score}
            </span>
            <span className="mb-1 text-sm text-violet-600">
              / 100
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-violet-200">
            <div
              className="h-full rounded-full bg-violet-600 transition-all"
              style={{ width: `${analysis.score}%` }}
            />
          </div>

          <p className="mt-3 text-xs text-violet-800">
            Based on the completeness of your resume sections.
            This is not an employer ATS score.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-700">
            Section checklist
          </p>

          <div className="mt-4 space-y-3">
            {analysis.checks.map((check) => (
              <div
                key={check.name}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-sm text-slate-700">
                  {check.name}
                </span>

                {check.passed ? (
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-green-600"
                  />
                ) : (
                  <AlertCircle
                    size={18}
                    className="shrink-0 text-amber-500"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Improvement suggestions */}
      <div className="rounded-xl border border-slate-200 p-5">
        <h3 className="flex items-center gap-2 font-bold text-slate-900">
          <Sparkles size={19} className="text-violet-600" />
          Resume improvement suggestions
        </h3>

        {analysis.suggestions.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {analysis.suggestions.map((suggestion) => (
              <li
                key={suggestion}
                className="flex gap-2 text-sm text-slate-700"
              >
                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-500"
                />
                {suggestion}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-green-700">
            All the sections included in this checklist are complete.
            Continue improving the quality of your content.
          </p>
        )}
      </div>

      {/* Job description matching */}
      <div className="rounded-xl border border-slate-200 p-5">
        <h3 className="flex items-center gap-2 font-bold text-slate-900">
          <Target size={19} className="text-violet-600" />
          Job Description Matching
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Paste a job description to identify relevant technical
          keywords that appear in your resume and those that are missing.
        </p>

        <textarea
          rows={7}
          value={jobDescription}
          onChange={(event) => {
            setJobDescription(event.target.value);
            setAnalyzed(false);
          }}
          placeholder="Paste the complete job description here..."
          className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={!jobDescription.trim()}
          className="mt-4 flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Search size={17} />
          Analyze Job Match
        </button>

        {analyzed && (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">
                Job keyword match
              </p>

              <div className="mt-2 flex items-end gap-2">
                <span className="text-4xl font-bold text-violet-700">
                  {matchPercentage}%
                </span>
                <span className="mb-1 text-xs text-slate-500">
                  of identified keywords found
                </span>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-violet-600"
                  style={{ width: `${matchPercentage}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {keywordResults.matched.length} matched out of{" "}
                {keywordResults.total} recognized keywords.
                This is a keyword comparison, not a hiring prediction.
              </p>
            </div>

            {keywordResults.total === 0 ? (
              <p className="text-sm text-amber-700">
                No keywords from the current technical keyword
                library were identified. Try a job description
                containing specific skills or technologies.
              </p>
            ) : (
              <>
                <div>
                  <h4 className="font-semibold text-green-700">
                    Matched keywords
                  </h4>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {keywordResults.matched.length > 0 ? (
                      keywordResults.matched.map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-full bg-green-50 px-3 py-2 text-xs font-medium text-green-700"
                        >
                          {keyword}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No recognized keywords matched yet.
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-amber-700">
                    Missing keywords
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Add these only if you genuinely have the
                    corresponding knowledge or experience.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {keywordResults.missing.length > 0 ? (
                      keywordResults.missing.map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-full bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700"
                        >
                          {keyword}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-green-700">
                        All recognized keywords from this
                        description were found in your resume.
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <p className="text-xs leading-5 text-slate-400">
        Note: This analyzer uses a fixed keyword library and
        section-completeness rules. It does not evaluate the
        accuracy of your claims, employer-specific ATS behavior,
        writing quality or actual suitability for a job.
      </p>
    </section>
  );
}
