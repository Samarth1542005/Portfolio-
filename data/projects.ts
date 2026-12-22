export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  photos: { src: string; label: string; alt: string }[];
  stack: string[];
  demo: string;
  repo: string;
  metric: string;
  caption: string;
  problem: string;
  architecture: string[];
  notes: [string, string][];
}
export const projects: Project[] = [
  {
    slug: "alphasignal",
    title: "AlphaSignal",
    category: "Research dashboard",
    summary:
      "A stock is falling, but every headline sounds positive. Which signal should you trust? I built a dashboard where you can pick a ticker and compare the chart, the forecast and the news side by side.",
    image: "/work/alpha.webp",
    photos: [
      {
        src: "/work/tour.webp",
        label: "Dashboard tour",
        alt: "AlphaSignal dashboard tour with price history and trading indicators",
      },
      {
        src: "/work/screen.webp",
        label: "Research workflow",
        alt: "AlphaSignal’s four steps from ticker search to checking forecasts",
      },
    ],
    imageAlt:
      "AlphaSignal landing page with the stock screener and model overview",
    stack: [
      "React",
      "FastAPI",
      "TensorFlow",
      "FinBERT",
      "PostgreSQL",
      "Supabase",
    ],
    demo: "https://alphasignal-tau.vercel.app/",
    repo: "https://github.com/Samarth1542005/alphasignal",
    metric: "1,600+",
    caption: "NSE & NYSE tickers",
    problem:
      "I wanted readers to be able to question a recommendation. Open the dashboard tour and follow a single ticker from its price history to the headlines behind the signal.",
    architecture: [
      "120 days of market data",
      "8 input features",
      "Two-layer LSTM",
      "7-day forecast",
    ],
    notes: [
      [
        "Price history",
        "The forecast uses a 120-day window of eight features based on open, high, low, close and volume data. The two-layer LSTM uses batch normalization, dropout and Huber loss. Models are cached for on-demand forecasts.",
      ],
      [
        "News sentiment",
        "FinBERT classifies live financial headlines as positive, negative or neutral. Each classification includes a confidence score, so a reader can see how strongly the model favors a label.",
      ],
      [
        "Decision support",
        "The weighted engine uses signals such as RSI, MACD and Bollinger Bands. The React interface brings the signal, forecast and news context together, with FastAPI serving the application.",
      ],
      [
        "Evaluation",
        "The coverage figure counts tickers. It does not measure prediction accuracy or investment returns. A useful next test would compare the model with a last-price baseline across different market conditions.",
      ],
    ],
  },
  {
    slug: "medicare",
    title: "MediCare",
    category: "Booking & records portal",
    summary:
      "A patient needs a prescription from last month. The doctor needs the latest readings. I built two views of the same visit so each person can find what they need without searching through messages.",
    image: "/work/med.webp",
    photos: [
      {
        src: "/work/features.webp",
        label: "Patient & doctor roles",
        alt: "MediCare’s appointment, records and clinical workspace features",
      },
      {
        src: "/work/signin.webp",
        label: "Portal sign-in",
        alt: "Sign-in screen on the MediCare portal",
      },
    ],
    imageAlt:
      "MediCare patient and doctor portal with a sample appointment calendar",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "MedGemma",
    ],
    demo: "https://patient-management-system-six-teal.vercel.app/",
    repo: "https://github.com/Samarth1542005/patient-management-system",
    metric: "02",
    caption: "Doctor & patient roles",
    problem:
      "A patient starts with an appointment. The doctor starts with a schedule. I mapped the handoff between them so a prescription written during a visit is easy to find afterward.",
    architecture: [
      "React portal",
      "Express REST API",
      "Prisma ORM",
      "PostgreSQL",
    ],
    notes: [
      [
        "Visit workflow",
        "The Node.js and Express API handles scheduling, PDF prescriptions and vitals tracking. React provides separate experiences for doctors and patients.",
      ],
      [
        "Access control",
        "Supabase Auth and JWTs support role-based permissions. NMC verification badges help identify verified doctors.",
      ],
      [
        "Report analysis",
        "I integrated MedGemma for symptom checking and analysis of uploaded PDF reports and X-rays. The interface separates these tools from the appointment and prescription workflow.",
      ],
      [
        "Deployment",
        "The application is deployed across Vercel, Render and Supabase. Clinical accuracy has not been established here. A next step would be to evaluate report summaries with clinician review.",
      ],
    ],
  },
];
export const skills = [
  { category: "AI & ML", items: ["TensorFlow", "FinBERT", "MedGemma"] },
  {
    category: "Web & APIs",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Tailwind CSS",
    ],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Supabase"],
  },
  {
    category: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Tools",
    items: [
      "Git",
      "Postman",
      "Cursor",
      "GitHub Copilot",
      "Claude",
      "Prompt engineering",
    ],
  },
  { category: "Core CS", items: ["DSA", "OOP", "DBMS", "Operating systems"] },
];
