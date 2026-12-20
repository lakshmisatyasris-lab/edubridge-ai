
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

import {
  LayoutDashboard,
  UserRound,
  Target,
  Map,
  FileText,
  MessageSquare,
  BriefcaseBusiness,
  TrendingUp,
  LogOut,
  Bell,
  Search,
  ArrowRight,
  GraduationCap,
  Sparkles,
  Menu,
  X,
  Lock,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import LearningOverview from "./LearningOverview";

// SIDEBAR NAVIGATION
const navigation = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "My Profile",
    icon: UserRound,
    href: "/dashboard/profile",
  },
  {
    label: "Skill Gap Analysis",
    icon: Target,
    href: "/dashboard/skill-gap",
  },
  {
    label: "Learning Roadmap",
    icon: Map,
    href: "/dashboard/roadmap",
  },
  {
  label: "AI Resume Builder",
  icon: FileText,
  href: "/dashboard/resume-builder",
},
 {
  label: "Mock Interview",
  icon: MessageSquare,
  href: "/dashboard/mock-interview",
},
 {
  label: "Jobs & Internships",
  icon: BriefcaseBusiness,
  href: "/dashboard/jobs",
},
];

// CAREER TOOLKIT
const features = [
  {
    title: "Skill Gap Analysis",
    description:
      "Discover the skills you need for your dream career.",
    icon: Target,
    color: "bg-violet-100 text-violet-700",
    href: "/dashboard/skill-gap",
    available: true,
  },
  {
    title: "Personalized Roadmap",
    description:
      "Follow a learning path designed around your goals.",
    icon: Map,
    color: "bg-blue-100 text-blue-700",
    href: "/dashboard/roadmap",
    available: true,
  },
 {
  title: "AI Resume Builder",
  description:
    "Create a professional, ATS-friendly resume.",
  icon: FileText,
  color: "bg-emerald-100 text-emerald-700",
  href: "/dashboard/resume-builder",
  available: true,
},
  {
    title: "AI Mock Interview",
    description:
      "Practice interviews and improve your confidence.",
    icon: MessageSquare,
    color: "bg-orange-100 text-orange-700",
    href: null,
    available: false,
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const pathname = usePathname();

  const [userName, setUserName] = useState("Student");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // LOAD AUTHENTICATED USER
  useEffect(() => {
    async function loadUser() {
      const supabase = createClient();

      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/auth/login");
        return;
      }

      setEmail(data.user.email ?? "");

      const fullName =
        data.user.user_metadata?.full_name ||
        data.user.user_metadata?.fullName;

      if (typeof fullName === "string" && fullName.trim()) {
        setUserName(fullName);
      } else {
        setUserName(
          data.user.email?.split("@")[0] ?? "Student"
        );
      }

      setLoading(false);
    }

    loadUser();
  }, [router]);

  // LOGOUT
  async function handleLogout() {
    setLoggingOut(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      setLoggingOut(false);
      return;
    }

    router.replace("/auth/login");
    router.refresh();
  }

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <Sparkles className="mx-auto h-8 w-8 animate-pulse text-violet-600" />

          <p className="mt-3 text-sm text-slate-500">
            Preparing your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            mobileMenu
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >

          {/* BRAND */}
          <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">

            <Link
              href="/dashboard"
              className="flex items-center gap-3"
              onClick={() => setMobileMenu(false)}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-lg font-bold text-white">
                E
              </div>

              <span className="text-xl font-bold tracking-tight">
                EDUBRIDGE{" "}
                <span className="text-violet-600">
                  AI
                </span>
              </span>
            </Link>

            <button
              onClick={() => setMobileMenu(false)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* NAVIGATION */}
          <div className="px-5 py-7">

            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>

            <nav className="space-y-2">

              {navigation.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.href !== null &&
                  (item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === item.href ||
                      pathname.startsWith(item.href + "/"));

                const className = `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                  isActive
                    ? "bg-violet-50 text-violet-700"
                    : item.href
                      ? "text-slate-600 hover:bg-slate-50 hover:text-violet-700"
                      : "cursor-not-allowed text-slate-400"
                }`;

                return (
                  <div key={item.label}>

                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenu(false)}
                        className={className}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <Icon size={19} />
                        <span>{item.label}</span>
                      </Link>
                    ) : (
                      <div
                        className={className}
                        title="This feature is coming soon"
                        aria-disabled="true"
                      >
                        <Icon size={19} />

                        <span className="flex-1">
                          {item.label}
                        </span>

                        <Lock size={13} />
                      </div>
                    )}

                  </div>
                );
              })}

            </nav>
          </div>

          {/* SIDEBAR BOTTOM */}
          <div className="mt-auto border-t border-slate-100 p-5">

            <div className="mb-4 rounded-xl bg-violet-50 p-4">

              <Sparkles
                className="mb-2 text-violet-600"
                size={20}
              />

              <p className="text-sm font-semibold">
                Your future starts here
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Build skills. Track progress. Become career ready.
              </p>
            </div>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              <LogOut size={19} />

              {loggingOut
                ? "Logging out..."
                : "Logout"}
            </button>

          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main
          id="overview"
          className="min-w-0 flex-1"
        >

          {/* TOP NAVIGATION */}
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">

            <div className="flex items-center gap-3">

              <button
                onClick={() => setMobileMenu(true)}
                className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>

              <div className="relative hidden sm:block">

                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />

                <input
                  type="search"
                  placeholder="Search your workspace..."
                  className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-400"
                />

              </div>
            </div>

            <div className="flex items-center gap-4">

              <button
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Notifications"
                title="Notifications coming soon"
              >
                <Bell size={20} />
              </button>

              <div className="flex items-center gap-3">

                <div className="hidden text-right sm:block">

                  <p className="text-sm font-semibold">
                    {userName}
                  </p>

                  <p className="max-w-40 truncate text-xs text-slate-500">
                    {email}
                  </p>

                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
                  {userName.charAt(0).toUpperCase()}
                </div>

              </div>
            </div>
          </header>

          {/* DASHBOARD BODY */}
          <div className="mx-auto max-w-7xl space-y-8 p-5 md:p-8">

            {/* WELCOME SECTION */}
            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

              <div>

                <p className="text-sm font-medium text-violet-600">
                  STUDENT WORKSPACE
                </p>

                <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                  Welcome back, {userName}! 👋
                </h1>

                <p className="mt-2 text-slate-500">
                  Let's make progress towards your dream career today.
                </p>

              </div>

              <Link
                href="/dashboard/profile"
                className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
              >
                Complete Your Profile
                <ArrowRight size={17} />
              </Link>

            </section>

            {/* CAREER JOURNEY */}
            <section className="overflow-hidden rounded-2xl bg-slate-950 p-7 text-white md:p-9">

              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

                <div>

                  <div className="flex items-center gap-2 text-violet-300">

                    <Sparkles size={18} />

                    <span className="text-sm font-medium">
                      YOUR CAREER JOURNEY
                    </span>

                  </div>

                  <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                    Your potential has no limits.
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    Understand your skills, discover opportunities and build
                    the future you want with EduBridge AI.
                  </p>

                </div>

                <Link
                  href="/dashboard/skill-gap"
                  className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10"
                >

                  <GraduationCap
                    size={30}
                    className="text-violet-300"
                  />

                  <span className="mt-2 text-xs text-slate-300">
                    Let's begin
                  </span>

                </Link>

              </div>
            </section>

            {/* LEARNING ANALYTICS */}
            <LearningOverview />

            {/* CAREER TOOLKIT */}
            <section>

              <div className="mb-5">

                <h2 className="text-xl font-bold">
                  Your Career Toolkit
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Everything you need to become career ready.
                </p>

              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                    >

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}
                      >
                        <Icon size={23} />
                      </div>

                      <h3 className="mt-5 font-bold">
                        {feature.title}
                      </h3>

                      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                        {feature.description}
                      </p>

                      <div className="mt-auto pt-4">

                        {feature.available && feature.href ? (
                          <Link
                            href={feature.href}
                            className="flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
                          >
                            Explore feature
                            <ArrowRight size={16} />
                          </Link>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-400">
                            Coming soon
                            <Lock size={14} />
                          </span>
                        )}

                      </div>
                    </div>
                  );
                })}

              </div>
            </section>

            {/* BOTTOM SECTIONS */}
            <section className="grid gap-5 lg:grid-cols-2">

              {/* LEARNING PROGRESS */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                    <TrendingUp size={22} />
                  </div>

                  <div>

                    <h3 className="font-bold">
                      Learning Progress
                    </h3>

                    <p className="text-sm text-slate-500">
                      Continue your personalized learning journey.
                    </p>

                  </div>
                </div>

                <div className="mt-7 rounded-xl bg-slate-50 p-5 text-center">

                  <p className="text-sm text-slate-500">
                    Ready to continue learning?
                  </p>

                  <Link
                    href="/dashboard/roadmap"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
                  >
                    Open Learning Roadmap
                    <ArrowRight size={16} />
                  </Link>

                </div>
              </div>

              {/* CAREER OPPORTUNITIES */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <div>

                    <h3 className="font-bold">
                      Career Opportunities
                    </h3>

                    <p className="text-sm text-slate-500">
                      Discover internships and jobs.
                    </p>

                  </div>
                </div>

                <div className="mt-7 rounded-xl bg-slate-50 p-5 text-center">

                  <p className="text-sm text-slate-500">
                    Your next opportunity awaits.
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    Job discovery is coming soon.
                  </p>

                </div>
              </div>

            </section>

            {/* FOOTER */}
            <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
              © 2026 EduBridge AI. Empowering your career journey.
            </footer>

          </div>
        </main>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenu && (
        <button
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
          aria-label="Close navigation overlay"
        />
      )}

    </div>
  );
}
