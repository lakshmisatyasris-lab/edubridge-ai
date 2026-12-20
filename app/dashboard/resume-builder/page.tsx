
"use client";
import ATSAnalyzer from "./ATSAnalyzer";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Download,
  FileText,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Project = {
  title: string;
  description: string;
  technologies: string;
};

type ResumeData = {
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

const emptyProject: Project = {
  title: "",
  description: "",
  technologies: "",
};

const initialResume: ResumeData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  github: "",
  portfolio: "",
  degree: "B.Tech",
  branch: "",
  college: "",
  graduationYear: "",
  cgpa: "",
  targetRole: "",
  skills: "",
  summary: "",
  projects: [{ ...emptyProject }],
  achievements: "",
  certifications: "",
};

function normalizeSkills(value: unknown): string {
  if (Array.isArray(value)) {
    return value
      .filter((item) => typeof item === "string")
      .join(", ");
  }

  if (typeof value === "string") {
    return value
      .split(/[,;\n]+/)
      .map((item) => item.trim())
      .filter(Boolean)
      .join(", ");
  }

  return "";
}

function normalizeProjects(value: unknown): Project[] {
  if (!Array.isArray(value)) {
    return [{ ...emptyProject }];
  }

  const projects = value
    .filter(
      (item): item is Record<string, unknown> =>
        typeof item === "object" && item !== null
    )
    .map((item) => ({
      title: typeof item.title === "string" ? item.title : "",
      description:
        typeof item.description === "string"
          ? item.description
          : "",
      technologies:
        typeof item.technologies === "string"
          ? item.technologies
          : "",
    }));

  return projects.length > 0 ? projects : [{ ...emptyProject }];
}

function arrayToText(value: unknown): string {
  if (!Array.isArray(value)) return "";

  return value
    .filter((item) => typeof item === "string")
    .join("\n");
}

export default function ResumeBuilderPage() {
  const router = useRouter();

  const [resume, setResume] = useState<ResumeData>(initialResume);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadResume() {
      try {
        const supabase = createClient();

        const { data, error: authError } =
          await supabase.auth.getUser();

        if (authError || !data.user) {
          router.replace("/auth/login");
          return;
        }

        const user = data.user;
        const metadata = user.user_metadata ?? {};

        const { data: savedResume, error: resumeError } =
          await supabase
            .from("student_resumes")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle();

        if (resumeError) {
          throw resumeError;
        }

        if (!active) return;

        setResume({
          fullName: metadata.full_name ?? "",
          email: user.email ?? "",
          phone: savedResume?.phone ?? "",
          location: savedResume?.location ?? "",
          linkedin: savedResume?.linkedin_url ?? "",
          github: savedResume?.github_url ?? "",
          portfolio: savedResume?.portfolio_url ?? "",

          degree:
            savedResume?.degree ??
            metadata.degree ??
            "B.Tech",

          branch:
            savedResume?.branch ??
            metadata.branch ??
            "",

          college: savedResume?.college_name ?? "",
          graduationYear: savedResume?.graduation_year ?? "",
          cgpa: savedResume?.cgpa ?? "",

          targetRole:
            savedResume?.target_role ??
            metadata.target_role ??
            "",

          skills: normalizeSkills(
            savedResume?.skills ?? metadata.skills
          ),

          summary:
            savedResume?.professional_summary ?? "",

          projects: normalizeProjects(savedResume?.projects),

          achievements: arrayToText(
            savedResume?.achievements
          ),

          certifications: arrayToText(
            savedResume?.certifications
          ),
        });
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your resume."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadResume();

    return () => {
      active = false;
    };
  }, [router]);

  function updateField(
    field: keyof ResumeData,
    value: string
  ) {
    setResume((previous) => ({
      ...previous,
      [field]: value,
    }));

    setMessage("");
  }

  function updateProject(
    index: number,
    field: keyof Project,
    value: string
  ) {
    setResume((previous) => {
      const projects = [...previous.projects];

      projects[index] = {
        ...projects[index],
        [field]: value,
      };

      return { ...previous, projects };
    });

    setMessage("");
  }

  function addProject() {
    setResume((previous) => ({
      ...previous,
      projects: [
        ...previous.projects,
        { ...emptyProject },
      ],
    }));
  }

  function removeProject(index: number) {
    setResume((previous) => ({
      ...previous,
      projects: previous.projects.filter(
        (_, projectIndex) => projectIndex !== index
      ),
    }));
  }

  async function handleSave(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      const { data, error: authError } =
        await supabase.auth.getUser();

      if (authError || !data.user) {
        router.replace("/auth/login");
        return;
      }

      const user = data.user;

      const cleanProjects = resume.projects
        .filter(
          (project) =>
            project.title.trim() ||
            project.description.trim() ||
            project.technologies.trim()
        )
        .map((project) => ({
          title: project.title.trim(),
          description: project.description.trim(),
          technologies: project.technologies.trim(),
        }));

      const cleanAchievements = resume.achievements
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

      const cleanCertifications = resume.certifications
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

      // Keep the existing profile metadata synchronized.
      const { error: metadataError } =
        await supabase.auth.updateUser({
          data: {
            full_name: resume.fullName.trim(),
            degree: resume.degree.trim(),
            branch: resume.branch.trim(),
            target_role: resume.targetRole.trim(),
            skills: resume.skills.trim(),
          },
        });

      if (metadataError) {
        throw metadataError;
      }

      // Save all resume information in the database.
      const { error: saveError } = await supabase
        .from("student_resumes")
        .upsert(
          {
            user_id: user.id,

            phone: resume.phone.trim(),
            location: resume.location.trim(),

            linkedin_url: resume.linkedin.trim(),
            github_url: resume.github.trim(),
            portfolio_url: resume.portfolio.trim(),

            degree: resume.degree.trim(),
            branch: resume.branch.trim(),
            target_role: resume.targetRole.trim(),
            skills: resume.skills.trim(),

            professional_summary: resume.summary.trim(),

            college_name: resume.college.trim(),
            graduation_year: resume.graduationYear.trim(),
            cgpa: resume.cgpa.trim(),

            projects: cleanProjects,
            achievements: cleanAchievements,
            certifications: cleanCertifications,

            updated_at: new Date().toISOString(),
          },
          {
            onConflict: "user_id",
          }
        );

      if (saveError) {
        throw saveError;
      }

      setMessage(
        "Your resume details have been saved successfully!"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save your resume. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  function downloadResume() {
    window.print();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">
          Preparing your Resume Builder...
        </p>
      </main>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const educationTitle = [
    resume.degree.trim(),
    resume.branch.trim(),
  ]
    .filter(Boolean)
    .join(" - ");

  const contactDetails = [
    resume.email,
    resume.phone,
    resume.location,
  ]
    .filter(Boolean)
    .join(" | ");

  const profileLinks = [
    resume.linkedin,
    resume.github,
    resume.portfolio,
  ]
    .filter(Boolean)
    .join(" | ");

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:underline"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                <FileText size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-950 md:text-3xl">
                  AI Resume Builder
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Build your professional resume with EduBridge AI.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowPreview((previous) => !previous);
              setError("");
              setMessage("");
            }}
            className="rounded-xl border border-violet-200 bg-white px-5 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-50"
          >
            {showPreview ? "Edit Resume" : "Preview Resume"}
          </button>
        </div>

        {/* Resume preview */}
        {showPreview ? (
          <section className="resume-preview rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">

            <div className="mb-6 flex justify-end print:hidden">
              <button
                type="button"
                onClick={downloadResume}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
              >
                <Download size={17} />
                Download / Print PDF
              </button>
            </div>

            <header className="border-b-2 border-slate-900 pb-5">
              <h1 className="text-3xl font-bold text-slate-950">
                {resume.fullName || "Your Name"}
              </h1>

              {contactDetails && (
                <p className="mt-2 break-words text-sm text-slate-600">
                  {contactDetails}
                </p>
              )}

              {profileLinks && (
                <p className="mt-2 break-words text-sm text-slate-700">
                  {profileLinks}
                </p>
              )}
            </header>

            {resume.summary.trim() && (
              <section className="resume-section mt-6">
                <h2 className="border-b border-slate-300 pb-2 font-bold uppercase tracking-wide">
                  Professional Summary
                </h2>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {resume.summary}
                </p>
              </section>
            )}

            {(educationTitle ||
              resume.college.trim() ||
              resume.graduationYear.trim() ||
              resume.cgpa.trim()) && (
              <section className="resume-section mt-6">
                <h2 className="border-b border-slate-300 pb-2 font-bold uppercase tracking-wide">
                  Education
                </h2>

                {educationTitle && (
                  <p className="mt-3 font-semibold">
                    {educationTitle}
                  </p>
                )}

                {resume.college.trim() && (
                  <p className="text-sm text-slate-700">
                    {resume.college}
                  </p>
                )}

                {(resume.graduationYear.trim() ||
                  resume.cgpa.trim()) && (
                  <p className="text-sm text-slate-600">
                    {resume.graduationYear.trim() &&
                      `Graduation: ${resume.graduationYear.trim()}`}

                    {resume.graduationYear.trim() &&
                      resume.cgpa.trim() &&
                      " | "}

                    {resume.cgpa.trim() &&
                      `CGPA: ${resume.cgpa.trim()}`}
                  </p>
                )}
              </section>
            )}

            {resume.skills.trim() && (
              <section className="resume-section mt-6">
                <h2 className="border-b border-slate-300 pb-2 font-bold uppercase tracking-wide">
                  Technical Skills
                </h2>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {resume.skills
                    .split(/[,;\n]+/)
                    .map((skill) => skill.trim())
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </section>
            )}

            {resume.projects.some(
              (project) =>
                project.title.trim() ||
                project.description.trim()
            ) && (
              <section className="resume-section mt-6">
                <h2 className="border-b border-slate-300 pb-2 font-bold uppercase tracking-wide">
                  Projects
                </h2>

                {resume.projects
                  .filter(
                    (project) =>
                      project.title.trim() ||
                      project.description.trim()
                  )
                  .map((project, index) => (
                    <div
                      key={index}
                      className="resume-entry mt-4"
                    >
                      {project.title.trim() && (
                        <h3 className="font-semibold">
                          {project.title}
                        </h3>
                      )}

                      {project.description.trim() && (
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                          {project.description}
                        </p>
                      )}

                      {project.technologies.trim() && (
                        <p className="mt-1 text-sm text-slate-600">
                          Technologies: {project.technologies}
                        </p>
                      )}
                    </div>
                  ))}
              </section>
            )}

            {resume.certifications.trim() && (
              <section className="resume-section mt-6">
                <h2 className="border-b border-slate-300 pb-2 font-bold uppercase tracking-wide">
                  Certifications
                </h2>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                  {resume.certifications
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                </ul>
              </section>
            )}

            {resume.achievements.trim() && (
              <section className="resume-section mt-6">
                <h2 className="border-b border-slate-300 pb-2 font-bold uppercase tracking-wide">
                  Achievements and Leadership
                </h2>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                  {resume.achievements
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                </ul>
              </section>
            )}
          </section>
        ) : (
          /* Resume editor */
          <form onSubmit={handleSave} className="space-y-7">

            {/* Personal information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold">
                1. Personal Information
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Full Name
                  </label>
                  <input
                    className={inputClass}
                    value={resume.fullName}
                    onChange={(e) =>
                      updateField("fullName", e.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Email
                  </label>
                  <input
                    className={inputClass}
                    type="email"
                    value={resume.email}
                    readOnly
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Phone Number
                  </label>
                  <input
                    className={inputClass}
                    type="tel"
                    value={resume.phone}
                    onChange={(e) =>
                      updateField("phone", e.target.value)
                    }
                    placeholder="Your contact number"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Location
                  </label>
                  <input
                    className={inputClass}
                    value={resume.location}
                    onChange={(e) =>
                      updateField("location", e.target.value)
                    }
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    LinkedIn URL
                  </label>
                  <input
                    className={inputClass}
                    type="url"
                    value={resume.linkedin}
                    onChange={(e) =>
                      updateField("linkedin", e.target.value)
                    }
                    placeholder="https://linkedin.com/in/..."
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    GitHub URL
                  </label>
                  <input
                    className={inputClass}
                    type="url"
                    value={resume.github}
                    onChange={(e) =>
                      updateField("github", e.target.value)
                    }
                    placeholder="https://github.com/..."
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>
                    Portfolio URL (Optional)
                  </label>
                  <input
                    className={inputClass}
                    type="url"
                    value={resume.portfolio}
                    onChange={(e) =>
                      updateField("portfolio", e.target.value)
                    }
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold">
                2. Education
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Degree
                  </label>
                  <input
                    className={inputClass}
                    value={resume.degree}
                    onChange={(e) =>
                      updateField("degree", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Branch / Specialization
                  </label>
                  <input
                    className={inputClass}
                    value={resume.branch}
                    onChange={(e) =>
                      updateField("branch", e.target.value)
                    }
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>
                    College / University Name
                  </label>
                  <input
                    className={inputClass}
                    value={resume.college}
                    onChange={(e) =>
                      updateField("college", e.target.value)
                    }
                    placeholder="Enter your college name"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Graduation Year
                  </label>
                  <input
                    className={inputClass}
                    value={resume.graduationYear}
                    onChange={(e) =>
                      updateField("graduationYear", e.target.value)
                    }
                    placeholder="e.g. 2028"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    CGPA / Percentage
                  </label>
                  <input
                    className={inputClass}
                    value={resume.cgpa}
                    onChange={(e) =>
                      updateField("cgpa", e.target.value)
                    }
                    placeholder="e.g. 9.7"
                  />
                </div>
              </div>
            </section>

            {/* Summary and skills */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold">
                3. Career Summary and Skills
              </h2>

              <div className="mb-5">
                <label className={labelClass}>
                  Target Role
                </label>
                <input
                  className={inputClass}
                  value={resume.targetRole}
                  onChange={(e) =>
                    updateField("targetRole", e.target.value)
                  }
                  placeholder="e.g. Software Engineer"
                />
              </div>

              <div className="mb-5">
                <label className={labelClass}>
                  Professional Summary
                </label>
                <textarea
                  className={inputClass}
                  rows={4}
                  value={resume.summary}
                  onChange={(e) =>
                    updateField("summary", e.target.value)
                  }
                  placeholder="Write a short introduction about your skills, interests and career goals."
                />
              </div>

              <div>
                <label className={labelClass}>
                  Technical Skills
                </label>
                <textarea
                  className={inputClass}
                  rows={3}
                  value={resume.skills}
                  onChange={(e) =>
                    updateField("skills", e.target.value)
                  }
                  placeholder="Java, Python, SQL, HTML, CSS..."
                />

                <p className="mt-2 text-xs text-slate-400">
                  Your existing profile skills are loaded here.
                  You can edit them, and changes will be saved
                  to your profile as well.
                </p>
              </div>
            </section>

            {/* Projects */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold">
                  4. Projects
                </h2>

                <button
                  type="button"
                  onClick={addProject}
                  className="flex items-center gap-2 rounded-lg bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-100"
                >
                  <Plus size={16} />
                  Add Project
                </button>
              </div>

              {resume.projects.map((project, index) => (
                <div
                  key={index}
                  className="mb-5 rounded-xl border border-slate-200 p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-semibold">
                      Project {index + 1}
                    </h3>

                    {resume.projects.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeProject(index)}
                        className="text-red-500 hover:text-red-700"
                        aria-label="Remove project"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>

                  <input
                    className={`${inputClass} mb-3`}
                    placeholder="Project title"
                    value={project.title}
                    onChange={(e) =>
                      updateProject(
                        index,
                        "title",
                        e.target.value
                      )
                    }
                  />

                  <textarea
                    className={`${inputClass} mb-3`}
                    rows={3}
                    placeholder="Describe what the project does and what you contributed."
                    value={project.description}
                    onChange={(e) =>
                      updateProject(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                  />

                  <input
                    className={inputClass}
                    placeholder="Technologies used"
                    value={project.technologies}
                    onChange={(e) =>
                      updateProject(
                        index,
                        "technologies",
                        e.target.value
                      )
                    }
                  />
                </div>
              ))}
            </section>

            {/* Certifications and achievements */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold">
                5. Certifications and Achievements
              </h2>

              <div className="mb-5">
                <label className={labelClass}>
                  Certifications
                </label>
                <textarea
                  className={inputClass}
                  rows={4}
                  value={resume.certifications}
                  onChange={(e) =>
                    updateField("certifications", e.target.value)
                  }
                  placeholder="Enter each certification on a new line."
                />
              </div>

              <div>
                <label className={labelClass}>
                  Achievements and Leadership
                </label>
                <textarea
                  className={inputClass}
                  rows={4}
                  value={resume.achievements}
                  onChange={(e) =>
                    updateField("achievements", e.target.value)
                  }
                  placeholder="Enter each achievement on a new line."
                />
              </div>
            </section>
            <ATSAnalyzer
  fullName={resume.fullName}
  email={resume.email}
  phone={resume.phone}
  location={resume.location}
  linkedin={resume.linkedin}
  github={resume.github}
  portfolio={resume.portfolio}
  degree={resume.degree}
  branch={resume.branch}
  college={resume.college}
  graduationYear={resume.graduationYear}
  cgpa={resume.cgpa}
  targetRole={resume.targetRole}
  skills={resume.skills}
  summary={resume.summary}
  projects={resume.projects}
  achievements={resume.achievements}
  certifications={resume.certifications}
/>
            {/* Messages */}
            {error && (
              <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
                {message}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save Resume"}
              </button>

              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                <FileText size={18} />
                Preview Resume
              </button>
            </div>
          </form>
        )}

        {/* Resume tip */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-violet-100 bg-violet-50 p-4 print:hidden">
          <Sparkles
            className="mt-1 shrink-0 text-violet-600"
            size={20}
          />

          <div>
            <p className="text-sm font-semibold text-violet-900">
              Resume building tip
            </p>

            <p className="mt-1 text-sm leading-6 text-violet-800">
              Include genuine projects, measurable contributions
              and skills you can confidently explain in an interview.
            </p>
          </div>
        </div>
      </div>

      {/* Print styling */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          html,
          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          body * {
            visibility: hidden;
          }

          .resume-preview,
          .resume-preview * {
            visibility: visible;
          }

          .resume-preview {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: none !important;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
          }

          .resume-preview h1,
          .resume-preview h2,
          .resume-preview h3,
          .resume-preview p,
          .resume-preview li {
            color: black !important;
          }

          .resume-preview .resume-section {
            break-inside: auto;
            page-break-inside: auto;
          }

          .resume-preview .resume-entry {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .resume-preview header {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .print\\:hidden {
            display: none !important;
          }

          a {
            color: black !important;
            text-decoration: none !important;
          }
        }
      `}</style>
    </main>
  );
}
