
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ProfilePage() {
  const router = useRouter();
  const [studyHours, setStudyHours] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [fullName, setFullName] = useState("");
  const [degree, setDegree] = useState("B.Tech");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/auth/login");
        return;
      }

      const metadata = data.user.user_metadata ?? {};

      setFullName(metadata.full_name ?? "");
      setDegree(metadata.degree ?? "B.Tech");
      setBranch(metadata.branch ?? "");
      setYear(metadata.study_year ?? "");
      setTargetRole(metadata.target_role ?? "");
      setSkills(metadata.skills ?? "");
      setStudyHours(metadata.available_study_hours ?? "");
      setTargetDate(metadata.target_completion_date ?? "");
      setLoading(false);
    }

    loadProfile();
  }, [router]);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/auth/login");
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        data: {
  full_name: fullName,
  degree,
  branch,
  study_year: year,
  target_role: targetRole,
  skills,
  available_study_hours: Number(studyHours),
  target_completion_date: targetDate || null,
},
      });

      
      if (updateError) {
  setError(updateError.message);
  return;
}

setMessage("Your profile has been saved successfully!");

router.push("/dashboard");
router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save your profile."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-violet-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-violet-600">
              STUDENT ONBOARDING
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">
              Complete Your Profile
            </h1>
            <p className="mt-2 text-slate-500">
              Tell us about yourself so EduBridge AI can personalize your
              career journey.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Degree
              </label>
              <select
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
              >
                <option>B.Tech</option>
                <option>B.E.</option>
                <option>B.Sc</option>
                <option>BCA</option>
                <option>MCA</option>
                <option>M.Tech</option>
                <option>MBA</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Branch / Specialization
              </label>
              <input
                required
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="e.g. Computer Science and Engineering"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Current Study Year
              </label>
              <select
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
              >
                <option value="">Select your year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Target Career
              </label>
              <select
                required
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
              >
                <option value="">Select your career goal</option>
                <option value="Software Engineer">Software Engineer / SDE</option>
                <option value="AI/ML Engineer">AI / ML Engineer</option>
                <option value="Data Scientist">Data Scientist</option>
                <option value="Web Developer">Web Developer</option>
                <option value="Cloud Engineer">Cloud Engineer</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Current Skills
              </label>
              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                rows={4}
                placeholder="e.g. Java, Python, HTML, CSS, SQL"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
              />
              <p className="mt-2 text-xs text-slate-400">
                Separate your skills using commas.
              </p>
            </div>
            
<div>
  <label className="mb-2 block text-sm font-medium">
    Available Study Hours Per Day
  </label>

  <select
    required
    value={studyHours}
    onChange={(e) => setStudyHours(e.target.value)}
    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
  >
    <option value="">Select daily study hours</option>
    <option value="1">1 hour</option>
    <option value="2">2 hours</option>
    <option value="3">3 hours</option>
    <option value="4">4 hours</option>
    <option value="5">5 hours</option>
    <option value="6">6 hours</option>
    <option value="8">8 hours</option>
  </select>
</div>

<div>
  <label className="mb-2 block text-sm font-medium">
    Target Completion Date
  </label>

  <input
    type="date"
    value={targetDate}
    min={new Date().toISOString().split("T")[0]}
    onChange={(e) => setTargetDate(e.target.value)}
    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
  />

  <p className="mt-2 text-xs text-slate-400">
    When would you like to achieve your career preparation goal?
    This field is optional.
  </p>
</div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
            >
              {saving ? "Saving Profile..." : "Save My Profile"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
