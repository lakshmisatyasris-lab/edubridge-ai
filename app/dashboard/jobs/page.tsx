
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Search,
  ShieldCheck,
  MapPin,
  ExternalLink,
} from "lucide-react";

type Opportunity = {
  id: string;
  name: string;
  description: string;
  category: "Internships" | "Jobs";
  location: string;
  skills: string[];
  url: string;
  tag: string;
};

const opportunities: Opportunity[] = [
  {
    id: "aicte-internships",
    name: "AICTE National Internship Portal",
    description:
      "Explore internships from government organisations, companies, PSUs and other verified organisations.",
    category: "Internships",
    location: "All India",
    skills: ["Software", "AI / ML", "Web Development", "Engineering"],
    url: "https://internship.aicte-india.org/",
    tag: "Government of India",
  },
  {
    id: "ncs",
    name: "National Career Service",
    description:
      "Search for private and government jobs, internships, career guidance and employment opportunities.",
    category: "Jobs",
    location: "All India",
    skills: ["Freshers", "IT", "Software", "Graduate Jobs"],
    url: "https://www.ncs.gov.in/",
    tag: "Government of India",
  },
  {
    id: "aicte-career",
    name: "AICTE Career Portal",
    description:
      "Explore job opportunities, resume-building resources and interview preparation.",
    category: "Jobs",
    location: "All India",
    skills: ["Freshers", "Software", "Engineering", "Interview Preparation"],
    url: "https://student-career-portal.aicte-india.org/",
    tag: "AICTE",
  },
];

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("edubridge_saved_opportunities");
      if (stored) {
        setSaved(JSON.parse(stored));
      }
    } catch {
      setSaved([]);
    }
  }, []);

  const toggleSave = (id: string) => {
    setSaved((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      localStorage.setItem(
        "edubridge_saved_opportunities",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSaved = !showSaved || saved.includes(item.id);

      return matchesSearch && matchesCategory && matchesSaved;
    });
  }, [search, category, showSaved, saved]);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-400">
            <BriefcaseBusiness size={18} />
            CAREER OPPORTUNITIES
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Jobs & Internships
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Discover internship and job opportunities, explore trusted
            career portals, and save useful opportunities for later.
          </p>
        </section>

        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <GraduationCap className="mb-3 text-blue-400" size={25} />
            <p className="text-2xl font-bold">Internships</p>
            <p className="mt-1 text-sm text-slate-400">
              Find practical learning opportunities.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <BriefcaseBusiness className="mb-3 text-purple-400" size={25} />
            <p className="text-2xl font-bold">Jobs</p>
            <p className="mt-1 text-sm text-slate-400">
              Explore fresher and graduate job portals.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <Bookmark className="mb-3 text-emerald-400" size={25} />
            <p className="text-2xl font-bold">{saved.length} Saved</p>
            <p className="mt-1 text-sm text-slate-400">
              Keep useful career portals bookmarked.
            </p>
          </div>
        </section>

        <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5">
          <div className="relative mb-5">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by portal, opportunity type or skill..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", "Internships", "Jobs"].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setCategory(item);
                  setShowSaved(false);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === item && !showSaved
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {item}
              </button>
            ))}

            <button
              onClick={() => setShowSaved(!showSaved)}
              className={`ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                showSaved
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <Bookmark size={15} />
              Saved
            </button>
          </div>
        </section>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {showSaved ? "Saved Opportunities" : "Explore Career Portals"}
          </h2>
          <span className="text-sm text-slate-500">
            {filteredOpportunities.length} results
          </span>
        </div>

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredOpportunities.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-blue-500/60"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  {item.category === "Internships" ? (
                    <GraduationCap size={24} />
                  ) : (
                    <Building2 size={24} />
                  )}
                </div>

                <button
                  onClick={() => toggleSave(item.id)}
                  aria-label={
                    saved.includes(item.id)
                      ? "Remove bookmark"
                      : "Save opportunity"
                  }
                  className={`rounded-lg p-2 transition ${
                    saved.includes(item.id)
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-slate-500 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Bookmark
                    size={19}
                    fill={saved.includes(item.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <span className="mb-3 w-fit rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
                {item.category}
              </span>

              <h3 className="text-lg font-semibold">{item.name}</h3>

              <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">
                {item.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck size={15} className="text-emerald-400" />
                {item.tag}
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <MapPin size={15} />
                {item.location}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Explore Opportunities
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </section>

        {filteredOpportunities.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 py-14 text-center">
            <Search className="mx-auto mb-3 text-slate-500" size={30} />
            <h3 className="font-semibold">No results found</h3>
            <p className="mt-2 text-sm text-slate-400">
              Try another search or change your filters.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setShowSaved(false);
              }}
              className="mt-4 text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              Clear filters
            </button>
          </div>
        )}

        <section className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 shrink-0 text-amber-400" size={21} />
            <div>
              <h3 className="font-semibold text-amber-300">
                Apply safely
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                These are links to career portals, not individual job
                listings. Check eligibility, deadlines, stipend and
                application requirements on the destination website.
                Never pay an agent or recruiter to get a job or internship.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-600">
          EduBridge AI · Career Opportunities
        </p>
      </div>
    </main>
  );
}
