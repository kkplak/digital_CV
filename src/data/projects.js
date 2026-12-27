// The first portfolio category sets the default folder. Filters match every category.
export const projects = [
  {
    id: 26,
    name: "Enact Intelligence",
    listIcon: { background: "#1a232d", inset: "12%" },
    listStack: ["Motion Capture", "Teleoperation", "Trajectory Annotation"],
    projectType: "Robotic Manipulation",
    portfolioCategories: ["robotics"],
    date: "01.2027",
    role: "Robot Operator",
    description:
      "Recording demonstrations of robotic manipulation, checking trajectory quality and investigating failed grasps with the robotics team in Zürich.",
    iconImage: "/project-assets/enact/mark.svg",
    windowTheme: {
      image: "/project-assets/enact/wordmark.svg",
      accent: "#6940ba",
      accentDark: "#cdb0ff",
      credit: "Wordmark and icon by Enact Intelligence.",
      sourceUrl: "https://enact-intelligence.com/",
    },
    focusAreas: ["Robot Manipulation", "Motion Capture", "Teleoperation", "Trajectory Annotation", "Data Quality"],
    images: [{
      url: "/project-assets/enact/robot-workbench.jpg",
      caption: "AI-generated concept of a robot aligning a part with a fixture. Enact’s hardware may differ.",
    }],
    links: [
      { label: "Enact Intelligence", url: "https://enact-intelligence.com/" },
      { label: "Hugging Face Robotics Course", url: "https://huggingface.co/learn/robotics-course/en/unit0/1" },
      { label: "LeRobot", url: "https://huggingface.co/docs/lerobot/il_robots" },
      {
        label: "Robot Operator role",
        url: "https://jobs.ashbyhq.com/enactintelligence/0f86661e-8fe4-423b-8824-74386e0c39b8",
      },
    ],
  },
  {
    id: 29,
    name: "Mo-chan Desk Robot",
    listStack: ["ESP32-C3", "Motor Control", "OLED"],
    projectType: "Desktop Robotics",
    portfolioCategories: ["robotics"],
    date: "2027",
    status: "In progress",
    role: "Personal Build · Planning",
    description:
      "Planning a personal build of Huy Vector’s Mo-chan to explore motor control and test how consistently the robot moves.",
    iconImage: "/project-assets/mo-chan/mark.svg",
    windowTheme: {
      accent: "#17657d",
      accentDark: "#93e6fa",
      credit: "Control diagram based on Huy Vector’s Mo-chan design.",
      sourceUrl: "https://www.huyvector.org/robots-kinetic/diy-cute-desk-robot-mo-chan",
    },
    focusAreas: ["Embedded Systems", "Motor Control", "Repeatability Testing"],
    techStack: ["ESP32-C3", "Mini L298N", "DC Gear Motors", "OLED Display"],
    images: [{
      url: "/project-assets/mo-chan/control.svg",
      caption: "The ESP32-C3 controls the OLED face and sends movement commands through the motor driver.",
      isWide: true,
    }],
    links: [
      { label: "Huy Vector’s build guide", url: "https://www.huyvector.org/robots-kinetic/diy-cute-desk-robot-mo-chan" },
      { label: "Original build video", url: "https://www.youtube.com/watch?v=3hjvpyjxPsk" },
    ],
  },
  {
    id: 28,
    name: "Martina Motor Club",
    listStack: ["React", "TypeScript", "Node.js", "Vercel Blob"],
    projectType: "Car Detailing Website",
    portfolioCategories: ["software", "design"],
    date: "2027",
    status: "In progress",
    role: "UI/UX Designer & Full-Stack Engineer",
    description:
      "A website for a car detailing studio with an interactive care planner and a quote request form.",
    iconImage: "/project-assets/martina-motor-club/mark.svg",
    windowTheme: {
      accent: "#1a523c",
      accentDark: "#cbe4c8",
      position: "center 48%",
    },
    focusAreas: ["Visual Design", "Interaction Design", "Service Selection", "Enquiry Handling"],
    techStack: ["React", "TypeScript", "Vite", "CSS", "Node.js", "Vercel Functions", "Vercel Blob"],
    images: [{
      url: "/project-assets/martina-motor-club/home.jpg",
      caption: "The Martina Motor Club homepage. The preview uses AI-generated imagery.",
      isWide: true,
    }],
    links: [{ label: "Visit Martina Motor Club", url: "https://martina-motor-club.vercel.app/" }],
  },
  {
    id: 27,
    name: "Travel Notes",
    listStack: ["React", "TypeScript", "Supabase", "Playwright"],
    portfolioRank: 0,
    projectType: "Shared Travel Journal",
    category: "personal",
    portfolioCategories: ["software", "design", "ai"],
    date: "2026",
    role: "Product Design & Engineering",
    description:
      "W drodze is a private travel journal for two people, with a shared itinerary, tickets, photos and expense tracking.",
    iconImage: "/project-assets/travel-notes/icon.png",
    windowTheme: {
      accent: "#8a4904",
      accentDark: "#ffc568",
      position: "center 35%",
    },
    focusAreas: ["Mobile UX", "Shared Editing", "Expense Splitting", "Automated Testing"],
    techStack: ["React", "TypeScript", "Vite", "Supabase", "Vitest", "Playwright"],
    images: [{
      url: "/project-assets/travel-notes/home.jpg",
      caption: "W drodze on desktop, showing a fictional trip to the Italian Alps.",
      credit: "Landscape photograph by Marek Piwnicki on Unsplash.",
      sourceLabel: "Mountain ridges at sunset",
      sourceUrl: "https://unsplash.com/photos/layered-mountain-ranges-at-sunset-with-hazy-sky-McJ01jj2GRQ",
    }],
  },
  {
    id: 23,
    name: "Pokémon 30",
    listIcon: { background: "#ffe58a", inset: "3%" },
    listStack: ["TypeScript", "React", "Zustand", "Lottie"],
    highlight: true,
    windowTheme: {
      image: "/pokemon30/level-select-sheet.png",
      position: "center 12%",
      accent: "#bd243a",
      accentDark: "#ff9bad",
      credit: "Nintendo / The Pokémon Company / McDonald's · archived by DogToon64",
      sourceUrl: "https://www.spriters-resource.com/browser_games/pokemonhappymealdigitalexperience/asset/635479/",
    },
    portfolioRank: 1,
    iconImage: "/project-assets/logos/pokemon.svg",
    description:
      "Led software engineering and technical delivery for the Pokémon 30 collaboration with McDonald's Happy Meal.",
    projectType: "Digital Experience",
    portfolioCategories: ["software"],
    date: "2026",
    role: "Software Engineer / Lead Technical Delivery",
    details:
      "Led software engineering and technical delivery for the Pokémon 30 collaboration with McDonald's Happy Meal. The campaign connects the physical Happy Meal to a QR-code digital game, where players search a virtual classroom and playground for 15 Pokémon toys.\n\nBuilt with the React and TypeScript stack also used for the Super Mario Galaxy Happy Meal experience. The U.S. campaign launched on 10 November 2026.",
    focusAreas: [
      "Engineering Leadership",
      "Technical Delivery",
      "Interactive Web Games",
      "React & TypeScript",
      "Accessibility",
      "State Management",
      "Animation & Web Audio",
    ],
    techStack: [
      "TypeScript",
      "React 18",
      "Vite 6",
      "HTML",
      "CSS",
      "WCAG 2.2",
      "Tone.js",
      "pnpm",
      "zustand",
      "framer-motion",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    images: [
      {
        url: "/pokemon30/title-screen-sheet.png",
        isWide: true,
        crop: { x: 1, y: 1, width: 1800, height: 1200, sourceWidth: 1836 },
        caption: "Pokémon Happy Meal Digital Experience — title-screen artwork.",
        credit: "Artwork: Nintendo, The Pokémon Company and McDonald's. Archived by DogToon64.",
        sourceLabel: "The Spriters Resource — Title Screen",
        sourceUrl: "https://www.spriters-resource.com/browser_games/pokemonhappymealdigitalexperience/asset/635485/",
      },
      {
        url: "/pokemon30/level-select-sheet.png",
        crop: { x: 2, y: 3604, width: 312, height: 134, sourceWidth: 3604 },
        caption: "Classroom scene-selection artwork featuring Bulbasaur.",
        credit: "Artwork: Nintendo, The Pokémon Company and McDonald's. Archived by DogToon64.",
        sourceLabel: "The Spriters Resource — Level Select",
        sourceUrl: "https://www.spriters-resource.com/browser_games/pokemonhappymealdigitalexperience/asset/635479/",
      },
      {
        url: "/pokemon30/level-select-sheet.png",
        crop: { x: 316, y: 3604, width: 312, height: 134, sourceWidth: 3604 },
        caption: "Playground scene-selection artwork featuring Squirtle.",
        credit: "Artwork: Nintendo, The Pokémon Company and McDonald's. Archived by DogToon64.",
        sourceLabel: "The Spriters Resource — Level Select",
        sourceUrl: "https://www.spriters-resource.com/browser_games/pokemonhappymealdigitalexperience/asset/635479/",
      },
      {
        url: "/pokemon30/level-select-sheet.png",
        crop: { x: 630, y: 3604, width: 312, height: 134, sourceWidth: 3604 },
        caption: "Art-room scene-selection artwork featuring Charmander.",
        credit: "Artwork: Nintendo, The Pokémon Company and McDonald's. Archived by DogToon64.",
        sourceLabel: "The Spriters Resource — Level Select",
        sourceUrl: "https://www.spriters-resource.com/browser_games/pokemonhappymealdigitalexperience/asset/635479/",
      },
      {
        url: "/pokemon30/happy-meal-campaign.jpg",
        isVertical: true,
        caption:
          "Official Pokémon Happy Meal campaign artwork from McDonald's.",
        credit: "Campaign artwork supplied by McDonald's.",
        sourceLabel: "McDonald's campaign announcement",
        sourceUrl: "https://corporate.mcdonalds.com/corpmcd/our-stories/article/USmenuspotter.html",
      },
    ],
    links: [
      {
        label: "McDonald's campaign announcement",
        url: "https://corporate.mcdonalds.com/corpmcd/our-stories/article/USmenuspotter.html",
      },
      {
        label: "Game listing on IGDB",
        url: "https://www.igdb.com/games/pokemon-happy-meal-digital-experience",
      },
      {
        label: "Public game artwork collection",
        url: "https://www.spriters-resource.com/browser_games/pokemonhappymealdigitalexperience/",
        attributionOnly: true,
      },
      {
        label: "Launch coverage — Good Morning America",
        url: "https://www.goodmorningamerica.com/food/story/mcdonalds-brings-back-pokemon-happy-meals-138022291",
      },
      {
        label: "Pokémon 30th anniversary",
        url: "https://30.pokemon.com/en-us",
      },
    ],
  },
  {
    id: 22,
    name: "Beform",
    listIcon: { background: "#657850" },
    listStack: ["React", "TypeScript", "PDF.js", "IndexedDB"],
    portfolioRank: 4,
    icon: "📄",
    iconImage: "/beform-logo.svg",
    description:
      "A local PDF workspace that turns one client intake into a set of completed insurance documents and supports reusable templates for other workflows.",
    projectType: "Document Workflow Application",
    category: "personal",
    portfolioCategories: ["software", "design", "ai"],
    date: "2026",
    role: "System Design & Engineering",
    details:
      "I built Beform for a friend in insurance who uses it during client meetings. What began as a PDF editor with linked fields grew into a dedicated meeting screen that fills multiple insurance forms from one intake. The general PDF editor supports reusable templates, shared variables and conditional rules. Document processing takes place in the browser.",
    focusAreas: [
      "System Design",
      "Product Discovery",
      "End-to-End Product Development",
      "Multi-document Workflows",
      "UX & Interaction Design",
      "Reusable PDF Templates",
      "Linked Fields & Conditional Logic",
      "Browser-local Document Processing",
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PDF.js", "pdf-lib", "IndexedDB", "Vercel"],
    images: [
      {
        url: "/beform-meeting-preview.png",
        caption: "Meeting workflow prototype showing a completed cancellation letter with fictional client data.",
      },
      {
        url: "/folio-workspace.png",
        caption: "Original editor prototype. A client name and address are each linked to four places in the sample template.",
      },
      {
        url: "/folio-rules.png",
        caption: "Original rule editor prototype. A salutation updates related greetings, translated values and checkboxes.",
      },
    ],
    links: [
      {
        label: "Open Beform",
        url: "https://pdfwebapp.vercel.app/",
      },
      {
        label: "Open the PDF editor",
        url: "https://pdfwebapp.vercel.app/#editor",
      },
    ],
  },
  {
    video: {
      "url": "/project-assets/mario-game-intro.mp4",
      "caption": "Opening animation from the Super Mario Galaxy Movie Happy Meal digital experience.",
      "credit": "Nintendo / Illumination / Universal and McDonald's. Public Happy Meal Digital intro clip.",
      "sourceLabel": "Happy Meal Digital — original intro video",
      "sourceUrl": "https://media.happymealdigital.com/supermario/project_santa_intro_branded_v004.mp4"
    },
    id: 1,
    name: "Nintendo Super Mario Galaxy",
    listIcon: { background: "#fff", inset: "3%" },
    listStack: ["TypeScript", "React", "Tone.js", "Framer Motion"],
    portfolioCategories: ["software"],
    windowTheme: { accent: "#2264b4", accentDark: "#9bc9ff", position: "center 35%" },
    highlight: true,
    portfolioRank: 2,
    iconImage: "/project-assets/logos/super-mario.svg",
    description: "Led software engineering and technical delivery for the global Super Mario Galaxy Happy Meal game.",
    projectType: "Digital Experience",
    date: "2026",
    role: "Software Engineer / Lead Technical Delivery",
    details:
      "Delivered the technical execution of a global Happy Meal digital experience tied to the Super Mario Galaxy collaboration, ensuring performance, stability, and consistency across markets.",
    focusAreas: [
      "Video Game Engine",
      "Requirements Translation (Business → Tech)",
      "Quality Assurance",
      "Agile Execution",
      "Accessibility",
      "Internationalization",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
      "Global Launch",
    ],
    techStack: [
      "TypeScript",
      "React 18",
      "Vite 6",
      "HTML",
      "CSS",
      "WCAG 2.2",
      "Tone.js",
      "pnpm",
      "zustand",
      "framer-motion",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Official movie trailer",
        "url": "https://www.youtube.com/watch?v=SA9ohTuGl4Q"
      },
      {
        "label": "Public Happy Meal game playthrough",
        "url": "https://www.youtube.com/watch?v=tAsOy2nwmBc"
      }
    ],
    images: [
      {
        "url": "https://www.nintendo.co.jp/corporate/release/en/2026/img_260125/mv.webp",
        "caption": "Official Super Mario Galaxy Movie promotional artwork.",
        "credit": "Nintendo / Illumination / Universal. Happy Meal campaign: McDonald's.",
        "sourceLabel": "Nintendo — original promotional image",
        "sourceUrl": "https://www.nintendo.co.jp/corporate/release/en/2026/img_260125/mv.webp"
      },
      {
        "url": "https://nintenduo.com/wp-content/uploads/2026/03/Happy-Meal-Mario-Galaxy-Pelicula-Espana.avif",
        "caption": "The Super Mario Galaxy Movie Happy Meal campaign.",
        "credit": "Nintendo / Illumination / Universal. Happy Meal campaign: McDonald's.",
        "sourceLabel": "Nintenduo — campaign image",
        "sourceUrl": "https://nintenduo.com/wp-content/uploads/2026/03/Happy-Meal-Mario-Galaxy-Pelicula-Espana.avif"
      }
    ],
  },
  {
    id: 17,
    name: "Web Accessibility Research",
    listIcon: { symbol: "accessibility", background: "linear-gradient(#4da7ff, #1964df)" },
    listStack: ["WAI-ARIA", "WCAG 2.2", "VoiceOver", "TalkBack"],
    highlight: true,
    portfolioRank: 6,
    iconImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Accessibility.svg/960px-Accessibility.svg.png",
    description:
      "Researching and implementing accessibility features to broaden the reach of web applications.",
    projectType: "Accessibility Research Website",
    category: "personal",
    portfolioCategories: ["software", "specialist"],
    date: "2023 - 2026",
    role: "Frontend Developer",
    details:
      "Conducted extensive accessibility research and testing across modern assistive technologies and mobile platforms.\n\nEvaluated interfaces using screen readers (VoiceOver, TalkBack), eye-tracking systems, voice control, closed captions, and other accessibility features used by people with disabilities.\n\nTested applications on both Android and iOS, including developer beta releases months before public launch, to understand how upcoming accessibility changes affect web behavior.\n\nIdentified edge cases between browser focus and screen reader virtual cursors, improved keyboard navigation, semantic structure, and ARIA usage, and validated compatibility with evolving assistive technology ecosystems.\n\nDocumented findings and translated them into practical development patterns that improve inclusive user experiences.",
    focusAreas: [
      "Assistive Technology Testing",
      "Eye-Tracking & Voice Control",
      "WCAG Compliance",
      "Keyboard Navigation",
      "Focus Order",
      "Closed Captions",
      "Audio Descriptions",
      "Cross-Platform Accessibility Testing",
      "Quality Assurance",
    ],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "WAI-ARIA",
      "WCAG 2.2",
      "VoiceOver",
      "Screen Reader",
      "iOS",
      "Android",
    ],
    links: [
      {
        label: "Link to my accessibility playground",
        url: "https://codeline-a11y-demo.vercel.app",
      },
      {
        label: " Official Web Content Accessibility Guidelines (WCAG) 2.1",
        url: "https://www.w3.org/TR/WCAG21/",
      },
      {
        label: "iOS Eye Tracking Accessibility Feature from Apple Support",
        url: "https://www.youtube.com/watch?v=z8LimeLV_Kk",
      },
    ],
    images: [{ url: "/a11y1.png" }, { url: "/a11y2.png" }],
  },
  {
    id: 1,
    name: "TinyTAN BTS",
    listIcon: { background: "#baa2e5", inset: "8%" },
    listStack: ["TypeScript", "React", "Lottie", "Tone.js"],
    portfolioCategories: ["software"],
    windowTheme: { accent: "#7850ac", accentDark: "#d2b0ff", position: "center 40%" },
    highlight: true,
    portfolioRank: 8,
    iconImage: "/tinytan-logo.png",
    description: "BTS TinyTAN collaboration with McDonald's.",
    projectType: "Web Mobile Game",
    date: "2025",
    role: "Software Engineer / Technical Delivery",
    details:
      "Delivered the technical execution of a global Happy Meal digital experience tied to the BTS TinyTAN collaboration, ensuring performance, stability, and consistency across markets.",
    focusAreas: [
      "Video Game Engine",
      "Requirements Translation (Business → Tech)",
      "Quality Assurance",
      "Agile Execution",
      "Accessibility",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
      "Global Launch",
    ],
    techStack: [
      "TypeScript",
      "React 18",
      "Vite 6",
      "HTML",
      "CSS",
      "WCAG 2.2",
      "Tone.js",
      "pnpm",
      "zustand",
      "framer-motion",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "TinyTAN campaign and digital game coverage",
        "url": "https://thepopinsider.com/mcdonalds-tinytan-happy-meal-news/"
      },
      {
        "label": "McDonald's Swiss TinyTAN activity sheet (PDF)",
        "url": "https://www.mcdonalds.com/content/dam/sites/ch/nfl/pdf/mcdonalds_happymeal_BTS.pdf"
      }
    ],
    images: [
      {
        "url": "https://thepopinsider.com/wp-content/uploads/sites/6/2025/08/MCDONALDS_TinyTANHappyMealsZoom.jpg",
        "caption": "TinyTAN Happy Meal campaign artwork.",
        "credit": "BIGHIT MUSIC / HYBE and McDonald's. Campaign artwork supplied by McDonald's.",
        "sourceLabel": "The Pop Insider — TinyTAN launch coverage",
        "sourceUrl": "https://thepopinsider.com/mcdonalds-tinytan-happy-meal-news/"
      }
    ],
  },

  {
    id: 2,
    name: "Playmobil",
    listIcon: { background: "#fff", inset: "4%" },
    listStack: ["TypeScript", "React", "PlayCanvas", "Tone.js"],
    portfolioCategories: ["software"],
    windowTheme: { accent: "#0873a9", accentDark: "#83d6ff", position: "center 40%" },
    highlight: true,
    portfolioRank: 7,
    iconImage: "/project-assets/logos/playmobil.svg",
    description: "Playmobil collaboration with McDonald's.",
    projectType: "Web Mobile Game",
    date: "2025",
    role: "Software Engineer / Technical Delivery",
    details:
      "Coordinated implementation of the Playmobil Happy Meal experience across regions, aligning the work with brand and campaign requirements.",
    focusAreas: [
      "3D Development",
      "Requirements Translation (Business → Tech)",
      "Quality Assurance",
      "Agile Execution",
      "Accessibility",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
      "Global Launch",
    ],
    techStack: [
      "TypeScript",
      "React 18",
      "HTML",
      "PlayCanvas",
      "styled-components",
      "WCAG 2.2",
      "Tone.js",
      "pnpm",
      "zustand",
      "framer-motion",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        label: "Public game playthrough",
        url: "https://youtu.be/jK16_pGzknw?t=87",
      },
    ],
    images: [
      {
        "url": "https://mcdonalds.bg/wp-content/uploads/2025/11/mcd_hm_playmobile_gma_envg_1200x1200-1-1024x1024.jpg",
        "caption": "Official Playmobil Happy Meal campaign artwork.",
        "credit": "PLAYMOBIL and McDonald's. Public campaign artwork.",
        "sourceLabel": "McDonald's Bulgaria — campaign image",
        "sourceUrl": "https://mcdonalds.bg/wp-content/uploads/2025/11/mcd_hm_playmobile_gma_envg_1200x1200-1-1024x1024.jpg"
      },
      {
        "url": "https://cdn.singpromos.com/wp-content/uploads/2025/06/McDonalds-8-singpromos.com-12-Jun-2025.jpg",
        "caption": "Playmobil Happy Meal collectible characters.",
        "credit": "PLAYMOBIL and McDonald's. Public campaign artwork.",
        "sourceLabel": "SingPromos — campaign image",
        "sourceUrl": "https://cdn.singpromos.com/wp-content/uploads/2025/06/McDonalds-8-singpromos.com-12-Jun-2025.jpg"
      }
    ],
  },
  {
    id: 3,
    name: "Jurassic World: Chaos Theory",
    listIcon: { background: "#172529", inset: "4%" },
    listStack: ["TypeScript", "React", "8th Wall", "Zustand"],
    portfolioCategories: ["software"],
    windowTheme: { accent: "#22754e", accentDark: "#94ddb2", position: "center 35%" },
    portfolioRank: 3,
    iconImage: "/jurassic-logo.webp",
    description: "Jurassic World: Chaos Theory Happy Meal promotion.",
    projectType: "Web Mobile Game",
    date: "2024",
    role: "Software Engineer / Technical Delivery",
    video: { url: "/JurrasicAD.mp4" },
    details:
      "Created immersive digital experiences for the Jurassic World: Chaos Theory Happy Meal digital experience, featuring interactive elements in 3D VR and AR environments.",
    focusAreas: [
      "Augmented Reality / Virtual Reality Development",
      "Requirements Translation (Business → Tech)",
      "Quality Assurance",
      "Agile Execution",
      "Accessibility",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
    ],
    techStack: [
      "TypeScript",
      "React 18",
      "8thwall",
      "HTML",
      "CSS",
      "uuid",
      "WCAG 2.2",
      "Tone.js",
      "npm",
      "zustand",
      "framer-motion",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Public digital experience playthrough",
        "url": "https://youtu.be/bxCB2pJf9RA?t=399"
      },
      {
        "label": "8th Wall WebAR project showcase",
        "url": "https://info.nianticspatial.com/blog/5-brands-show-how-3d/ar-experiences-drive-customer-engagement"
      }
    ],
    images: [
      {
        "url": "/project-assets/jurassic-8thwall-original.png",
        "caption": "Title screen, dinosaur encounter and completion screen from the Jurassic World: Chaos Theory digital experience.",
        "credit": "Jurassic World ©2024 Universal City Studios LLC and Amblin Entertainment, Inc. TV series ©2024 DreamWorks Animation LLC. Published by 8th Wall / Niantic Spatial.",
        "sourceLabel": "8th Wall — WebAR showcase",
        "sourceUrl": "https://info.nianticspatial.com/blog/5-brands-show-how-3d/ar-experiences-drive-customer-engagement",
        "isWide": true
      },
      {
        "url": "https://www.gulliversretailpark.ie/wp-content/uploads/wwwgulliversretailpark.ie-Mcdonalds.png",
        "caption": "Jurassic World: Chaos Theory Happy Meal campaign artwork.",
        "credit": "Jurassic World / Universal / DreamWorks and McDonald's. Public campaign imagery.",
        "sourceLabel": "Gullivers Retail Park — campaign image",
        "sourceUrl": "https://www.gulliversretailpark.ie/wp-content/uploads/wwwgulliversretailpark.ie-Mcdonalds.png"
      },
      {
        "url": "https://m.blog.hu/jp/jphungary/image/mobile1.jpg",
        "caption": "Publicly shared mobile view of the Jurassic World Happy Meal experience.",
        "credit": "Jurassic World / Universal / DreamWorks and McDonald's. Public campaign imagery.",
        "sourceLabel": "Jurassic Park Hungary — mobile image",
        "sourceUrl": "https://m.blog.hu/jp/jphungary/image/mobile1.jpg"
      }
    ],
  },
{
  id: 19,
  name: "Movie Nights",
  listIcon: { background: "#171715" },
  listStack: ["React", "TypeScript", "Supabase", "TMDB API"],
  portfolioRank: 5,
  icon: "🎬",
  iconImage: "/ai-projects/movie-nights.svg",
  description:
    "Turned a personal tracking problem into a full-stack media management app, combining product thinking, intuitive UX and real-world integrations.",
  projectType: "Full-Stack Web Application",
  category: "personal",
  portfolioCategories: ["software", "design", "ai"],
  date: "2026",
  role: "Product Design & Engineering / Agentic Development",
  details:
    "Designed and built Movie Nights to replace my scattered movie and TV tracking notes with a more intuitive, centralized experience. Took ownership of the product from identifying user needs and defining features to designing the interface, integrating services and refining the application through everyday use. Implemented TMDB-powered search and metadata, Supabase authentication and cloud-synced personal libraries, alongside watchlists, ratings, viewing progress and a release calendar. Iterated on navigation, content discovery, visual presentation and mobile usability, balancing useful functionality with a clean, enjoyable experience. Used AI coding agents to speed up implementation while guiding product decisions, testing workflows and continuously improving the result.",
  focusAreas: [
    "Product Discovery & Problem Solving",
    "End-to-End Product Ownership",
    "Full-Stack Development",
    "UX & Interface Design",
    "API Integration & Data Management",
    "Authentication & Cloud Synchronization",
    "Agentic Development",
    "Usability Testing & Iteration",
  ],
  techStack: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Supabase",
    "TMDB API",
    "Vercel",
  ],
  images: [
    { url: "/mn1.png" },
    { url: "/mn2.jpeg", isVertical: true },
    { url: "/mn3.jpeg", isVertical: true },
    { url: "/mn4.jpeg", isVertical: true },
    { url: "/mn5.jpeg", isVertical: true },
  ],
  links: [
    {
      label: "Explore Movie Nights",
      url: "https://tv-nights.vercel.app/",
    },
  ],
},
{
  id: 4,
  name: "Galactic Jumpers",
  listStack: ["React", "JavaScript", "AABB"],
  windowTheme: { accent: "#7145b5", accentDark: "#c9a7ff", position: "center 40%" },
  portfolioRank: 10,
  icon: "👾",
  iconImage: "/ai-projects/galactic-jumpers.png",
  description:
    "Turned an early JavaScript platformer prototype into a complete browser game, combining frontend engineering, product design and iterative development.",
  projectType: "Browser Game",
  category: "personal",
  portfolioCategories: ["ai", "software", "design"],
  date: "2024 prototype → 2026 game",
  role: "Product Design & Engineering / Agentic Development",
  details:
    "Evolved my original JavaScript platformer prototype into Galactic Jumpers, a playable browser adventure featuring three characters with distinct abilities and 18 story chapters. Owned the development process from defining gameplay mechanics and designing the player experience to implementing interactive systems and refining the final product. Built on the original movement and collision detection logic, introducing character abilities, progression, checkpoints, collectibles and persistent save functionality. Used AI coding agents to speed up implementation while evaluating technical solutions, testing gameplay, resolving usability issues and iterating on controls, difficulty and overall experience across desktop and mobile.",
  focusAreas: [
    "End-to-End Product Ownership",
    "Frontend Engineering",
    "Product & Interaction Design",
    "Prototype to Product",
    "Gameplay Systems & Architecture",
    "Agentic Development",
    "Cross-Device User Experience",
    "Testing & Iterative Improvement",
  ],
  techStack: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "AABB Collision Detection",
    "Vercel",
  ],
  images: [
    { url: "/gj1.jpeg" },
    { url: "/gj2.jpeg", isVertical: true },
    { url: "/gj3.jpeg", isVertical: true },
    { url: "/gj4.jpeg", isVertical: true },
    { url: "/gj5.jpeg", isVertical: true },
    { url: "/gj6.jpeg", isVertical: true },
    { url: "/gj8.jpeg", isVertical: true },
  ],
  links: [
    {
      label: "Play Galactic Jumpers",
      url: "https://galactic-jumpers.vercel.app/",
    },
    {
      label: "Explore the original prototype",
      url: "https://tom-platformer.vercel.app/",
    },
  ],
},
 {
  id: 21,
  name: "The Sound Adventures of Roxie",
  listIcon: { background: "#fff1ce", inset: "6%" },
  listStack: ["React", "JavaScript", "CSS"],
  portfolioRank: 18,
  iconImage: "/ai-projects/roxie.png",
  description:
    "Designed and built an audio-first browser game, turning a creative concept into an interactive product through rapid prototyping, UX decisions and iterative development.",
  projectType: "Browser Game",
  category: "personal",
  portfolioCategories: ["ai", "software", "design"],
  date: "2026",
  role: "Product Design & Engineering / Agentic Development",
  details:
    "Took The Sound Adventures of Roxie from an initial concept to a playable browser experience, owning the process from product direction and interaction design to implementation and refinement. Built the experience around a clear product principle: making sound a central part of exploration rather than just background audio. Designed distinct environments, gameplay interactions and visual feedback to support an intuitive, immersive experience. Used AI coding agents to prototype and implement changes while directing design decisions, evaluating results, identifying issues and iterating on usability, audio consistency and overall product quality.",
  focusAreas: [
    "Product Thinking & Ownership",
    "Rapid Prototyping",
    "UX & Interaction Design",
    "Frontend Engineering",
    "Agentic Development",
    "Iterative Product Development",
    "Testing & Quality Assurance",
    "Audio Experience Design",
  ],
  techStack: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Vercel",
  ],
    images: [
      {
        url: "/project-assets/roxie-start.jpg",
        caption: "Roxie’s title screen at Rainwood Stop.",
        isWide: true,
        sourceLabel: "The Sound Adventures of Roxie",
        sourceUrl: "https://the-sound-adventures-of-roxy.vercel.app/",
        credit: "Screenshots captured from the live game.",
      },
      {
        url: "/project-assets/roxie-rainwood.jpg",
        caption: "The field journal tracks sounds to discover at Rainwood Stop.",
        sourceLabel: "The Sound Adventures of Roxie",
        sourceUrl: "https://the-sound-adventures-of-roxy.vercel.app/",
      },
      {
        url: "/project-assets/roxie-lantern.jpg",
        caption: "Exploring Lantern Hills at sunset.",
        sourceLabel: "The Sound Adventures of Roxie",
        sourceUrl: "https://the-sound-adventures-of-roxy.vercel.app/",
      },
      {
        url: "/project-assets/roxie-destinations.jpg",
        caption: "The destination picker introduces each location and its soundscape.",
        isWide: true,
        sourceLabel: "The Sound Adventures of Roxie",
        sourceUrl: "https://the-sound-adventures-of-roxy.vercel.app/",
      },
    ],
    links: [
      { label: "Play the game", url: "https://the-sound-adventures-of-roxy.vercel.app/" },
    ],
  },
  {
    id: 5,
    name: "Warner Bros. MultiVersus",
    listIcon: { background: "#242040", inset: "4%" },
    listStack: ["TypeScript", "React", "Tone.js"],
    portfolioCategories: ["software"],
    portfolioRank: 11,
    iconImage: "/multiversus-logo.svg",
    description: "Warner Bros. MultiVersus Happy Meal promotion.",
    projectType: "Web Mobile Game",
    date: "2024",
    role: "Software Engineer / Lead Technical Delivery",
    details:
      "Led technical delivery for the MultiVersus Happy Meal game, from campaign requirements to implementation and QA.",
    focusAreas: [
      "Video Game Engine",
      "Technical Ownership",
      "Requirements Translation (Business → Tech)",
      "Accessibility",
      "Agile Execution",
      "Quality Assurance",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
    ],
      techStack: [
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "WCAG",
      "Tone.js",
      "npm",
      "zustand",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Campaign and digital game overview",
        "url": "https://multiversus.wiki.gg/wiki/McDonald%27s"
      },
      {
        "label": "tms campaign case study",
        "url": "https://www.tmsw.com/trending/tms-and-mcdonalds-joined-forces-with-warner-bros-discovery-global-consumer-products-for-multiversus-happy-meal/"
      }
    ],
    images: [
      {
        "url": "/project-assets/multiversus-splash.png",
        "caption": "The MultiVersus Happy Meal digital experience — title screen.",
        "credit": "Warner Bros. Discovery and McDonald's. Digital experience imagery published by tms.",
        "sourceLabel": "tms — MultiVersus case study",
        "sourceUrl": "https://www.tmsw.com/trending/tms-and-mcdonalds-joined-forces-with-warner-bros-discovery-global-consumer-products-for-multiversus-happy-meal/",
        "isVertical": true
      },
      {
        "url": "https://www.tmsw.com/wp-content/uploads/hero_update.jpg",
        "caption": "MultiVersus Happy Meal campaign artwork.",
        "credit": "Warner Bros. Discovery and McDonald's. Campaign artwork.",
        "sourceLabel": "tms — MultiVersus case study",
        "sourceUrl": "https://www.tmsw.com/trending/tms-and-mcdonalds-joined-forces-with-warner-bros-discovery-global-consumer-products-for-multiversus-happy-meal/"
      },
      {
        "url": "https://popculturewonders.com/wp-content/uploads/multiversus-happy-meal-toys.webp",
        "caption": "Happy Meal collectible tins and campaign artwork.",
        "credit": "Warner Bros. Discovery and McDonald's. Campaign artwork.",
        "sourceLabel": "Pop Culture Wonders — campaign image",
        "sourceUrl": "https://popculturewonders.com/wp-content/uploads/multiversus-happy-meal-toys.webp"
      },
      {
        "url": "/project-assets/multiversus-transition.png",
        "caption": "Character duo reveal in the digital experience.",
        "credit": "Warner Bros. Discovery and McDonald's. Digital experience imagery published by tms.",
        "sourceLabel": "tms — MultiVersus case study",
        "sourceUrl": "https://www.tmsw.com/trending/tms-and-mcdonalds-joined-forces-with-warner-bros-discovery-global-consumer-products-for-multiversus-happy-meal/",
        "isVertical": true
      },
      {
        "url": "/project-assets/multiversus-completion.png",
        "caption": "Completion screen from the MultiVersus digital experience.",
        "credit": "Warner Bros. Discovery and McDonald's. Digital experience imagery published by tms.",
        "sourceLabel": "tms — MultiVersus case study",
        "sourceUrl": "https://www.tmsw.com/trending/tms-and-mcdonalds-joined-forces-with-warner-bros-discovery-global-consumer-products-for-multiversus-happy-meal/",
        "isVertical": true
      }
    ],
  },
  {
    id: 6,
    name: "Captain America: Brave New World",
    listIcon: { src: "/project-assets/captain-red-hulk.webp" },
    listStack: ["TypeScript", "React", "Zustand"],
    portfolioCategories: ["software"],
    portfolioRank: 13,
    iconImage: "https://www.pngall.com/wp-content/uploads/2016/05/Captain-America-PNG-HD.png",
    description:
      "McDonald's Happy Meal campaign featuring Captain America: Brave New World collectibles and digital experience.",
    projectType: "Web Mobile Game",
    date: "2024",
    role: "Software Engineer / Lead Technical Delivery",
    details:
      "Led technical delivery for the video-based web game behind the Captain America: Brave New World Happy Meal campaign.",
    focusAreas: [
      "Video Game Engine",
      "Technical Ownership",
      "Requirements Translation (Business → Tech)",
      "Accessibility",
      "Quality Assurance",
      "Agile Execution",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
    ],
     techStack: [
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "WCAG",
      "npm",
      "zustand",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Happy Meal campaign commercial (2024)",
        "url": "https://www.youtube.com/watch?v=WbdujKzxBPc"
      },
      {
        "label": "Digital experience review",
        "url": "https://noscoopsclub.com/2024/05/04/captain-america-brave-new-world-happy-meal-red-hulk/"
      }
    ],
    images: [
      {
        "url": "https://noscoopsclub.com/wp-content/uploads/2024/05/mg-floats-2.png",
        "isVertical": true,
        "caption": "A flying sequence in the Captain America Happy Meal digital experience.",
        "credit": "Marvel and McDonald's. Screenshots published by Ian Grimm / No Scoops Club.",
        "sourceLabel": "No Scoops Club — digital experience review",
        "sourceUrl": "https://noscoopsclub.com/2024/05/04/captain-america-brave-new-world-happy-meal-red-hulk/"
      },
      {
        "url": "https://noscoopsclub.com/wp-content/uploads/2024/05/mg-home-screen-2.png",
        "isVertical": true,
        "caption": "Captain America Happy Meal digital experience — home screen.",
        "credit": "Marvel and McDonald's. Screenshots published by Ian Grimm / No Scoops Club.",
        "sourceLabel": "No Scoops Club — digital experience review",
        "sourceUrl": "https://noscoopsclub.com/2024/05/04/captain-america-brave-new-world-happy-meal-red-hulk/"
      },
      {
        "url": "/project-assets/captain-red-hulk.webp",
        "caption": "Captain America and Falcon stop Red Hulk in the digital experience.",
        "credit": "Marvel and McDonald's. Screenshot published by Comic Book Club.",
        "sourceLabel": "Comic Book Club — digital experience coverage",
        "sourceUrl": "https://comicbookclublive.com/2024/04/29/mcdonalds-happy-meal-new-falcon-costume-red-hulk/"
      }
    ],
  },
  {
    id: 7,
    name: "MyHealth",
    listIcon: { background: "#226263", inset: "5%" },
    listStack: ["React", "Figma", "InDesign", "i18n"],
    portfolioRank: 12,
    iconImage: "/myhealth-logo.png",
    description: "Website rebuild, brand collateral, and digital marketing materials for a health services business.",
    projectType: "Website & Digital Marketing",
    portfolioCategories: ["design", "software"],
    date: "2026",
    role: "Frontend Developer / Digital Specialist / UI Designer",
    details:
      "Led the redesign and rebuild of a health services website, creating a clear, contemporary digital presence aligned with the business's new direction. Designed business cards, website interfaces, and supporting digital marketing materials, then delivered the frontend implementation from design through launch.",
    focusAreas: [
      "Website Redesign & Rebuild",
      "UI Design",
      "Business Card Design",
      "Digital Marketing Materials",
      "Brand Consistency",
      "Frontend Development",
    ],
    techStack: [
      "React",
      "CSS",
      "JavaScript",
      "JSON",
      "i18n",
      "Figma",
      "Adobe InDesign",
      "Adobe Illustrator",
      "Print Production",
    ],
    links: [{ label: "Live Website", url: "https://ask-lucas.ch/" }],
    images: [
      { url: "/protegos1.png" },
        { url: "/protegos2.png" },
          { url: "/protegos3.png" },
      {
        url: "/protegos4.png",
      },
    ],
  },
  {
    id: 8,
    name: "FAMA",
    listIcon: { src: "/project-assets/fama-home.jpg" },
    listStack: ["React", "JavaScript", "Tailwind CSS"],
    portfolioRank: 17,
    icon: "🎬",
    description: "Designed and built a bilingual website for a film studio, featuring its films, reels and production services.",
    projectType: "Website",
    portfolioCategories: ["design", "software"],
    date: "2024",
    role: "Frontend Developer / Digital Specialist",
    details:
      "Co-defined digital strategy with business owners. Designed and built a multilingual website for a film production company.",
    focusAreas: [
      "Digital Strategy",
      "Web Design",
      "Multilingual Content",
      "Technical Delivery",
    ],
    techStack: ["React", "CSS", "Tailwind CSS", "JavaScript", "JSON"],
    links: [{ label: "Visit FAMA Film", url: "https://fama2027.vercel.app/" }],
    images: [
      {
        url: "/project-assets/fama-home.jpg",
        caption: "FAMA Film’s homepage with its full-screen showreel.",
        isWide: true,
        sourceLabel: "FAMA Film website",
        sourceUrl: "https://fama2027.vercel.app/",
        credit: "Website screenshots. Film imagery shown on the site is credited to FAMA Film and its production partners.",
      },
      {
        url: "/project-assets/fama-work.jpg",
        caption: "Selected films in the studio’s portfolio.",
        sourceLabel: "FAMA Film website",
        sourceUrl: "https://fama2027.vercel.app/",
      },
      {
        url: "/project-assets/fama-studio.jpg",
        caption: "The studio page introduces the team behind FAMA Film.",
        sourceLabel: "FAMA Film website",
        sourceUrl: "https://fama2027.vercel.app/",
      },
    ],
  },
  {
    id: 9,
    name: "Three.js Shaders Case Study",
    listIcon: { src: "/shader1.png" },
    listStack: ["Three.js", "WebGL", "GLSL", "React"],
    portfolioRank: 20,
    icon: "🎨",
    description: "WebGL shader visualization case study.",
    projectType: "Creative WebGL Website",
    category: "personal",
    portfolioCategories: ["software", "design"],
    date: "2024",
    role: "Frontend Developer",
    details:
      "Developed WebGL-based visualization website demonstrating advanced web graphics capabilities.",
    focusAreas: [
      "Design",
      "WebGL Development",
      "Shader Programming",
      "Creative Coding",
    ],
    techStack: ["JavaScript", "WebGL", "Three.js", "React", "GLSL"],
    links: [
      {
        label: "Project's Website",
        url: "https://codeline-solutions.vercel.app",
      },
    ],
    images: [
      {
        url: "/shader1.png",
      },
      { url: "/shader2.png" },
    ],
  },
  {
    id: 10,
    name: "Disney Elemental",
    listIcon: { background: "#132e47", inset: "4%" },
    listStack: ["TypeScript", "React", "Lottie"],
    portfolioCategories: ["software"],
    portfolioRank: 16,
    iconImage: "/elemental-logo.png",
    description:
      "McDonald's Happy Meal campaign featuring Pixar's Elemental movie collectibles and digital experience.",
    projectType: "Web Mobile Game",
    date: "2023",
    role: "Software Engineer / Technical Delivery",
    details:
      "Contributed to the delivery of the Elemental Happy Meal digital experience, supporting interactive content and campaign execution across multiple regions.",
    focusAreas: [
      "Video Game Engine",
      "Requirements Translation (Business → Tech)",
      "Agile Execution",
      "Quality Assurance",
      "Accessibility",
      "End-to-End Delivery",
      "Programming",
      "Cross-functional Collaboration",
    ],
   techStack: [
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "WCAG",
      "npm",
      "zustand",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Elemental Happy Meal Toys Commercial",
        "url": "https://www.youtube.com/watch?v=lVokK1dKIRg"
      },
      {
        "label": "Digital experience case study",
        "url": "https://www.icantdrawhands.com/work/elemental"
      }
    ],
    images: [
      {
        "url": "https://images.squarespace-cdn.com/content/v1/65184db1bc72ea7f9287a8e2/09db01dd-4113-4e72-91b5-69127f297485/2023-10-13+15+40+54.png",
        "isVertical": true,
        "caption": "Elemental digital experience — mobile interface.",
        "credit": "Disney/Pixar and McDonald's. Digital experience imagery published by icantdrawhands.",
        "sourceLabel": "icantdrawhands — Elemental case study",
        "sourceUrl": "https://www.icantdrawhands.com/work/elemental"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/65184db1bc72ea7f9287a8e2/3f0d847c-0ff1-4265-b40d-c9bc4caf1da0/elemental_frame-03.png",
        "isVertical": true,
        "caption": "Elemental digital experience — interactive world view.",
        "credit": "Disney/Pixar and McDonald's. Digital experience imagery published by icantdrawhands.",
        "sourceLabel": "icantdrawhands — Elemental case study",
        "sourceUrl": "https://www.icantdrawhands.com/work/elemental"
      },
      {
        "url": "/project-assets/elemental-menu.png",
        "caption": "Explore A Place menu, with the Happy Meal toy placed on the phone.",
        "credit": "Disney/Pixar and McDonald's. Digital experience imagery published by icantdrawhands.",
        "sourceLabel": "icantdrawhands — Elemental case study",
        "sourceUrl": "https://www.icantdrawhands.com/work/elemental",
        "isVertical": true
      },
      {
        "url": "https://images-cdn.ispot.tv/ad/1XmN/default-large.jpg",
        "caption": "Ember and Wade in the Elemental Happy Meal commercial.",
        "credit": "McDonald's and Disney/Pixar. Commercial still archived by iSpot.",
        "sourceLabel": "iSpot — McDonald's Elemental Happy Meal commercial",
        "sourceUrl": "https://www.ispot.tv/ad/1XmN/mcdonalds-happy-meal-elemental"
      }
    ],
  },
  {
    id: 11,
    name: "Roblox Adopt Me!",
    listIcon: { background: "#ffda85", inset: "5%" },
    listStack: ["TypeScript", "React", "Zustand"],
    portfolioCategories: ["software"],
    portfolioRank: 15,
    iconImage: "/adoptme-logo.png",
    description: "Adopt Me! partnership campaign with McDonald's Happy Meal.",
    projectType: "Web Mobile Game",
    date: "2023",
    role: "Software Engineer / Technical Delivery",
    details:
      "Developed and supported a digital experience for the Roblox Adopt Me! Happy Meal partnership, aligning gameplay elements with brand and product launch requirements.",
    focusAreas: [
      "Video Game Engine",
      "Technical Ownership",
      "Requirements Translation (Business → Tech)",
      "Accessibility",
      "Quality Assurance",
      "Agile Execution",
      "End-to-End Delivery",
      "Cross-functional Collaboration",
    ],
      techStack: [
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "WCAG",
      "npm",
      "zustand",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Official McDonald’s product launch article",
        "url": "https://www.mcdonalds.com.my/en/promotion/collect-cute-new-friends-with-adopt-me"
      }
    ],
    images: [
      {
        "url": "https://i.ytimg.com/vi/BTSfdI2IcOI/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGHIgSig2MA8=&rs=AOn4CLCWgkjUpmXwZRQbOUpWdRxZEZHFTg",
        "caption": "Public video thumbnail for the Adopt Me! Happy Meal collaboration.",
        "credit": "Adopt Me! / Uplift Games and McDonald's. Public campaign imagery.",
        "sourceLabel": "YouTube — campaign video thumbnail",
        "sourceUrl": "https://i.ytimg.com/vi/BTSfdI2IcOI/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGHIgSig2MA8=&rs=AOn4CLCWgkjUpmXwZRQbOUpWdRxZEZHFTg"
      },
      {
        "url": "https://sg.everydayonsales.com/wp-content/uploads/2023/09/McDonalds-Adopt-Me-Happy-Meal-Toys-1.jpg",
        "caption": "Adopt Me! Happy Meal campaign and collectible characters.",
        "credit": "Adopt Me! / Uplift Games and McDonald's. Public campaign imagery.",
        "sourceLabel": "EverydayOnSales — campaign image",
        "sourceUrl": "https://sg.everydayonsales.com/wp-content/uploads/2023/09/McDonalds-Adopt-Me-Happy-Meal-Toys-1.jpg"
      }
    ],
  },

  {
    id: 12,
    name: "Squishmallows",
    listIcon: { background: "#62bdbf" },
    listStack: ["TypeScript", "React", "Lottie"],
    portfolioCategories: ["software"],
    portfolioRank: 14,
    iconImage: "/sq-3.png",
    description:
      "McDonald's Happy Meal campaign featuring Squishmallows collectibles and digital experience.",
    projectType: "Web Mobile Game",
    date: "2023",
    role: "Software Engineer / Technical Delivery",
    details:
      "Delivered the digital product for McDonald's Squishmallows Happy Meal promotion, creating engaging experience across multiple locales.",
    focusAreas: [
      "Programming",
      "Cross-functional Collaboration",
      "Accessibility",
      "Quality Assurance",
      "Web Audio Research",
    ],
     techStack: [
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "WCAG",
      "npm",
      "zustand",
      "lottie",
      "JSON",
      "GIT",
      "JIRA",
      "Figma",
    ],
    links: [
      {
        "label": "Official McDonald’s product launch article",
        "url": "https://corporate.mcdonalds.com/corpmcd/our-stories/article/mcdonalds-launches-squishmallows-happymeal-inthe-us.html"
      },
      {
        "label": "Happy Meal campaign commercial",
        "url": "https://www.youtube.com/watch?v=fvxpmNhW8aw"
      },
      {
        "label": "Digital experience playthrough",
        "url": "https://youtu.be/AmDucFhXLHE?t=907"
      },
      {
        "label": "tms digital experience case study",
        "url": "https://www.tmsw.com/trending/squishmallows-happy-meal-continued-its-musical-adventure-at-mcdonalds-us/"
      }
    ],
    images: [
      {
        "url": "/project-assets/squish-entry.jpg",
        "caption": "Get Ready screen from the original Squishmallows Happy Meal digital experience.",
        "credit": "Squishmallows / Jazwares and McDonald's. Digital experience imagery published by tms.",
        "sourceLabel": "tms — Squishmallows musical adventure",
        "sourceUrl": "https://www.tmsw.com/trending/squishmallows-happy-meal-continued-its-musical-adventure-at-mcdonalds-us/",
        "isVertical": true
      },
      {
        "url": "/project-assets/squish-playlist.jpg",
        "caption": "Grimace's character playlist in the Happy Meal digital experience.",
        "credit": "Squishmallows / Jazwares and McDonald's. Digital experience imagery published by tms.",
        "sourceLabel": "tms — Squishmallows musical adventure",
        "sourceUrl": "https://www.tmsw.com/trending/squishmallows-happy-meal-continued-its-musical-adventure-at-mcdonalds-us/",
        "isVertical": true
      },
      {
        "url": "https://s7d1.scene7.com/is/image/mcdonalds/HMSquishPRHero%202336x1040:hero-desktop?resmode=sharp2",
        "caption": "Official U.S. Squishmallows Happy Meal campaign artwork.",
        "credit": "Squishmallows / Jazwares and McDonald's. Campaign artwork.",
        "sourceLabel": "McDonald's — campaign announcement",
        "sourceUrl": "https://corporate.mcdonalds.com/corpmcd/our-stories/article/mcdonalds-launches-squishmallows-happymeal-inthe-us.html"
      },
      {
        "url": "https://www.licensingmagazine.com/wp-content/uploads/2023/06/Jazwares-has-announced-a-new-collaboration-with-McDonalds-to-bring-its-popular-Squishmallows-plush-figures-to-Happy-Meals-around-the-world..jpg",
        "caption": "Global Squishmallows Happy Meal campaign artwork.",
        "credit": "Squishmallows / Jazwares and McDonald's. Campaign artwork.",
        "sourceLabel": "Licensing Magazine — campaign image",
        "sourceUrl": "https://www.licensingmagazine.com/wp-content/uploads/2023/06/Jazwares-has-announced-a-new-collaboration-with-McDonalds-to-bring-its-popular-Squishmallows-plush-figures-to-Happy-Meals-around-the-world..jpg"
      }
    ],
  },

  {
    id: 13,
    name: "FICO",
    listIcon: { inset: "6%" },
    portfolioCategories: ["software"],
    portfolioRank: 9,
    iconImage: "/fico-logo.png",
    description: "Redesign and frontend development for FICO.com page.",
    projectType: "Company Website",
    date: "2022",
    role: "Frontend Development Lead",
    details:
      "Led frontend development for FICO.com, managing client communication, task planning, time estimation, and delivery coordination.",
    focusAreas: [
      "Project Frontend Management",
      "Direct Client Communication",
      "Time Estimation",
      "Cross-functional Collaboration",
    ],
    techStack: ["React", "JavaScript", "CSS Animations", "Trello", "Figma"],
    links: [{ label: "FICO Website", url: "https://www.fico.com/" }],
    images: [
      {
        url: "/fico-1.png",
      },  {
        url: "/fico-2.png",
      },
    ],
  },

  {
    id: 15,
    name: "Menusso",
    listIcon: { inset: "10%" },
    portfolioCategories: ["software"],
    portfolioRank: 19,
    iconImage: "/menusso-logo.png",
    description: "Menusso, the complete restaurant menu system.",
    projectType: "Company Website Platform",
    date: "2022",
    role: "Frontend Developer",
    details:
      "Developed frontend components for a restaurant menu management platform, collaborating closely with designers to translate Figma designs into production-ready React interfaces.",
    focusAreas: [
      "Web Development",
      "Translating Designs to Code",
      "Collaboration with Designers",
    ],
    techStack: ["React", "SCSS", "Bootstrap", "Figma", "Trello"],
    links: [{ label: "Menusso Website", url: "https://menusso.com" }],
    images: [
      {
        "url": "/project-assets/menusso-onboarding.png",
        "caption": "Menusso onboarding screens — the original public image at full resolution.",
        "credit": "Menusso / Marotino. Public product imagery.",
        "sourceLabel": "Menusso — original onboarding artwork",
        "sourceUrl": "https://static.wixstatic.com/media/e89c40_43cde4442754415da4743458bd952d6e~mv2.png",
        "isWide": true
      },
      {
        "url": "/project-assets/menusso-overview.jpeg",
        "caption": "Public Menusso product overview.",
        "credit": "Menusso / Marotino. Public product imagery.",
        "sourceLabel": "Menusso — original product overview",
        "sourceUrl": "https://product-list.sfo3.digitaloceanspaces.com/products/menusso/images/1ef48afa-bdac-4386-b6ae-3715d9c965db.jpeg",
        "isWide": true
      }
    ],
  },
  {
    id: 14,
    name: "Sony Dreams™",
    listIcon: { src: "/project-assets/dreams-02.jpg" },
    listStack: ["PS4 TestKit", "Dreams", "Trello"],
    portfolioRank: 21,
    iconImage:
      "https://assetsio.gnwcdn.com/dreams-logo.png?width=1200&height=1200&fit=crop&quality=100&format=png&enable=upscale&auto=webp",
    description:
      "Game creation and user-generated content platform developed by Media Molecule for PlayStation.",
    projectType: "Game QA Project",
    date: "2021",
    role: "Quality Assurance",
    details:
      "Supported the Dreams game creation system by identifying, documenting, and tracking software defects using a structured bug-tracking workflow. Reported high-impact blockers (S1) and critical issues (S2), collaborated directly with developers on resolution, and monitored fixes through to completion. Participated in regular calls with international stakeholders including Sony and Media Molecule, contributing to clear communication, prioritization, and delivery transparency.",
    focusAreas: [
      "Defect & Quality Management",
      "Bug Tracking & Triage",
      "Severity-Based Prioritization (S1/S2)",
      "Cross-functional Communication",
      "Client & Stakeholder Collaboration",
    ],
    techStack: ["TRELLO", "PlayStation 4 TestKit", "Windows", "Microsoft Excel", "Dreams engine"],
    links: [
      {
        label: "Dreams™ in PlayStation Store",
        url: "https://www.playstation.com/pl-pl/games/dreams/",
      },
      {
        label: "Launch Trailer",
        url: "https://www.youtube.com/watch?v=BrRWp83p11Q",
      },
    ],
    images: [
      {
        "url": "/project-assets/dreams-02.jpg",
        "caption": "Dream Shaping creation tools — official PlayStation screenshot.",
        "credit": "Sony Interactive Entertainment / Media Molecule. Official PlayStation imagery.",
        "sourceLabel": "PlayStation — Dreams media gallery",
        "sourceUrl": "https://www.playstation.com/en-us/games/dreams/",
        "isWide": true
      },
      {
        "url": "/project-assets/dreams-gameplay.jpg",
        "caption": "An official Dreams gameplay screenshot from the PlayStation media gallery.",
        "credit": "Sony Interactive Entertainment / Media Molecule. Official PlayStation imagery.",
        "sourceLabel": "PlayStation — Dreams media gallery",
        "sourceUrl": "https://www.playstation.com/en-us/games/dreams/",
        "isWide": true
      }
    ],
  },
  {
    id: 16,
    name: "Zulkefly",
    listIcon: { symbol: "film", background: "linear-gradient(#9b80dd, #6142ab)" },
    listStack: ["Premiere Pro", "After Effects", "Resolve"],
    portfolioRank: 24,
    iconImage:
      "https://cdn.brandfetch.io/frontierdanceland.com/fallback/lettermark/theme/dark/h/256/w/256/icon?c=1bfwsmEH20zzEfSNTed",
    description:
      "Independent short film created for Frontier Danceland in Singapore, blending documentary and performance cinema.",
    projectType: "Short Film Project",
    date: "2020",
    role: "Director & Editor",
    details:
      "Conceived, directed, cast, shot, and edited an independent short film exploring themes of identity, friendship, trauma, and personal freedom within the urban landscape of Singapore. Worked closely with the subject to shape a narrative that dissolves the boundary between documentary and performance. Defined the visual language, including a grainy black-and-white aesthetic inspired by early cinema, and oversaw the full production lifecycle from concept to final cut. The film was featured and reviewed as part of Frontier Danceland’s Dancers’ Locker program.",
    focusAreas: [
      "Creative Direction",
      "Cinematography & Visual Storytelling",
      "Editing & Post-production",
      "Independent Filmmaking",
      "Narrative Development",
      "Performance Cinema",
    ],
    techStack: ["Adobe Premiere Pro", "Adobe After Effects", "DaVinci Resolve", "Photoshop"],
    links: [
      {
        "label": "Movie review by Critic & Reviewer @BAKCHORMEEBOY",
        "url": "https://www.frontierdanceland.com/wp-content/uploads/2022/07/20200915_Dancers-Locker-2020_Media-Review_Dance-With-Me_Dancers-Locker-2020-by-Frontier-Danceland-Rreview-by-Bakchormeeboy.pdf"
      },
      {
        "label": "Read the original performance and film review",
        "url": "https://bakchormeeboy.com/2020/09/15/dance-with-me-dancers-locker-2020-by-frontier-danceland-review/"
      }
    ],
    images: [{ url: "/zulkefly.png", isVertical: true }],
  },
  {
    id: 18,
    name: "Konrad's Digital Space",
    listStack: ["React", "Vite", "CSS", "Codex"],
    listIcon: { background: "#16161a", inset: "10%" },
    portfolioRank: 23,
    iconImage: "/codeline-logo.png",
    description:
      "My digital CV and portfolio, designed and built with AI coding agents.",
    projectType: "Personal Portfolio Website",
    category: "personal",
    portfolioCategories: ["software", "design", "ai"],
    date: "2026",
    role: "Frontend Developer / Digital Specialist",
    details:
      "Built the first version of this portfolio in one day. I set the visual direction and organised the content, then worked with AI coding agents on the layout and implementation. I reviewed and tested the changes as I went.",
    focusAreas: [
      "Design Direction",
      "Time-Saving through AI Tools",
      "Web Development",
      "Agentic Development",
      "Prompt Engineering",
      "Content Structuring",
    ],
    techStack: ["React", "Vite", "CSS", "GitHub Copilot", "GPT5.1-Codex"],
        images: [
      {
        url: "/digitalspace1.png",
      },
      { url: "/digitalspace2.png" },
    ],
  },
  {
    id: 24,
    name: "Personal Logo",
    iconImage: "/project-assets/personal-logo/mark.svg",
    description: "Logo design for kkplak development and Codeline, with light and dark studies of both marks.",
    projectType: "Logo Design",
    category: "personal",
    portfolioCategories: ["design"],
    date: "2024",
    role: "Designer",
    focusAreas: ["Visual Research", "Logo Design", "Visual Identity", "Layout Design"],
    techStack: ["Figma", "Adobe InDesign"],
    images: [
      {
        url: "/project-assets/personal-logo/study-03.svg",
        caption: "Monogram study on a light background.",
        isVertical: true,
        crop: { x: 95, y: 150, width: 400, height: 500, sourceWidth: 595 },
      },
      {
        url: "/project-assets/personal-logo/study-04.svg",
        caption: "Monogram study on a dark background.",
        isVertical: true,
        crop: { x: 99, y: 110, width: 400, height: 500, sourceWidth: 595 },
      },
      {
        url: "/project-assets/personal-logo/study-07.svg",
        caption: "Codeline logo and wordmark on a light background.",
        isVertical: true,
        crop: { x: 135, y: 110, width: 320, height: 400, sourceWidth: 595 },
      },
      {
        url: "/project-assets/personal-logo/study-08.svg",
        caption: "Codeline logo and wordmark on a dark background.",
        isVertical: true,
        crop: { x: 135, y: 110, width: 320, height: 400, sourceWidth: 595 },
      },
    ],
  },
  {
    id: 25,
    name: "AI Asset Generation",
    listIcon: { src: "/project-assets/ai-asset-generation/person-b-turnaround.webp", position: "right center" },
    listStack: ["GPT Image", "Higgsfield", "ChatGPT"],
    portfolioRank: 22,
    iconImage: "/project-assets/ai-asset-generation/train-scene-poster.webp",
    windowTheme: {
      accent: "#80532d",
      accentDark: "#ecc198",
      position: "center 42%",
      credit: "AI-generated location study created for this project.",
    },
    description: "Higgsfield research for a business idea about reliving memories through short, AI-generated stories.",
    projectType: "Generative Media Research",
    category: "personal",
    portfolioCategories: ["ai", "design"],
    date: "2026",
    role: "Creative Direction & AI Research",
    focusAreas: ["Character Design", "Visual Continuity", "Scene Direction", "Video Model Evaluation"],
    techStack: ["GPT Image Generation", "Higgsfield (multiple models)", "ChatGPT"],
    images: [{
      url: "/project-assets/ai-asset-generation/winter-corner.webp",
      caption: "Generated location reference for the first meeting on a snowy street.",
    }],
  },
];

function latestProjectYear(date) {
  return Math.max(0, ...(date?.match(/\b\d{4}\b/g) ?? []).map(Number));
}

export const rankedProjects = [...projects].sort((a, b) =>
  latestProjectYear(b.date) - latestProjectYear(a.date) ||
  (a.portfolioRank ?? Infinity) - (b.portfolioRank ?? Infinity));

export default projects;
