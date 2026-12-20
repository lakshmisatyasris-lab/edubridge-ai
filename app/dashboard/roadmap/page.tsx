
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  GraduationCap,
  Loader2,
  Target,
  TrendingUp,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

// CAREER SKILLS

const careerSkills: Record<string, string[]> = {
  "software engineer": [
    "Java",
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Python",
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
  "web developer": [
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
  "cloud engineer": [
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
};

// ESTIMATED LEARNING HOURS

const learningHours: Record<string, number> = {
  java: 30,
  python: 25,
  "data structures and algorithms": 60,
  "object-oriented programming": 15,
  sql: 15,
  dbms: 15,
  "operating systems": 20,
  "computer networks": 20,
  "git and github": 8,
  "problem solving": 30,
  "mathematics and statistics": 35,
  "linear algebra": 25,
  "machine learning": 40,
  "deep learning": 45,
  "data analysis": 20,
  "natural language processing": 30,
  statistics: 25,
  probability: 20,
  pandas: 12,
  numpy: 12,
  "data visualization": 15,
  "power bi": 15,
  html: 8,
  css: 12,
  javascript: 30,
  typescript: 20,
  react: 25,
  "next.js": 20,
  "node.js": 25,
  "rest apis": 12,
  linux: 20,
  aws: 30,
  docker: 15,
  kubernetes: 25,
  "ci/cd": 15,
  "cloud security": 20,
};

// COURSE RESOURCES

const resources: Record<string, { title: string; url: string }> = {
  java: {
    title: "W3Schools Java Tutorial",
    url: "https://www.w3schools.com/java/",
  },
  python: {
    title: "W3Schools Python Tutorial",
    url: "https://www.w3schools.com/python/",
  },
  sql: {
    title: "W3Schools SQL Tutorial",
    url: "https://www.w3schools.com/sql/",
  },
  "data structures and algorithms": {
    title: "GeeksforGeeks DSA",
    url: "https://www.geeksforgeeks.org/data-structures/",
  },
  "object-oriented programming": {
    title: "Java OOP Tutorial",
    url: "https://www.w3schools.com/java/java_oop.asp",
  },
  "problem solving": {
    title: "HackerRank Problem Solving",
    url: "https://www.hackerrank.com/domains/algorithms",
  },
  "git and github": {
    title: "W3Schools Git Tutorial",
    url: "https://www.w3schools.com/git/",
  },
  dbms: {
    title: "GeeksforGeeks DBMS",
    url: "https://www.geeksforgeeks.org/dbms/",
  },
  "operating systems": {
    title: "GeeksforGeeks Operating Systems",
    url: "https://www.geeksforgeeks.org/operating-systems/",
  },
  "computer networks": {
    title: "GeeksforGeeks Computer Networks",
    url: "https://www.geeksforgeeks.org/computer-network-tutorials/",
  },
  javascript: {
    title: "W3Schools JavaScript Tutorial",
    url: "https://www.w3schools.com/js/",
  },
  html: {
    title: "W3Schools HTML Tutorial",
    url: "https://www.w3schools.com/html/",
  },
  css: {
    title: "W3Schools CSS Tutorial",
    url: "https://www.w3schools.com/css/",
  },
};

// TOPIC-WISE LEARNING PLAN

const topicCatalog: Record<
  string,
  { title: string; hours: number }[]
> = {
  java: [
    { title: "Java Setup, Syntax and First Program", hours: 2 },
    { title: "Variables, Data Types and Type Casting", hours: 3 },
    { title: "Operators and Conditional Statements", hours: 3 },
    { title: "Loops and Pattern Practice", hours: 4 },
    { title: "Arrays and Strings", hours: 5 },
    { title: "Methods and Basic Problem Solving", hours: 4 },
    { title: "Classes, Objects and Constructors", hours: 4 },
    { title: "Exception Handling and Collections Basics", hours: 3 },
    { title: "Java Practice Programs", hours: 2 },
  ],

  "data structures and algorithms": [
    { title: "Time and Space Complexity", hours: 4 },
    { title: "Arrays and Strings", hours: 8 },
    { title: "Searching and Sorting", hours: 8 },
    { title: "Recursion and Backtracking Basics", hours: 8 },
    { title: "Linked Lists", hours: 6 },
    { title: "Stacks and Queues", hours: 6 },
    { title: "Hashing", hours: 5 },
    { title: "Trees and Binary Search Trees", hours: 7 },
    { title: "Heaps and Graph Fundamentals", hours: 4 },
    { title: "Mixed DSA Practice", hours: 4 },
  ],

  "object-oriented programming": [
    { title: "Classes, Objects and Encapsulation", hours: 3 },
    { title: "Constructors and Method Overloading", hours: 2 },
    { title: "Inheritance and Method Overriding", hours: 3 },
    { title: "Polymorphism and Abstraction", hours: 3 },
    { title: "Interfaces and Access Modifiers", hours: 2 },
    { title: "OOP Practice in Java", hours: 2 },
  ],

  python: [
    { title: "Variables and Data Types", hours: 2 },
    { title: "Operators and Expressions", hours: 2 },
    { title: "Input and Output", hours: 1 },
    { title: "Conditional Statements", hours: 2 },
    { title: "Loops and Iteration", hours: 3 },
    { title: "Strings", hours: 2 },
    { title: "Lists and Tuples", hours: 3 },
    { title: "Dictionaries and Sets", hours: 2 },
    { title: "Functions", hours: 3 },
    { title: "File Handling and Exceptions", hours: 2 },
    { title: "Practice Problems and Mini Project", hours: 3 },
  ],

  sql: [
    { title: "Introduction to SQL and SELECT", hours: 2 },
    { title: "Filtering and Sorting Data", hours: 2 },
    { title: "Aggregate Functions", hours: 2 },
    { title: "GROUP BY and HAVING", hours: 2 },
    { title: "Joins", hours: 3 },
    { title: "Subqueries", hours: 2 },
    { title: "Practice Queries", hours: 2 },
  ],

  "git and github": [
    { title: "Git Basics and Installation", hours: 1 },
    { title: "Repositories and Commits", hours: 2 },
    { title: "Branches and Merging", hours: 2 },
    { title: "GitHub and Remote Repositories", hours: 1 },
    { title: "Pull Requests and Collaboration", hours: 2 },
  ],

  "operating systems": [
    { title: "Introduction to Operating Systems", hours: 3 },
    { title: "Processes and Threads", hours: 4 },
    { title: "CPU Scheduling", hours: 4 },
    { title: "Memory Management", hours: 4 },
    { title: "Deadlocks and Synchronization", hours: 5 },
  ],

  "computer networks": [
    { title: "Network Fundamentals", hours: 3 },
    { title: "OSI and TCP/IP Models", hours: 4 },
    { title: "IP Addressing", hours: 4 },
    { title: "TCP and UDP", hours: 4 },
    { title: "HTTP, DNS and Networking Practice", hours: 5 },
  ],

  dbms: [
    { title: "Database Fundamentals", hours: 3 },
    { title: "ER Models and Relational Models", hours: 3 },
    { title: "Keys and Constraints", hours: 2 },
    { title: "Normalization", hours: 3 },
    { title: "Transactions and Indexing", hours: 4 },
  ],

  "problem solving": [
    { title: "Basic Programming Problems", hours: 5 },
    { title: "Arrays and Strings Practice", hours: 8 },
    { title: "Searching and Sorting Practice", hours: 7 },
    { title: "Timed Coding Challenges", hours: 10 },
  ],
};

// NORMALIZE SKILL NAMES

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
    ml: "machine learning",
    dl: "deep learning",
    js: "javascript",
    ts: "typescript",
  };

  const cleaned = value.trim().toLowerCase();

  return aliases[cleaned] || cleaned;
}

// IDENTIFY CAREER ROLE

function getRoleKey(role: string) {
  const cleaned = role.trim().toLowerCase();

  if (
    cleaned.includes("software engineer") ||
    cleaned.includes("sde")
  ) {
    return "software engineer";
  }

  if (
    cleaned.includes("ai") ||
    cleaned.includes("machine learning")
  ) {
    return "ai/ml engineer";
  }

  if (cleaned.includes("data scientist")) {
    return "data scientist";
  }

  if (cleaned.includes("web developer")) {
    return "web developer";
  }

  if (cleaned.includes("cloud engineer")) {
    return "cloud engineer";
  }

  return cleaned;
}

// MAIN ROADMAP PAGE

export default function RoadmapPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [studyHours, setStudyHours] = useState(0);
  const [targetDate, setTargetDate] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  const [savingSkill, setSavingSkill] = useState("");

  const [topicCompleted, setTopicCompleted] = useState<
    Record<string, boolean>
  >({});

  const [savingTopic, setSavingTopic] = useState("");

  // LOAD USER PROFILE AND SAVED PROGRESS

  useEffect(() => {
    async function loadRoadmap() {
      try {
        const supabase = createClient();

        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData.user) {
          window.location.href = "/auth/login";
          return;
        }

        const metadata = authData.user.user_metadata || {};

        setRole(metadata.target_role || "");

        const profileSkills = metadata.skills;

        if (Array.isArray(profileSkills)) {
          setSkills(profileSkills.map(String));
        } else if (typeof profileSkills === "string") {
          setSkills(
            profileSkills
              .split(",")
              .map((item: string) => item.trim())
          );
        }

        setStudyHours(
          Number(metadata.available_study_hours) || 0
        );

        setTargetDate(metadata.target_completion_date || "");

        // Load saved skill progress

        const { data, error: progressError } = await supabase
          .from("skill_learning_progress")
          .select("skill, is_completed")
          .eq("user_id", authData.user.id);

        if (progressError) {
          console.error(progressError);
          setError("Could not load your saved learning progress.");
        } else {
          setCompleted(
            (data || [])
              .filter((item) => item.is_completed)
              .map((item) => normalize(item.skill))
          );
        }

        // Load saved topic completion progress

        const { data: topicData, error: topicError } = await supabase
          .from("roadmap_topic_progress")
          .select("skill, topic_title, is_completed")
          .eq("user_id", authData.user.id);

        if (topicError) {
          console.error("Topic progress loading error:", topicError);
          setError("Could not load your saved topic progress.");
        } else {
          const savedTopics: Record<string, boolean> = {};

          (topicData || []).forEach((item) => {
            const key = `${normalize(item.skill)}::${item.topic_title}`;
            savedTopics[key] = item.is_completed;
          });

          setTopicCompleted(savedTopics);
        }
      } catch (loadError) {
        console.error("Roadmap loading failed:", loadError);

        setError(
          "Something went wrong while loading your roadmap. Please refresh the page."
        );
      } finally {
        setLoading(false);
      }
    }

    loadRoadmap();
  }, []);

  // CALCULATE REQUIRED SKILLS

  const requiredSkills = careerSkills[getRoleKey(role)] || [];

  const missingSkills = requiredSkills.filter(
    (required) =>
      !skills.some(
        (existing) =>
          normalize(existing) === normalize(required)
      )
  );

  const completedSkills = missingSkills.filter((skill) =>
    completed.includes(normalize(skill))
  );

  const remainingSkills = missingSkills.filter(
    (skill) => !completed.includes(normalize(skill))
  );

  // CALCULATE LEARNING HOURS

  const totalHours = missingSkills.reduce(
    (sum, skill) =>
      sum + (learningHours[normalize(skill)] || 15),
    0
  );

  const remainingHours = remainingSkills.reduce(
    (sum, skill) =>
      sum + (learningHours[normalize(skill)] || 15),
    0
  );

  const estimatedDays =
    studyHours > 0
      ? Math.ceil(remainingHours / studyHours)
      : 0;

  const estimatedWeeks =
    estimatedDays > 0
      ? Math.ceil(estimatedDays / 7)
      : 0;

  const progress =
    missingSkills.length > 0
      ? Math.round(
          (completedSkills.length / missingSkills.length) * 100
        )
      : 100;

  // GENERATE FIRST-WEEK TOPIC-WISE STUDY SCHEDULE

  const weeklyPlan = useMemo(() => {
    const plan: {
      day: number;
      skill: string;
      skillKey: string;
      topicTitle: string;
      hours: number;
    }[] = [];

    if (studyHours <= 0) {
      return plan;
    }

    const tasks = remainingSkills.flatMap((skill) => {
      const key = normalize(skill);
      const topics = topicCatalog[key];

      if (topics) {
        return topics.map((topic) => ({
          skill,
          skillKey: key,
          title: topic.title,
          hours: topic.hours,
        }));
      }

      const estimated = learningHours[key] || 15;
      const firstPart = Math.ceil(estimated / 3);
      const secondPart = Math.floor(estimated / 3);
      const thirdPart = estimated - firstPart - secondPart;

      return [
        {
          skill,
          skillKey: key,
          title: `Introduction to ${skill}`,
          hours: firstPart,
        },
        {
          skill,
          skillKey: key,
          title: `${skill} Fundamentals and Practice`,
          hours: secondPart,
        },
        {
          skill,
          skillKey: key,
          title: `${skill} Revision and Projects`,
          hours: thirdPart,
        },
      ];
    });

    let taskIndex = 0;
    let remainingTaskHours = tasks[0]?.hours || 0;

    for (
      let day = 1;
      day <= 7 && taskIndex < tasks.length;
      day++
    ) {
      let available = studyHours;

      while (available > 0 && taskIndex < tasks.length) {
        const task = tasks[taskIndex];

        const allocated = Math.min(
          available,
          remainingTaskHours
        );

        plan.push({
          day,
          skill: task.skill,
          skillKey: task.skillKey,
          topicTitle: task.title,
          hours: allocated,
        });

        available -= allocated;
        remainingTaskHours -= allocated;

        if (remainingTaskHours <= 0) {
          taskIndex++;
          remainingTaskHours =
            tasks[taskIndex]?.hours || 0;
        }
      }
    }

    return plan;
  }, [remainingSkills, studyHours]);

  // CALCULATE FIRST-WEEK TOPIC COMPLETION

  const uniqueWeeklyTopics = Array.from(
    new Map(
      weeklyPlan.map((task) => [
        `${task.skillKey}::${task.topicTitle}`,
        task,
      ])
    ).values()
  );

  const completedWeeklyTopics = uniqueWeeklyTopics.filter(
    (task) =>
      topicCompleted[
        `${task.skillKey}::${task.topicTitle}`
      ] === true
  ).length;

  const weeklyTopicProgress =
    uniqueWeeklyTopics.length > 0
      ? Math.round(
          (completedWeeklyTopics / uniqueWeeklyTopics.length) * 100
        )
      : 0;

  // SAVE SKILL COMPLETION TO SUPABASE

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
        setError(
          "Please log in again to save your progress."
        );
        return;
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
          {
            onConflict: "user_id,skill",
          }
        );

      if (saveError) {
        setError(
          "Could not save your progress: " +
            saveError.message
        );
        return;
      }

      setCompleted((previous) =>
        wasCompleted
          ? previous.filter((item) => item !== key)
          : [...previous, key]
      );
    } catch (saveError) {
      console.error("Progress save failed:", saveError);
      setError("Something went wrong while saving progress.");
    } finally {
      setSavingSkill("");
    }
  }

  // SAVE INDIVIDUAL TOPIC COMPLETION TO SUPABASE

  async function toggleTopicComplete(
    skillKey: string,
    topicTitle: string
  ) {
    const supabase = createClient();

    const topicId = `${skillKey}::${topicTitle}`;
    const wasCompleted = topicCompleted[topicId] === true;

    setSavingTopic(topicId);
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        setError(
          "Please log in again to save topic progress."
        );
        return;
      }

      const { error: saveError } = await supabase
        .from("roadmap_topic_progress")
        .upsert(
          {
            user_id: authData.user.id,
            skill: skillKey,
            topic_title: topicTitle,
            is_completed: !wasCompleted,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: "user_id,skill,topic_title",
          }
        );

      if (saveError) {
        console.error(saveError);
        setError(
          "Could not save topic progress: " + saveError.message
        );
        return;
      }

      setTopicCompleted((previous) => ({
        ...previous,
        [topicId]: !wasCompleted,
      }));
    } catch (saveError) {
      console.error(saveError);
      setError(
        "Something went wrong while saving topic progress."
      );
    } finally {
      setSavingTopic("");
    }
  }

  // CONDITIONAL RENDERING

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2
          className="animate-spin text-blue-600"
          size={35}
        />
      </div>
    );
  }

  if (!requiredSkills.length) {
    return (
      <main className="min-h-screen bg-slate-50 p-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 mb-8"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl text-center">
          <Target
            size={40}
            className="mx-auto text-blue-600 mb-4"
          />

          <h1 className="text-2xl font-bold">
            Complete Your Career Profile
          </h1>

          <p className="text-slate-600 mt-3">
            Select a supported target career in your profile
            to generate your roadmap.
          </p>

          <Link
            href="/dashboard/profile"
            className="inline-block mt-6 bg-blue-600 text-white rounded-xl px-6 py-3"
          >
            Update Profile
          </Link>
        </div>
      </main>
    );
  }

  // MAIN DASHBOARD UI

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

        {/* PAGE HEADER */}

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-violet-100 text-violet-700 p-3 rounded-xl">
              <GraduationCap size={26} />
            </div>

            <span className="text-sm font-semibold text-violet-700">
              YOUR PERSONALIZED CAREER PLAN
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Learning Roadmap
          </h1>

          <p className="text-slate-600 mt-2">
            A learning plan based on your goal: {role}
          </p>
        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* STUDY HOURS WARNING */}

        {studyHours <= 0 && (
          <div className="bg-orange-50 border border-orange-200 text-orange-800 p-4 rounded-xl mb-6">
            Your daily study hours have not been saved.
            Please update your{" "}
            <Link
              className="font-bold underline"
              href="/dashboard/profile"
            >
              profile
            </Link>.
          </div>
        )}

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          <div className="bg-white rounded-2xl border p-5">
            <Clock className="text-blue-600 mb-3" />
            <p className="text-sm text-slate-500">
              Daily study time
            </p>
            <h2 className="text-3xl font-bold">
              {studyHours} hrs
            </h2>
          </div>

          <div className="bg-white rounded-2xl border p-5">
            <BookOpen className="text-purple-600 mb-3" />
            <p className="text-sm text-slate-500">
              Estimated learning time
            </p>
            <h2 className="text-3xl font-bold">
              {totalHours} hrs
            </h2>
          </div>

          <div className="bg-white rounded-2xl border p-5">
            <CalendarDays className="text-orange-600 mb-3" />
            <p className="text-sm text-slate-500">
              Estimated days remaining
            </p>
            <h2 className="text-3xl font-bold">
              {estimatedDays}
            </h2>
          </div>

          <div className="bg-white rounded-2xl border p-5">
            <TrendingUp className="text-green-600 mb-3" />
            <p className="text-sm text-slate-500">
              Roadmap progress
            </p>
            <h2 className="text-3xl font-bold">
              {progress}%
            </h2>
          </div>

        </div>

        {/* LEARNING PROGRESS */}

        <section className="bg-white rounded-2xl border p-6 md:p-8 mb-8">

          <div className="flex justify-between gap-4 items-center mb-3">
            <h2 className="text-xl font-bold">
              Your learning progress
            </h2>

            <span className="text-sm font-semibold text-blue-700">
              {completedSkills.length}/{missingSkills.length} completed
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-sm text-slate-500 mt-3">
            {remainingHours} estimated learning hours remaining.
          </p>

        </section>

        {/* CAREER-BASED SKILLS */}

        <section className="bg-white rounded-2xl border p-6 md:p-8 mb-8">

          <div className="flex items-center gap-3 mb-5">
            <Target className="text-blue-600" />
            <h2 className="text-xl font-bold">
              Career-based Skills
            </h2>
          </div>

          <p className="text-sm text-slate-500 mb-6">
            Complete these skills in sequence. Estimated hours
            are approximate learning targets.
          </p>

          <div className="space-y-4">

            {missingSkills.map((skill, index) => {
              const key = normalize(skill);
              const hours = learningHours[key] || 15;
              const isDone = completed.includes(key);
              const resource = resources[key];

              return (
                <div
                  key={skill}
                  className="border rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >

                  <div className="flex gap-3">
                    <div className="mt-1">
                      {isDone ? (
                        <CheckCircle2 className="text-green-600" />
                      ) : (
                        <Circle className="text-slate-400" />
                      )}
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        LEARNING PRIORITY {index + 1}
                      </p>

                      <h3 className="font-bold text-slate-900">
                        {skill}
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        Estimated time: {hours} hours
                      </p>

                      {resource && (
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-blue-600 font-semibold mt-2"
                        >
                          {resource.title}
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => toggleComplete(skill)}
                    disabled={savingSkill === key}
                    className={`rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50 ${
                      isDone
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {savingSkill === key
                      ? "Saving..."
                      : isDone
                        ? "Mark incomplete"
                        : "Mark completed"}
                  </button>

                </div>
              );
            })}

          </div>

          {missingSkills.length === 0 && (
            <p className="text-green-700">
              All benchmark skills are already listed in your profile!
            </p>
          )}

        </section>

        {/* WEEKLY STUDY SCHEDULE */}

        <section className="bg-white rounded-2xl border p-6 md:p-8 mb-8">

          <div className="flex items-center gap-3 mb-3">
            <CalendarDays className="text-purple-600" />
            <h2 className="text-xl font-bold">
              Your Study Schedule
            </h2>
          </div>

          <p className="text-sm text-slate-500 mb-5">
            This is a suggested first-week plan using your
            available daily study hours.
          </p>

          {/* FIRST-WEEK TOPIC PROGRESS */}

          <div className="bg-purple-50 rounded-xl p-5 mb-5">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-purple-900">
                First-week topic progress
              </h3>

              <span className="font-bold text-purple-700">
                {completedWeeklyTopics}/{uniqueWeeklyTopics.length}
              </span>
            </div>

            <div className="h-3 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${weeklyTopicProgress}%` }}
              />
            </div>

            <p className="text-sm text-purple-800 mt-2">
              {weeklyTopicProgress}% of your first-week topics completed.
            </p>
          </div>

          {studyHours > 0 ? (
            <div className="space-y-3">

              {Array.from({ length: 7 }, (_, index) => {
                const day = index + 1;

                const tasks = weeklyPlan.filter(
                  (item) => item.day === day
                );

                const hours = tasks.reduce(
                  (sum, item) => sum + item.hours,
                  0
                );

                return (
                  <div
                    key={day}
                    className="bg-slate-50 rounded-xl p-4"
                  >

                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold">
                        Day {day}
                      </h3>

                      <span className="text-sm text-blue-700 font-semibold">
                        {hours} / {studyHours} hours
                      </span>
                    </div>

                    {tasks.length ? (
                      tasks.map((task, index) => {
                        const topicId = `${task.skillKey}::${task.topicTitle}`;
                        const isDone = topicCompleted[topicId] === true;

                        return (
                          <div
                            key={`${topicId}-${day}-${index}`}
                            className="flex items-start gap-3 mt-3 border-b border-slate-200 pb-3 last:border-0"
                          >
                            <input
                              type="checkbox"
                              checked={isDone}
                              disabled={savingTopic === topicId}
                              onChange={() =>
                                toggleTopicComplete(
                                  task.skillKey,
                                  task.topicTitle
                                )
                              }
                              className="mt-1 h-4 w-4 accent-green-600 cursor-pointer"
                            />

                            <div className="flex-1">
                              <p
                                className={`text-sm font-medium ${
                                  isDone
                                    ? "text-green-700 line-through"
                                    : "text-slate-700"
                                }`}
                              >
                                {task.skill}: {task.topicTitle}
                              </p>

                              <p className="text-xs text-slate-500 mt-1">
                                {task.hours} hour(s)
                              </p>

                              {savingTopic === topicId && (
                                <p className="text-xs text-blue-600 mt-1">
                                  Saving...
                                </p>
                              )}

                              {isDone && (
                                <p className="text-xs text-green-600 mt-1">
                                  Completed
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-sm text-slate-500">
                        No remaining tasks scheduled for this day.
                      </p>
                    )}

                  </div>
                );
              })}

            </div>
          ) : (
            <p className="text-orange-700">
              Add your available study hours in your profile
              to generate a schedule.
            </p>
          )}

          {/* ESTIMATED COMPLETION */}

          <div className="mt-6 rounded-xl bg-purple-50 p-5">

            <p className="font-semibold text-purple-900">
              Estimated completion time
            </p>

            <p className="text-sm text-purple-800 mt-2">
              At {studyHours} study hours per day, your remaining
              learning plan may take approximately {estimatedDays}
              {" "}study days ({estimatedWeeks} calendar weeks,
              assuming daily study).
            </p>

            {targetDate && (
              <p className="text-sm text-purple-800 mt-2">
                Your target completion date:{" "}
                {new Date(
                  targetDate + "T00:00:00"
                ).toLocaleDateString("en-IN")}
              </p>
            )}

          </div>

        </section>

      </div>
    </main>
  );
}
