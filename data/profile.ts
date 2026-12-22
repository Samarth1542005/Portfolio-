export const profile = {
  name: "Samarth Raut",
  fullName: "Samarth Jagdish Raut",
  specialization: "AI & Data Science",
  location: "Pune, India",
  summary:
    "Samarth Raut is a full-stack developer in Pune building custom web apps, booking portals, dashboards and AI features.",
  bio: "I’m Samarth, a developer based in Pune. I study AI and Data Science at PICT. My favorite part of a project is watching someone work, spotting the step they keep repeating, and figuring out how to make it disappear.",
  resume: "/resume.pdf",
  email: "rautsamarth282@gmail.com",
  github: "Samarth1542005",
  linkedIn: "https://www.linkedin.com/in/samarth-raut-028835281/",
  site: "",
};
export const socials = [
  { label: "GitHub", url: "https://github.com/" + profile.github },
  { label: "LinkedIn", url: profile.linkedIn },
];
export const highlights = [
  ["9.333", "CGPA at PICT"],
  ["400+", "LeetCode problems"],
  ["1572", "CodeChef peak"],
  ["6th", "IgnitionVerse · 400+ teams"],
];
export const internship = {
  company: "PHICSIT InfoTech",
  role: "Software Development Intern",
  dates: "Feb – May 2026",
  location: "Delhi, India",
  teams: [
    {
      name: "NexFellow",
      url: "https://nexfellow.com/",
      summary:
        "How do you get a new member from sign-up to their first community? I built a step-by-step setup that checks each answer and remembers it as people move between steps. I also fixed requests that were sending the feed and quizzes to the wrong place.",
      stack: ["Next.js", "Express.js", "MongoDB", "Redis", "Redux"],
    },
    {
      name: "Campus Ambassador Portal",
      summary:
        "Keeping a leaderboard up to date by hand gets harder with every new ambassador. I built the portal’s backend so activity logs feed directly into rankings, with separate permissions for each role.",
      stack: ["REST", "JWT", "Prisma", "SQL", "OOP"],
    },
  ],
};
export const education =
  "B.E. in Artificial Intelligence and Data Science · Pune Institute of Computer Technology · Class of 2027";
export const services = [
  {
    title: "A web app",
    caption: "Booking portals & team tools",
    example: "MediCare",
    href: "/projects/medicare",
    copy: "Give customers a place to book, and your team a place to manage the work. I can build the screens, accounts and database together.",
    question: "What should a customer or teammate be able to do?",
  },
  {
    title: "A dashboard",
    caption: "Reporting & AI features",
    example: "AlphaSignal",
    href: "/projects/alphasignal",
    copy: "Bring numbers and documents into one view. I can build filters, charts and AI summaries that let people check the source behind a result.",
    question: "Where does the data live and what do you want to learn from it?",
  },
  {
    title: "An existing product",
    caption: "New features & fixes",
    example: "NexFellow",
    href: "/#experience",
    copy: "If users get stuck signing up or a feature keeps breaking, I can trace the problem from the browser to the API and fix the flow.",
    question: "What’s working today, and where are users getting stuck?",
  },
];
export function enquiry(index: number) {
  const service = services[index];
  const subject = service
    ? "Project enquiry — " + service.caption
    : "Project enquiry";
  const body = [
    "Hi Samarth,",
    "",
    "Here’s a little about my project:",
    "",
    service?.question ?? "What would you like to build?",
    "",
    "Ideal timeline:",
    "Approximate budget (optional):",
    "",
    "Thanks,",
  ].join("\n");
  return (
    "mailto:" +
    profile.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body)
  );
}
