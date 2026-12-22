export const cvNewData = {
  name: "Konrad Plak",
  title: "Software Engineer | Robotics & Physical AI",
  summary: [
    "After five years in software engineering, I’m pursuing a transition into Physical AI. My research into agentic systems has drawn me towards a harder engineering problem — how intelligent systems perceive, act and recover when their decisions have physical consequences.",
    "At Enact Intelligence, I’ll work directly with the demonstrations that shape robotic behaviour. My long-term ambition is to develop the software, evaluation tools and data infrastructure that help robots perform reliably beyond controlled environments.",
  ],

  contact: {
    location: "Olten, Switzerland",
    nationality: "Polish",
    permit: "B",
    linkedin: "https://www.linkedin.com/in/kkplak/",
    portfolio: "https://konrads-digital-space.vercel.app",
  },

  experience_items: [
    {
      title: "Robot Operator",
      companyFull: "Enact Intelligence, Zürich",
      period: "01.2027",
      bullets: [
        "I’ll set up workstations, change end effectors and use motion capture to guide robots through assembly, sorting and cable handling tasks. These demonstrations will provide training data for robot learning.",
        "I’ll check recording quality, annotate trajectories and flag the exact moment a part slips or a cable snags so robotics engineers and AI researchers can review the run.",
        "I’m taking the Hugging Face Robotics Course to learn how LeRobot pairs camera images and joint positions with the actions a robot takes.",
      ],
    },
    {
      title: "Software Engineer / Technical Delivery",
      companyFull: "tms, McDonald’s Happy Meal Digital",
      period: "Mar 2023 – Oct 2026",
      bullets: [
        "Delivered nine web experiences with over 100 million combined views for campaigns including Nintendo, Disney and Marvel.",
        "Led technical delivery from requirements through release, coordinating QA, accessibility, creative and production teams.",
        "Refactored a video-driven game engine and added physical controller support via the Gamepad API, including remappable controls.",
        "Diagnosed browser and device issues, reviewed code and documented framework capabilities for QA and business analysts.",
      ],
    },
    {
      title: "Software Engineer",
      companyFull: "Independent contracts & projects",
      period: "2024 – 2026",
      bullets: [
        "Built Beform, a web app an insurance adviser uses in every client meeting. One intake populates multiple PDFs through linked fields and conditional rules. The adviser reviews and exports the documents in the browser.",
        "Delivered multilingual websites for Protegos, myhealth and FAMA, working directly with owners on requirements and support after launch.",
      ],
    },
    {
      title: "Frontend Developer",
      companyFull: "Marotino",
      period: "Jan 2022 – Mar 2023",
      bullets: [
        "Built reusable React components for Menusso. Led frontend work on FICO’s page templates through Speednet and resolved Drupal integration issues.",
      ],
    },
    {
      title: "Quality Assurance Engineer",
      companyFull: "Lionbridge Technologies",
      period: "Jun 2021 – Sep 2021",
      bullets: [
        "Reproduced release blockers in Dreams for PlayStation, reported defects to Sony and Media Molecule, and verified fixes through regression testing.",
      ],
    },
  ],

  skills: [
    { category: "Engineering", items: "React, TypeScript, JavaScript, HTML, CSS, REST APIs, Vite, Supabase, Git, CI/CD" },
    { category: "QA & support", items: "WCAG 2.2, axe DevTools, Playwright, Vitest, log analysis, incident investigation" },
    { category: "AI tools", items: "Codex, Claude Code, GitHub Copilot, task decomposition, code review and test generation" },
    { category: "Design & delivery", items: "Figma, Adobe Creative Cloud, Jira, Confluence, Jenkins, Vercel, Microsoft 365" },
  ],

  languages: [
    { language: "Polish", level: "native" },
    { language: "English", level: "C1" },
    { language: "German", level: "A2" },
    { language: "Russian", level: "A2" },
  ],

  education: [
    { degree: "German A2", institution: "ECAP, Olten", period: "2026" },
    { degree: "Web Development", institution: "University of Michigan", period: "2021 – 2022" },
    { degree: "Bachelor of Arts", institution: "HfMDK, Frankfurt am Main", period: "2018 – 2021" },
  ],
};

export default cvNewData;
