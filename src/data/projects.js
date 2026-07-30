export const projects = [
  {
    id: 1, 
    name: "LendIQ",
    tagline: "ML-Powered Credit Scoring Platform",
    description: "An intelligent, 3-tier credit decisioning platform built to expand financial inclusion. Features an MLOps pipeline running an XGBoost model, integrated with SHAP for explainable AI. The system assesses alternative data and provides loan officers with instant, transparent risk scores and approval recommendations.",
    tech: ["Next.js", "Node/Express", "MongoDB", "FastAPI", "XGBoost"],
    github: "https://github.com/DvectorPrime/lendiq",
    live: "https://lendiq-eosin.vercel.app/",
    image: "/projects/lendiq.png", 
    featured: true
  },
  {
    id: 1,
    name: "MamaCare AI",
    tagline: "AI-Powered Maternal Healthcare",
    description: "A comprehensive AI-driven maternal healthcare platform bridging the gap between expectant mothers and healthcare providers. Features dual dashboards for patients and providers, AI-powered lab report summarization (via Gemini), pregnancy risk assessments, real-time alerts, and multi-language voice accessibility to support users regardless of literacy level.",
    tech: ["Next.js", "FastAPI", "MongoDB", "Firebase Auth", "Gemini AI", "TailwindCSS"],
    github: "https://github.com/Orithon/MamaCare_AI",
    live: "https://mamacare-piky.onrender.com/", 
    image: "/projects/mamacare.png",
    featured: false
  },
  {
    id: 3,
    name: "FinPrime",
    tagline: "Personal Finance App",
    description: "A full-stack AI-powered personal finance platform. Users can track expenses, manage monthly budgets, and receive AI-driven insights to make smarter financial decisions. Features secure authentication, transaction categorization, and real-time spending alerts.",
    tech: ["Next.js", "PostgreSQL", "TailwindCSS", "Gemini AI Integration"],
    github: "https://github.com/DvectorPrime/finprime-backend-app",
    live: "https://finprime.vercel.app/",
    image: "/projects/finprime.png",
    featured: false
  },
  {
    id: 4,
    name: "VP Notes",
    tagline: "Notes Application",
    description: "A clean, responsive notes app for capturing and organizing thoughts. Supports creating, editing, and deleting notes with a minimal, distraction-free interface backed by Firebase.",
    tech: ["React", "Firebase", "TailwindCSS"],
    github: "https://github.com/DvectorPrime/notes-application",
    live: "https://notes-app-vn01.web.app/",
    image: "/projects/notes-app.png",
    featured: false
  },
  {
    id: 5,
    name: "Government Quiz App",
    tagline: "Civics & Government Quiz",
    description: "An interactive quiz application covering government and civics topics. Features timed questions, score tracking, and instant result feedback — making civic education engaging and accessible.",
    tech: ["React", "Firebase", "TailwindCSS"],
    github: "https://github.com/DvectorPrime/my-quiz-app",
    live: "https://my-quiz-app-vnp01.web.app/",
    image: "/projects/quiz-app.png",
    featured: false
  }
];
