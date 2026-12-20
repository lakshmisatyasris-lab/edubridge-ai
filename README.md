# EduBridge AI – Personalized Learning and Career Guidance Platform

EduBridge AI is a personalized learning and career guidance platform designed to help students identify skill gaps, create structured learning roadmaps, track learning progress, and prepare for career opportunities.

The platform brings learning guidance, career preparation, and resume-building tools together in one place.

**Project Status:** 🚧 Under Development

## Features

### 1. Student Authentication
- User registration and login.
- Secure authentication using Supabase.
- Personalized student profiles.

### 2. Skill Gap Analysis
- Identify skill gaps based on existing skills and career goals.
- Provide personalized learning recommendations.
- Suggest useful learning resources.

### 3. Personalized Learning Roadmap
- Structured learning roadmaps.
- Organized learning topics.
- Topic completion tracking.
- Weekly learning progress.

### 4. Learning Progress Tracking
- Track completed learning topics.
- Save learning progress.
- Monitor progress through the dashboard.

### 5. Resume Builder
- Create and manage resumes.
- Add education, technical skills, projects, certifications, and achievements.
- Preview and export resumes.

### 6. ATS Resume Analyzer
- Resume completeness scoring.
- Resume section checklist.
- Job description keyword matching.
- Matched and missing keyword identification.
- Resume improvement suggestions.

## Technology Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Backend and Authentication:** Supabase
- **Icons:** Lucide React

## Project Structure

```text
edubridge-ai/
├── app/
│   ├── auth/
│   ├── dashboard/
│   │   ├── profile/
│   │   ├── resume-builder/
│   │   ├── roadmap/
│   │   └── skill-gap/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   └── supabase/
├── public/
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Git
- Supabase account

### 1. Clone the repository

```bash
git clone https://github.com/lakshmisatyasris-lab/edubridge-ai.git
```

### 2. Navigate to the project

```bash
cd edubridge-ai
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Add your Supabase project URL and publishable key using the environment variable names expected by the Supabase client configuration.

**Important:** Never upload environment files or secret credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Future Enhancements

- Enhanced AI-powered career recommendations.
- More personalized learning resources.
- Advanced resume analysis.
- Improved learning analytics.
- Additional career preparation features.

## Project Details

- **Project:** EduBridge AI
- **Category:** Full-Stack Web Development / EdTech
- **Developer:** Satya S
- **GitHub:** [EduBridge AI Repository](https://github.com/lakshmisatyasris-lab/edubridge-ai)

---

*EduBridge AI is an ongoing project focused on helping students make informed learning and career decisions through technology.*