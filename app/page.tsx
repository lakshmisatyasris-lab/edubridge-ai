
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  FileText,
  GraduationCap,
  Map,
  Mic,
  Sparkles,
  Target,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Career Advisor",
    description:
      "Get personalized career guidance based on your interests, skills, goals, and strengths.",
  },
  {
    icon: Target,
    title: "Skill Gap Analyzer",
    description:
      "Discover the exact skills you need to develop for your dream role.",
  },
  {
    icon: Map,
    title: "Personalized Roadmap",
    description:
      "Follow an AI-generated learning roadmap designed around your career goal.",
  },
  {
    icon: FileText,
    title: "AI Resume Builder",
    description:
      "Create professional, ATS-friendly resumes tailored to the roles you want.",
  },
  {
    icon: Mic,
    title: "AI Mock Interview",
    description:
      "Practice realistic interviews and receive instant AI-powered feedback.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Jobs & Internships",
    description:
      "Discover relevant opportunities aligned with your skills and career path.",
  },
];

const skills = [
  { name: "Java", value: 82 },
  { name: "DSA", value: 68 },
  { name: "SQL", value: 74 },
  { name: "React", value: 88 },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 font-bold text-white">
              E
            </div>

            <div className="text-lg font-bold tracking-tight">
              EDUBRIDGE
              <span className="text-indigo-600"> AI</span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              How It Works
            </a>

            <a
              href="#journey"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Career Journey
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Link
  href="/auth/login"
  className="hidden text-sm font-semibold text-slate-700 transition hover:text-indigo-600 sm:block"
>
  Login
</Link>

            <Link
  href="/auth/signup"
  className="flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
>
  Get Started
  <ArrowRight size={16} />
</Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="absolute left-1/2 top-20 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-10 lg:px-8">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              <Sparkles size={15} />
              AI-powered career platform
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Your career journey.
              <span className="mt-2 block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Powered by AI.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Discover the right career, build the skills you need, create an
              ATS-ready resume, practice interviews, and find opportunities —
              all in one intelligent platform.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button className="group flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 font-semibold text-white shadow-lg shadow-slate-200 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-xl">
                Start Your Journey
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <button className="rounded-full border border-slate-200 px-7 py-3.5 font-semibold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md">
                Explore Platform
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-indigo-600" />
                Personalized
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-indigo-600" />
                AI-powered
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-indigo-600" />
                Student-first
              </span>
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-indigo-200/40 to-violet-200/40 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/70">
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                </div>

                <span className="text-xs font-semibold text-slate-400">
                  EDUBRIDGE AI
                </span>
              </div>

              <div className="rounded-2xl bg-slate-950 p-6 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Career Readiness
                    </p>

                    <p className="mt-2 text-5xl font-bold">
                      78<span className="text-xl text-slate-500">/100</span>
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/10 p-3">
                    <TrendingIcon />
                  </div>
                </div>

                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[78%] rounded-full bg-indigo-400" />
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-semibold">Skill Progress</p>
                  <span className="text-xs text-slate-400">This month</span>
                </div>

                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex justify-between text-xs">
                        <span className="font-medium text-slate-600">
                          {skill.name}
                        </span>

                        <span className="font-semibold">
                          {skill.value}%
                        </span>
                      </div>

                      <div className="h-1.5 rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
                <div className="flex gap-3">
                  <div className="rounded-xl bg-white p-2.5 text-indigo-600 shadow-sm">
                    <Sparkles size={18} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      AI Recommendation
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      Focus on DSA and Spring Boot next to improve your
                      Software Engineer readiness.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* VALUE STRIP */}
<section className="border-y border-slate-100 bg-white">
  <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-100 px-6 py-8 sm:grid-cols-4 lg:px-8">
    
    <div className="px-4 text-center sm:px-6">
      <p className="text-2xl font-bold tracking-tight sm:text-3xl">
        18+
      </p>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Career Tools
      </p>
    </div>

    <div className="px-4 text-center sm:px-6">
      <p className="text-2xl font-bold tracking-tight sm:text-3xl">
        AI
      </p>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Personalized Guidance
      </p>
    </div>

    <div className="mt-6 border-l-0 px-4 text-center sm:mt-0 sm:px-6">
      <p className="text-2xl font-bold tracking-tight sm:text-3xl">
        1
      </p>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Complete Platform
      </p>
    </div>

    <div className="mt-6 px-4 text-center sm:mt-0 sm:px-6">
      <p className="text-2xl font-bold tracking-tight sm:text-3xl">
        ∞
      </p>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Career Possibilities
      </p>
    </div>

  </div>
</section>
      {/* FEATURES */}
      {/* FEATURES */}
<section id="features" className="relative overflow-hidden bg-slate-50 py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="max-w-3xl">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm">
        <Sparkles size={15} />
        Everything in one place
      </div>

      <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        Stop guessing what to do next.
        <span className="block text-indigo-600">
          Let AI build your career path.
        </span>
      </h2>

      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        Edubridge understands your goals, analyzes your skills and creates
        a personalized path from where you are today to where you want to be.
      </p>
    </div>

    <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/50 lg:grid-cols-2">

      <div className="flex flex-col justify-center p-8 sm:p-12">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <Brain size={23} />
        </div>

        <p className="mt-7 text-sm font-bold uppercase tracking-wider text-indigo-600">
          AI Career Advisor
        </p>

        <h3 className="mt-3 text-3xl font-bold tracking-tight">
          Know exactly which career path fits you.
        </h3>

        <p className="mt-4 leading-7 text-slate-600">
          Tell Edubridge about your interests, education, skills and goals.
          Our AI analyzes your profile and recommends career paths that match
          your strengths.
        </p>

        <div className="mt-7 space-y-3">
          {[
            "Personalized career recommendations",
            "Strength & interest analysis",
            "Role-specific skill requirements",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-sm font-medium text-slate-700"
            >
              <CheckCircle2 size={17} className="shrink-0 text-indigo-600" />
              {item}
            </div>
          ))}
        </div>

        <button className="mt-8 flex w-fit items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600">
          Explore Career Advisor
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="bg-slate-950 p-6 sm:p-10">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">

          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-xs text-slate-400">
                YOUR AI ANALYSIS
              </p>

              <p className="mt-1 font-semibold text-white">
                Career Match
              </p>
            </div>

            <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
              AI Generated
            </span>
          </div>

          <div className="mt-6 rounded-2xl bg-white p-5">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs text-slate-400">
                  Best career match
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-950">
                  Software Engineer
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-indigo-100 text-lg font-bold text-indigo-600">
                92%
              </div>

            </div>

            <div className="mt-6">

              <div className="mb-2 flex justify-between text-xs font-medium">
                <span className="text-slate-500">
                  Career compatibility
                </span>

                <span className="text-slate-900">
                  Excellent
                </span>
              </div>

              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-full w-[92%] rounded-full bg-indigo-600" />
              </div>

            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">

            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-slate-400">
                Skills matched
              </p>

              <p className="mt-2 text-xl font-bold text-white">
                18/24
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-slate-400">
                Readiness
              </p>

              <p className="mt-2 text-xl font-bold text-white">
                78%
              </p>
            </div>

          </div>

          <div className="mt-4 rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-4">

            <div className="flex gap-3">

              <Sparkles size={18} className="mt-0.5 text-indigo-300" />

              <div>
                <p className="text-sm font-semibold text-white">
                  AI Insight
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Strengthen DSA and backend development to increase your
                  readiness for software engineering roles.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>

    <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {[
        {
          icon: Target,
          title: "Skill Gap Analysis",
          text: "See exactly what skills you are missing for your target role.",
        },
        {
          icon: Map,
          title: "Personalized Roadmap",
          text: "Get a step-by-step learning plan based on your current level.",
        },
        {
          icon: FileText,
          title: "AI Resume Builder",
          text: "Create an ATS-friendly resume tailored to your target role.",
        },
        {
          icon: Mic,
          title: "AI Mock Interview",
          text: "Practice interviews and receive personalized feedback.",
        },
        {
          icon: BriefcaseBusiness,
          title: "Jobs & Internships",
          text: "Find opportunities that match your skills and career goals.",
        },
        {
          icon: GraduationCap,
          title: "Career Readiness",
          text: "Track your overall progress with one simple readiness score.",
        },
      ].map((feature) => {

        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-indigo-600 group-hover:text-white">
              <Icon size={20} />
            </div>

            <h3 className="mt-5 text-lg font-bold">
              {feature.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              {feature.text}
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-600">
              Learn more
              <ArrowRight size={14} />
            </div>

          </div>
        );

      })}

    </div>

  </div>
</section>

      {/* HOW IT WORKS */}
      {/* HOW IT WORKS */}
<section
  id="how-it-works"
  className="relative overflow-hidden bg-white py-24"
>
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Heading */}
    <div className="mx-auto max-w-3xl text-center">

      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">
        <Sparkles size={15} />
        How Edubridge works
      </div>

      <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        From confused to
        <span className="text-indigo-600"> career-ready.</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        A simple AI-powered journey designed to help students understand
        where they are, where they want to go, and exactly what to do next.
      </p>

    </div>

    {/* Steps */}
    <div className="relative mt-20">

      {/* Connecting line */}
      <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-slate-200 lg:block" />

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Step 1 */}
        <div className="relative text-center">

          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-slate-200 bg-white text-indigo-600 shadow-lg shadow-slate-100">
            <GraduationCap size={28} />
          </div>

          <p className="mt-6 text-xs font-bold tracking-widest text-indigo-600">
            STEP 01
          </p>

          <h3 className="mt-3 text-xl font-bold">
            Build Your Profile
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Add your education, skills, interests, experience and career
            goals.
          </p>

        </div>

        {/* Step 2 */}
        <div className="relative text-center">

          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-slate-200 bg-white text-indigo-600 shadow-lg shadow-slate-100">
            <Brain size={28} />
          </div>

          <p className="mt-6 text-xs font-bold tracking-widest text-indigo-600">
            STEP 02
          </p>

          <h3 className="mt-3 text-xl font-bold">
            AI Understands You
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Edubridge analyzes your profile to identify strengths,
            interests and suitable career paths.
          </p>

        </div>

        {/* Step 3 */}
        <div className="relative text-center">

          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-slate-200 bg-white text-indigo-600 shadow-lg shadow-slate-100">
            <Target size={28} />
          </div>

          <p className="mt-6 text-xs font-bold tracking-widest text-indigo-600">
            STEP 03
          </p>

          <h3 className="mt-3 text-xl font-bold">
            Discover Your Gaps
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            See which technical and soft skills you need to strengthen for
            your target career.
          </p>

        </div>

        {/* Step 4 */}
        <div className="relative text-center">

          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-slate-200 bg-white text-indigo-600 shadow-lg shadow-slate-100">
            <BriefcaseBusiness size={28} />
          </div>

          <p className="mt-6 text-xs font-bold tracking-widest text-indigo-600">
            STEP 04
          </p>

          <h3 className="mt-3 text-xl font-bold">
            Become Career Ready
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Follow your roadmap, improve your resume, practice interviews
            and discover opportunities.
          </p>

        </div>

      </div>
    </div>

    {/* AI Engine */}
    <div className="mt-20 overflow-hidden rounded-[2rem] bg-slate-950 p-8 sm:p-10">

      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">

        <div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
            <Sparkles size={23} />
          </div>

          <h3 className="mt-6 text-3xl font-bold tracking-tight text-white">
            Your AI career engine.
          </h3>

          <p className="mt-4 leading-7 text-slate-400">
            Edubridge connects your profile, skills and goals to generate
            personalized career intelligence.
          </p>

        </div>

        <div className="grid gap-3 sm:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-semibold text-slate-500">
              INPUT
            </p>

            <p className="mt-3 font-semibold text-white">
              Your Profile
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Skills · Goals · Education
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-5">
            <p className="text-xs font-semibold text-indigo-300">
              AI ENGINE
            </p>

            <p className="mt-3 font-semibold text-white">
              Analyze
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Match · Analyze · Recommend
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-semibold text-slate-500">
              OUTPUT
            </p>

            <p className="mt-3 font-semibold text-white">
              Career Plan
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Roadmap · Resume · Jobs
            </p>
          </div>

        </div>

      </div>
    </div>

  </div>
</section>
      {/* CAREER JOURNEY */}
<section id="journey" className="relative overflow-hidden bg-slate-950 py-28 text-white">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">

      {/* LEFT CONTENT */}
      <div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-indigo-300">
          <Sparkles size={15} />
          Your AI-powered journey
        </div>

        <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          From confused student
          <span className="block text-indigo-400">
            to career-ready professional.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
          Edubridge continuously understands where you are, where you want
          to go, and what you need to do next.
        </p>

        <button className="mt-8 flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-500 hover:text-white">
          Start Your Journey
          <ArrowRight size={16} />
        </button>

      </div>

      {/* RIGHT JOURNEY CARD */}
      <div className="relative">

        {/* Glow */}
        <div className="absolute -inset-10 -z-10 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl sm:p-8">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Career Progress
              </p>

              <h3 className="mt-1 text-lg font-bold">
                Software Engineer
              </h3>
            </div>

            <div className="text-right">
              <p className="text-2xl font-bold text-indigo-400">
                78%
              </p>

              <p className="text-xs text-slate-500">
                readiness
              </p>
            </div>

          </div>

          {/* Progress */}
          <div className="mt-6">

            <div className="mb-2 flex justify-between text-xs">
              <span className="text-slate-400">
                Overall career progress
              </span>

              <span className="font-semibold text-white">
                78 / 100
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[78%] rounded-full bg-indigo-500" />
            </div>

          </div>

          {/* Journey Steps */}
          <div className="mt-8 space-y-3">

            {/* Completed */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <CheckCircle2 size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold">
                  Career Assessment
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Profile analyzed by AI
                </p>
              </div>

              <span className="text-xs font-semibold text-indigo-400">
                Complete
              </span>

            </div>

            {/* Completed */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <CheckCircle2 size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold">
                  Skill Gap Analysis
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  18 of 24 required skills matched
                </p>
              </div>

              <span className="text-xs font-semibold text-indigo-400">
                Complete
              </span>

            </div>

            {/* Current */}
            <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-4">

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white">
                  <Map size={20} />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold">
                    Personalized Roadmap
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Week 6 of your AI-generated plan
                  </p>
                </div>

                <span className="text-xs font-semibold text-indigo-300">
                  Active
                </span>

              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[64%] rounded-full bg-indigo-400" />
              </div>

            </div>

            {/* Upcoming */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-slate-500">
                <FileText size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-300">
                  Resume Optimization
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  ATS optimization for target roles
                </p>
              </div>

              <span className="text-xs text-slate-600">
                Next
              </span>

            </div>

            {/* Upcoming */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-slate-500">
                <Mic size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-300">
                  AI Mock Interview
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Practice before your real interview
                </p>
              </div>

              <span className="text-xs text-slate-600">
                Upcoming
              </span>

            </div>

            {/* Final */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-slate-500">
                <BriefcaseBusiness size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-300">
                  Job Ready
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Discover matched opportunities
                </p>
              </div>

              <span className="text-xs text-slate-600">
                Goal
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>
      {/* CTA */}
<section className="relative overflow-hidden bg-white px-6 py-24">
  <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-slate-950 px-8 py-20 text-center shadow-2xl sm:px-16">

    {/* Background glow */}
    <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />

    <div className="relative">

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
        <GraduationCap size={28} />
      </div>

      <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-indigo-400">
        Start today
      </p>

      <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Your future deserves
        <span className="block text-indigo-400">
          more than guesswork.
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
        Discover your strengths, build the right skills and become
        confident about your career with Edubridge AI.
      </p>

      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

        <button className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-indigo-500 hover:text-white">
          Start Your Journey
          <ArrowRight size={18} />
        </button>

        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
          Explore Features
        </button>

      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
        <span>✓ AI-powered guidance</span>
        <span>✓ Personalized roadmap</span>
        <span>✓ Built for students</span>
      </div>

    </div>
  </div>
</section>
      {/* FOOTER */}
<footer className="border-t border-slate-200 bg-white">

  <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

      {/* Brand */}
      <div>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Sparkles size={17} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Edubridge<span className="text-indigo-600">AI</span>
          </span>
        </div>

        <p className="mt-5 max-w-sm text-sm leading-6 text-slate-500">
          An AI-powered career platform helping students discover their
          strengths, build the right skills and become job-ready.
        </p>

        <div className="mt-6 flex gap-3">

          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
            in
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
            X
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
            GH
          </button>

        </div>

      </div>

      {/* Product */}
      <div>

        <h3 className="text-sm font-bold text-slate-950">
          Product
        </h3>

        <div className="mt-5 space-y-3 text-sm text-slate-500">

          <a href="#features" className="block transition hover:text-indigo-600">
            Features
          </a>

          <a href="#how-it-works" className="block transition hover:text-indigo-600">
            How It Works
          </a>

          <a href="#journey" className="block transition hover:text-indigo-600">
            Career Journey
          </a>

        </div>

      </div>

      {/* Platform */}
      <div>

        <h3 className="text-sm font-bold text-slate-950">
          Platform
        </h3>

        <div className="mt-5 space-y-3 text-sm text-slate-500">

          <span className="block">
            AI Career Advisor
          </span>

          <span className="block">
            Skill Gap Analysis
          </span>

          <span className="block">
            Resume Builder
          </span>

          <span className="block">
            AI Mock Interview
          </span>

        </div>

      </div>

      {/* Company */}
      <div>

        <h3 className="text-sm font-bold text-slate-950">
          Company
        </h3>

        <div className="mt-5 space-y-3 text-sm text-slate-500">

          <span className="block">
            About Edubridge
          </span>

          <span className="block">
            Contact
          </span>

          <span className="block">
            Privacy
          </span>

          <span className="block">
            Terms
          </span>

        </div>

      </div>

    </div>

    {/* Bottom */}
    <div className="mt-14 flex flex-col gap-4 border-t border-slate-100 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">

      <p>
        © 2026 Edubridge AI. All rights reserved.
      </p>

      <p>
        Built with AI • Built for the future
      </p>

    </div>

  </div>

</footer>npm run dev
  
    </main>
  );
}

function TrendingIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}