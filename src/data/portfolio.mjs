export const projects = [
  {
    "dataProject": "ai-business-saathi",
    "title": "Your AI Business Saathi",
    "description": "Agentic market research prototype with LangGraph planning and review, evidence retrieval, and FastAPI progress streaming. Model outputs require configured providers.",
    "tags": [
      "LangGraph",
      "FastAPI",
      "Python",
      "Next.js"
    ],
    "icon": "🤖",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/Market-Research-Agent-"
  },
  {
    "dataProject": "is-sarthi",
    "title": "IS Sarthi | Standards Retrieval",
    "description": "Semantic retrieval and citation expansion for candidate Indian Standards. Official BIS verification is necessary.",
    "tags": [
      "Python",
      "FastAPI",
      "RAG",
      "PostgreSQL"
    ],
    "icon": "📚",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/is-sarthi"
  },
  {
    "dataProject": "verifilm",
    "title": "VerifiLM | Model Evaluation",
    "description": "DistilBERT and LoRA evaluation on labelled natural-language inference examples, with error analysis. No production accuracy claim.",
    "tags": [
      "PyTorch",
      "Transformers",
      "LoRA",
      "Evaluation"
    ],
    "icon": "🧪",
    "status": "Private prototype"
  },
  {
    "dataProject": "gtm-engine",
    "title": "GTM Engine",
    "description": "Dry-run CRM import, deduplication, opt-out handling and human review; delivery remains disabled.",
    "tags": [
      "Python",
      "FastAPI",
      "Docker",
      "pytest"
    ],
    "icon": "⚙️",
    "status": "Private prototype · dry run"
  },
  {
    "dataProject": "ventureos",
    "title": "VentureOS | Startup Intelligence",
    "description": "Founder workspace with 50 programme records, source-linked eligibility warnings and application tracking. Invitation-only PostgreSQL reviewer verified 2 Jan 2027; current calls unverified.",
    "tags": [
      "FastAPI",
      "LSA",
      "PostgreSQL"
    ],
    "icon": "🚀",
    "status": "Private prototype"
  },
  {
    "dataProject": "meetflow",
    "title": "MeetFlow | Meeting Intelligence",
    "description": "Meeting workspace prototype with structured notes, planning, and AI summaries when providers are configured.",
    "tags": [
      "TypeScript",
      "Next.js",
      "Supabase"
    ],
    "icon": "🎙️",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/MeetFlow-AI-Powered-Interactive-Meeting-Intelligence-Platform"
  },
  {
    "dataProject": "skills-bridge",
    "title": "SkillsBridge",
    "description": "Mentor discovery, scheduling and session workflows. SkillsBridge secured 2nd position at DevFusion, IIT Bombay.",
    "tags": [
      "Next.js",
      "Firebase",
      "Jitsi"
    ],
    "icon": "🎓",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/Skills-Bridge-"
  },
  {
    "dataProject": "epispy-epidemic",
    "title": "Epispy — Epidemic Prediction Prototype",
    "description": "Hackathon research exploring ML-based epidemic prediction, analysis and visualization; not validated for public-health decisions.",
    "tags": [
      "ML",
      "Python",
      "Data Science",
      "Hackathon"
    ],
    "icon": "🦠",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/EPISPY-FUNCTIONAL-MODELS"
  },
  {
    "dataProject": "fake-news",
    "title": "Fake News Detector",
    "description": "ML/NLP text-classification project exploring misinformation detection, preprocessing and evaluation.",
    "tags": [
      "ML",
      "NLP",
      "Python"
    ],
    "icon": "🔍",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/MINI-PROJECT-FAKE-NEWS-DETECTOR-"
  },
  {
    "dataProject": "sambhav",
    "title": "Sambhav 3.0 — Techfest Website",
    "description": "Coordinated a 10-member team building event catalog, event pages and leaderboard in React/Vite.",
    "tags": [
      "Web Dev",
      "Leadership",
      "React"
    ],
    "icon": "🎪",
    "status": "Public source",
    "github": "https://github.com/JSR2406/SAMBHAV3.0"
  },
  {
    "dataProject": "telemedicine",
    "title": "Telemedicine Healthcare App",
    "description": "Hackathon prototype exploring consultations and records. Not a verified live medical service.",
    "tags": [
      "Full Stack",
      "Healthcare",
      "SIH"
    ],
    "icon": "🏥",
    "status": "Public source · prototype",
    "github": "https://github.com/JSR2406/Telemedicine-health-care-system-SIH-"
  },
  {
    "dataProject": "tracker",
    "title": "Student Performance Tracker",
    "description": "Academic analytics project using Power BI dashboards and visual KPIs.",
    "tags": [
      "Power BI",
      "Analytics",
      "Dashboard"
    ],
    "icon": "📊",
    "status": "Coursework"
  }
];

// The recipient is the portfolio’s existing public contact address. No message is sent by this helper.
export function contactDraft(name, email, message) {
  const subject = 'Portfolio contact';
  const body = ['Name: ' + name, 'Email: ' + email, '', 'Message:', message].join('\r\n');
  return 'mailto:janmejay24.official@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

export const galleryUrl = 'https://jsr-s-achievement-gallery.vercel.app/';
