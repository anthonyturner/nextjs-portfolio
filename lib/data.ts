import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import type { Book, CaseStudy, Design, JobCertification, LearningVideo } from "./types";
 
// Project images - using Next.js public folder pattern
import agentSpeakImg from "@/public/images/agent-speak.svg";
import angularMasteryThumb from "@/public/images/certifications/angular-mastery-thumb.png";
import angularMasteryImg from "@/public/images/certifications/angular-mastery.png";
import mosThumb from "@/public/images/certifications/mos-thumb.svg";
import mosImg from "@/public/images/certifications/mos.svg";
import solidThumb from "@/public/images/certifications/solid-thumb.png";
import solidImg from "@/public/images/certifications/solid.png";
import crewBridgeImg from "@/public/images/crew-bridge.png";
import marvelRivalsAppThumb from "@/public/images/marvel-rivals-site-thumb.png";
import marvelRivalsAppImg from "@/public/images/marvel-rivals-site.png";
import corpcommentImg from "@/public/images/navy-project-main.jpg";
import reactMovieDatabaseAppImg from "@/public/images/react-movie-database.png";
import rivalsPulseBoardChromium from "@/public/images/rivals-pulse-board-chromium.jpg";
import rivalsPulseBoardDemoDesk from "@/public/images/rivals-pulse-board-demo-desk.jpg";
import rivalsPulseBoardDemoLive from "@/public/images/rivals-pulse-board-demo-live.jpg";
import rivalsPulseBoardDemoVictory from "@/public/images/rivals-pulse-board-demo-victory.jpg";
import rivalsPulseBoardEnclosure from "@/public/images/rivals-pulse-board-enclosure.webp";
import rivalsPulseBoardFocusNotes from "@/public/images/rivals-pulse-board-focus-notes.jpg";
import rivalsPulseBoardPiControlCentre from "@/public/images/rivals-pulse-board-pi-control-centre.jpg";
import rivalsPulseBoardPiDesktop from "@/public/images/rivals-pulse-board-pi-desktop.jpg";
import rivalsPulseBoardPulseGridStats from "@/public/images/rivals-pulse-board-pulse-grid-stats.jpg";
import rivalsPulseBoardQuickSettings from "@/public/images/rivals-pulse-board-quick-settings.jpg";
import rivalsPulseBoardSlimWhite from "@/public/images/rivals-pulse-board-slim-white.webp";
import rivalsPulseBoardSlimWhiteFront from "@/public/images/rivals-pulse-board-slim-white-front.webp";
import rivalsPulseBoardSlimWhitePorts from "@/public/images/rivals-pulse-board-slim-white-ports.webp";
import rivalsPulseBoardSlimWhiteRear from "@/public/images/rivals-pulse-board-slim-white-rear.webp";
import rivalsPulseBoardTabletHome from "@/public/images/rivals-pulse-board-tablet-home.jpg";
import rivalsPulseVoiceDemoPoster from "@/public/images/rivals-pulse-voice-demo-poster.jpg";
import rivalsPulseThumb from "@/public/images/rivals-pulse-thumb.jpg";
import rivalsPulseImg from "@/public/images/rivals-pulse.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Certifications",
    hash: "#certifications",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Design",
    hash: "#design",
  },
  {
    name: "Learning",
    hash: "#learning",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Applications Developer (Contract) - AppTech",
    location: "Norwalk, CT (Hybrid)",
    description:
      "Modernized Angular and .NET Framework applications to Angular 19 and .NET Core. Developed scalable ASP.NET Core APIs in C#, implemented reactive Angular features with RxJS and Signals, and integrated Azure DevOps CI/CD pipelines for automated delivery.",
    icon: React.createElement(FaReact),
    image: corpcommentImg,
    date: "Apr 2025 - Jun 2025",
  },
  {
    title: "Cloud Software Engineer - Constellation Software Engineering",
    location: "Remote",
    description:
      "Led architecture and modernization support for U.S. Navy reporting systems using .NET, SQL Server, and Azure. Delivered a public-facing Navy JAG platform with Django, Python, and Wagtail, while improving deployment reliability and database performance.",
    icon: React.createElement(FaReact),
    image: corpcommentImg,
    date: "Sep 2023 - Aug 2024",
  },
  {
    title: ".NET Software Developer - Ryan Specialties",
    location: "Rockhill, NY",
    description:
      "Modernized legacy .NET applications, improved maintainability and scalability, and collaborated with cross-functional teams to deliver robust enterprise software under aggressive timelines.",
    icon: React.createElement(CgWorkAlt),
    image: corpcommentImg,
    date: "Jan 2023 - Aug 2023",
  },
  {
    title: ".NET Software Developer - InfoEd Global",
    location: "Albany, NY",
    description:
      "Developed enterprise software with .NET Framework, Angular, JavaScript, SQL Server, Oracle, XML/XSD, and REST APIs. Optimized performance through refactoring and code reviews, and delivered integration features for enterprise data exchange.",
    icon: React.createElement(FaReact),
    image: corpcommentImg,
    date: "Nov 2018 - Nov 2022",
  },
  {
    title: "WordPress / PHP Developer - REV Design",
    location: "Remote",
    description:
      "Built and maintained custom WordPress websites and PHP applications, improving performance, security, and overall user experience for client-facing platforms.",
    icon: React.createElement(CgWorkAlt),
    image: corpcommentImg,
    date: "Dec 2017 - Nov 2018",
  },
  {
    title: ".NET Software Developer Intern - Precision Care Software",
    location: "New York",
    description:
      "Developed ASP.NET applications and SQL Server solutions, built responsive interfaces, and contributed to testing and code review workflows in a team environment.",
    icon: React.createElement(CgWorkAlt),
    image: corpcommentImg,
    date: "Apr 2015 - Apr 2016",
  },
  {
    title: "Bachelor's Degree in Computer Science",
    location: "SUNY New Paltz, NY",
    description:
      "Graduated with comprehensive foundation in algorithms, data structures, software engineering, database design, web applications, and design.",
    icon: React.createElement(LuGraduationCap),
    image: corpcommentImg,
    date: "2018",
  },
  {
    title: "Associate's Degree in Computer Science",
    location: "Ulster County Community College, NY",
    description:
      "Earned foundational knowledge in programming, computer systems, software development principles, web applications, and design.",
    icon: React.createElement(LuGraduationCap),
    image: corpcommentImg,
    date: "2014",
  },
] as const;

// GitHub account whose public repos are listed after the curated projects below.
export const githubProjectsOwner = "anthonyturner";

// Fallback project content. Entries with a `repo` are overlaid at request time
// with that repo's `.github/portfolio.json` and GitHub metadata (see lib/github-projects.ts).
export const projectsData = [
  {
    title: "Observatory",
    description:
      "An Angular dashboard that charts open pull requests, projects and coding agents as an animated space scene.",
    tags: ["Angular", "TypeScript", "Three.js", "WebGL", "Node.js", "Vercel", "AI-Assisted Development"],
    github: "https://github.com/anthonyturner/observatory",
    website: "https://observatory-nu-ten.vercel.app",
    repo: "anthonyturner/observatory",
    caseStudyUrl: "/case-studies/observatory",
  },
   {
    title: "Rivals Pulse Coach",
    description:
      "An Angular companion platform for hero learning, matchup strategy, positioning concepts, and guided practice for Marvel Rivals. Built with an AI-assisted workflow to accelerate feature planning, refactoring, and content iteration while maintaining a scalable component architecture.",
    tags: ["Angular", "TypeScript", "API Integration", "AI-Assisted Development", "Gaming", "Component Architecture"],
    imageUrl: marvelRivalsAppImg,
    thumbnailUrl: marvelRivalsAppThumb,
    github: "https://github.com/anthonyturner/rivals-pulse-web",
    website: "https://www.rivalspulse.com/",
    repo: "anthonyturner/rivals-pulse-web",
    caseStudyUrl: "/case-studies/rivals-pulse",
  },
  {
    title: "RivalsPulse Board",
    description:
      "An in-progress 12-player desk scoreboard with a Raspberry Pi 5, a widescreen touchscreen, and a slim matte-white enclosure concept designed for 3D printing.",
    tags: ["Computer Engineering", "Raspberry Pi 5", "Qt Quick / QML", "CAD", "3D Printing"],
    imageUrl: rivalsPulseBoardSlimWhiteFront,
    thumbnailUrl: rivalsPulseBoardSlimWhiteFront,
    imageAlt: "Front of the slim white enclosure concept with a cyan status light and the Focus and Notes screen",
    caseStudyUrl: "/case-studies/rivalspulse-board",
  },
  {
    title: "Rivals Pulse - Marvel Rivals Overwolf App (available soon on appstore)",
    description:
      "Designed and developed an Overwolf companion application with Angular and TypeScript for real-time gameplay insights, hero recommendations, and performance analytics. Integrated a hands-free voice assistant built on the ElevenLabs conversational AI and text-to-speech APIs, so the app can be asked for matchup, positioning, and hero questions mid-match and answer out loud without the player ever leaving the game. Applied SOLID architecture, reusable services, and AI-assisted development workflows to accelerate delivery and maintain code quality. Currently leading a performance refactor of the app's 12 Overwolf windows. Added a build check that blocks heavy code (such as the local database library) from every window's startup load, and mapped which window uses which service so each can start only what it needs. Regrouping ~90 service folders into deep modules with lint-enforced public entry points is under way. The per-window change is projected to cut eagerly started background services from 144 to about 53 (~63% fewer) and stop three windows from listening to game events at all. In-game memory and CPU measurements will follow once it ships.",
    tags: ["Angular", "TypeScript", "Overwolf API", "ElevenLabs API", "Conversational AI", "Voice Assistant", "Real-time Analytics", "RxJS", "SOLID Principles", "AI-Assisted Development"],
    imageUrl: rivalsPulseImg,
    thumbnailUrl: rivalsPulseThumb,
    videoUrl: "/videos/rivals-pulse-voice-demo.mp4",
    videoPosterUrl: rivalsPulseVoiceDemoPoster.src,
    videoCaption:
      "Unedited match capture of the voice assistant in use. Turn sound on - the assistant is heard rather than shown, so the spoken questions and its replies are the demo.",
    website: "https://www.overwolf.com/appstore",
    repo: "anthonyturner/rivals_pulse",
    caseStudyUrl: "/case-studies/rivals-pulse",
  },
  {
    title: "Agent Speak - Voice Plugin for AI Coding Agents",
    description:
      "A plugin I built that gives an AI coding agent a spoken handover: when a task finishes it says one short line naming what is done and what to do next, instead of narrating the whole response back at you. Built the speech pipeline on the ElevenLabs API with an offline Windows SAPI5 fallback, pausable playback, and a low-level keyboard hook that claims the media keys only while audio is actually playing. Prototyping this plugin is what shaped the ElevenLabs voice agent that now ships inside the Rivals Pulse app.",
    tags: ["Node.js", "ElevenLabs API", "Text-to-Speech", "Voice AI", "Windows APIs", "PowerShell", "Developer Tooling", "AI-Assisted Development"],
    imageUrl: agentSpeakImg,
    thumbnailUrl: agentSpeakImg,
    github: "https://github.com/anthonyturner/agent-speak",
    repo: "anthonyturner/agent-speak",
  },
  {
    title: "Crew Bridge - Observability for a Multi-Agent AI Dev Team",
    description:
      "I designed and run an AI agent team, and built tooling to supervise it. Crew Bridge is a Claude Code plugin that opens a panel beside the chat in VS Code and shows, in real time, which agent is building, reviewing or waiting on me. Each agent's animated SVG portrait doubles as its status light (Working, Idle, Needs you, Done), with a role badge, time on task, a ×N count for parallel runs and a toast when it finishes. It listens to Claude Code's agent-spawn, subagent-stop, prompt, end-of-turn and ask-the-user hook events, keeps crew state in a reactive store, and adds no AI tokens to a turn. The team builds my Rivals Pulse overlay and website: named team leads, developers, QA, a product manager, refinement and UX design, taking each change from scoped issue through a build in an isolated git worktree to a QA review against the acceptance criteria, merged only on a posted approval with passing checks. I designed the workflow, the crew, the requirements and the designs, and directed the build; the agents wrote the code.",
    tags: ["Agentic Workflows", "Multi-Agent Orchestration", "AI Developer Tooling", "Agent Observability", "Human-in-the-Loop", "IDE Extension", "Event-Driven UI", "Claude Code", "TypeScript", "SVG Animation"],
    imageUrl: crewBridgeImg,
    thumbnailUrl: crewBridgeImg,
  },
  {
    title: "U.S. Navy Application Modernization",
    description:
      "Stabilized and modernized a mission-critical Navy application by resolving legacy issues, improving reliability, and delivering improvements under aggressive schedules. Combined .NET, SQL Server, and cloud deployment practices with AI-assisted engineering for faster investigation and execution.",
    tags: [".NET", "SQL Server", "Azure", "Modernization", "Federal"],
    imageUrl: corpcommentImg,
    thumbnailUrl: corpcommentImg,
  },
  {
    title: "Turner Software & Design",
    description:
      "My business website for designing and building websites, web apps, mobile apps, and desktop software. It outlines my services and pricing and highlights recent projects.",
    tags: ["Web Development", "Mobile Apps", "Desktop Software"],
    website: "https://turner-software-design.vercel.app/",
  },
  {
    title: "React Movie Database",
    description:
      "A comprehensive movie discovery application built with React and integrated with The Movie Database (TMDb) API. Features include movie search, detailed information display, ratings, trailers, and user favorites. Implements responsive design, dynamic routing, and state management for seamless user experience.",
    tags: ["React", "JavaScript", "TMDb API", "CSS3", "REST APIs", "Responsive Design"],
    imageUrl: reactMovieDatabaseAppImg,
    thumbnailUrl: reactMovieDatabaseAppImg,
    github: "https://github.com/anthonybturner/ReactMovieDatabase",
    website: "https://react-movie-database-nine.vercel.app",
  }
] as const;

export const skillsData = [
  "AI-Assisted Software Engineering",
  "AI Prompt Engineering",
  "GitHub Copilot",
  "OpenAI Codex",
  "Claude Code",
  "ElevenLabs Voice AI",
  "Conversational AI Agents",
  "Text-to-Speech Integration",
  "CI/CD",
  "Azure",
  "Docker",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "TypeScript Generics",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "GitHub",
  "Tailwind",
  "GraphQL",
  "Express",
  "SQL Server",
  "PostgreSQL",
  "Oracle",
  "Python",
  "Django",
  "Wagtail",
  "Framer Motion",
  "C#",
  "C# Generics",
  ".NET 8",
  ".NET Framework",
  "ASP.NET Core",
  "Legacy ASP.NET",
  "OAuth2",
  "JWT",
  "PHP",
  "WordPress",
  "RxJS",
  "Angular Signals",
  "Azure DevOps",
  "Angular",
  "Azure SQL",
] as const;

export const certificationsData:JobCertification[] = [
   {
    title: "Angular Mastery Certification",
    description:
      "Successfully completed the course Angular - The Complete Guide (2025 Edition) on 01/10/2026 as taught by Maximilian Schwarzmüller on Udemy.",
    tags: ["Angular", "TypeScript", "RxJS", "SOLID Principles"],
    imageUrl: angularMasteryImg,
    thumbnailUrl: angularMasteryThumb,
    website: "https://www.udemy.com/course/the-complete-guide-to-angular-2",
    pdfUrl: "/documents/certifications/angular-mastery.pdf",
  },
    {
    title: "SOLID (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion Principles)",
    description:
      "Successfully completed the course SOLID Principles: Introducing Software Architecture & Design on 01/06/2026 as taught by George Sonora on Udemy.",
    tags: ["SOLID", "Java"],
    imageUrl: solidImg,
    thumbnailUrl: solidThumb,
    website: "https://www.udemy.com/course/solid-design",
    pdfUrl: "/documents/certifications/solid.pdf",
  },
  {
    title: "Microsoft Office Specialist",
    description:
      "Successfully completed the Microsoft Office Specialist certification to demonstrate proficiency in Microsoft Office applications including Word, Excel, Access, PowerPoint, and Outlook.",
    tags: ["Microsoft Office", "Excel", "Access", "Word", "PowerPoint"],
    imageUrl: mosImg,
    thumbnailUrl: mosThumb,
    website: "https://learn.microsoft.com/en-us/certifications/microsoft-office-specialist-master-certification/",
  },
] as const;

export const designData: Design = {
  heading: "Design foundations",
  intro:
    "As a WordPress developer at REV Design, I worked alongside a professional graphic designer who constantly critiqued my design and UI work. I also worked with the company's CEO, who taught me Adobe Photoshop and discussed design and projects with me. I have a keen eye for UI/UX, and these are the principles I bring to the interfaces I build.",
  practices: [
    {
      title: "Layout and visual hierarchy",
      description:
        "Composing pages with deliberate alignment, spacing and grouping, so related elements read together and the most important content draws the eye first.",
    },
    {
      title: "Semantic HTML",
      description:
        "Structuring markup with meaningful elements, landmarks and a logical heading outline, so the document makes sense to browsers, search engines and assistive technology before any styling is applied.",
    },
    {
      title: "Maintainable CSS",
      description:
        "Translating designs into precise, consistent CSS: a shared spacing and type scale, reusable styles and responsive layouts that hold up from phone to desktop.",
    },
    {
      title: "Color theory and contrast",
      description:
        "Applying color with intent: a restrained palette, accent colors that guide attention to key actions, and foreground and background pairings with enough contrast to stay legible.",
    },
    {
      title: "Typography",
      description:
        "Selecting and pairing typefaces, and tuning size, weight, line height and line length, to build a clear typographic hierarchy that is comfortable to read.",
    },
    {
      title: "Accessibility",
      description:
        "Designing for everyone from the start: sufficient color contrast, readable type, visible focus states and keyboard-friendly interactions, guided by WCAG.",
    },
  ],
};

export const codexWorkflowData = {
  sectionId: "codex-workflow",
  aboutLink: "See how I work with Codex",
  heading: "How I work with Codex",
  intro:
    "I’m developing a workflow that uses Codex and specialized agents to plan, design, build, and verify software. One lead chat owns the outcome from the first plan through implementation, quality checks, fixes, and review.",
  stages: [
    {
      title: "Scope the work",
      description: "The lead weighs scope, uncertainty, risk, and available checks before deciding what to delegate.",
    },
    {
      title: "Assign focused work",
      description: "Each agent gets a defined piece of work. Independent tasks can run in parallel, with one agent editing a given file at a time.",
    },
    {
      title: "Verify and review",
      description: "Agents pass along findings, attempted approaches, and check results. I require the relevant checks to pass before calling the work complete.",
    },
  ],
  selectionHeading: "Choosing the right agent",
  selection:
    "I use Luna for small, well-understood edits, Sol for everyday engineering, and Terra to review layouts and screenshots. Complex logic calls for a higher-effort investigation. I consider Astra when an investigation stalls, evidence conflicts, or the architecture is demanding. Routine work returns to economical defaults.",
  escalation:
    "Escalation depends on agent judgment and observable results. Some difficult tasks can still go unflagged. Permission failures, unavailable tools, network errors, and missing requirements each need their underlying blocker resolved.",
  assignmentsHeading: "Current model assignments",
  assignmentsIntro: "These are my current model and effort settings. They can evolve as I refine the workflow.",
  assignments: [
    { role: "Orchestrator / team lead", model: "GPT-6.2 Sol", effort: "Medium" },
    { role: "Developer", model: "GPT-6.2 Sol", effort: "Medium" },
    { role: "QA / code reviewer", model: "GPT-6.2 Sol", effort: "Medium" },
    { role: "UI designer / implementation", model: "GPT-6.2 Sol", effort: "Medium" },
    { role: "Visual QA", model: "GPT-6.1 Terra", effort: "Medium" },
    { role: "Small, clearly defined edits", model: "GPT-6 Luna", effort: "High" },
    { role: "Deeper investigation", model: "GPT-6.2 Sol", effort: "High" },
    { role: "Complex architecture/debugging", model: "GPT-6.2 Astra", effort: "High" },
  ],
  routing:
    "Codex can select subagents automatically where it supports that routing. Changing the model in the running lead chat may require manual selection.",
  status:
    "I’ve installed and syntax-checked this configuration. Automatic escalation has yet to be demonstrated on a real development task.",
} as const;

export const learningVideosData: readonly LearningVideo[] = [
  {
    title: "LIVE: Uncle Bob on Software Fundamentals in the Age of AI",
    channel: "Matt Pocock",
    youtubeId: "zcLPGC-tvgk",
    startSeconds: 698,
    description:
      "Robert C. Martin (Uncle Bob), author of Clean Code, talks with Matt Pocock about building software with AI coding agents. His point: agents are fast, but messy code trips them up much as it trips up people, so clean code, well-shaped modules and strong tests still matter, for the same reasons they always have.",
    keyIdeas: [
      "Agents thrash on messy code. Stack task on task without cleaning up and they start breaking one thing while fixing another, going in circles - the same wall humans hit.",
      "Rules in a long prompt are \"more like guidelines\": instructions get lost in the middle of a growing context window. Keep the prompt short and enforce quality with deterministic tools instead.",
      "Put agents in a loop with automated checks they must pass: CRAP scores (complexity weighed against test coverage), mutation testing, and rules for which modules may depend on which.",
      "Chain focused agents: a specifier writes acceptance tests and a written QA procedure, then a coder, a cleaner, a hardener running mutation tests, and a QA agent that turns the procedure into an executable script. It takes about an hour instead of five minutes, but it is still several times faster than a person, at higher quality.",
      "Give agents human values, not human disciplines: keep the quality bar, adjust thresholds to what agents handle well, but don't force strict test-driven development on them.",
      "He has given up on big up-front specs. Change is now cheap, so he is experimenting with building a story or two, reviewing the architecture, and iterating.",
      "Fundamentals still matter because software is enormously complex, and they are how we organize that complexity so both people and models can understand it.",
    ],
    howToApply: [
      "Keep CLAUDE.md or AGENTS.md short, and turn every rule you can into a linter, type check, test or CI gate the agent has to pass.",
      "Add a complexity and coverage check, and try a mutation-testing tool (such as Stryker for JavaScript and TypeScript) to find logic no test really covers.",
      "Write down which modules may import which, and check it automatically so the architecture can't drift.",
      "Split agent work into stages - implement, then clean up and review, then harden - each starting from a fresh context.",
      "Work in small increments and review the structure between them instead of handing an agent a long plan.",
      "Keep writing some code by hand and read the classic books, such as those by Tom DeMarco and Ed Yourdon, so you can recognize when an agent is struggling.",
    ],
    tags: ["Clean Code", "Software Craftsmanship", "AI-Assisted Development"],
  },
  {
    title: "A Philosophy of Software Design | John Ousterhout | Talks at Google",
    channel: "Talks at Google",
    youtubeId: "bmSAYlu0NcY",
    description:
      "Stanford professor John Ousterhout, whose systems include Tcl and Raft, argues that the most important idea in computer science is problem decomposition - splitting a complicated system into pieces you can build independently - and that it can be taught. He walks through the core ideas of his book and his Stanford design course.",
    keyIdeas: [
      "Classes should be deep: a small, simple interface hiding a lot of functionality. The interface is everything a caller has to know, side effects included, so shallow classes add cost without hiding much. The five-call Unix file API is his favorite example.",
      "Beware \"classitis\": lots of tiny classes because methods \"should be short.\" Length isn't the real problem; abstraction is. Make the common case simple.",
      "Define errors out of existence: change what an operation means so the error can't happen. Tcl's unset should simply have succeeded on a missing variable - throwing there was his own mistake; Unix lets you delete a file that is still open; a substring call could return the overlap instead of throwing.",
      "Still throw an exception when you truly can't do what the caller asked, such as a failed disk read. Part of design is deciding what matters.",
      "Working code isn't enough. Tactical programming - get it working, allow a few shortcuts - piles up into spaghetti through hundreds of small mistakes, and the \"tactical tornado\" who ships fast leaves a mess behind.",
      "Program strategically: aim for a great design, because most of the code you will write is in the future. Investing roughly 10-20% more time pays for itself, in his opinion (he has no hard data), within six months to a few years.",
    ],
    howToApply: [
      "Before adding a class or function, weigh its interface against what it hides; fold wrappers that only forward a call back into their caller.",
      "Design the interface first, and make the most common use the simplest one.",
      "Each time you reach for a throw, ask whether the operation could be redefined so the case is normal: idempotent deletes, clamped ranges, empty results.",
      "Spend about 10-20% of your time on design, and leave code a little better every time you touch it rather than making the smallest possible change.",
      "In code reviews, talk about design - shallow modules, complicated interfaces, too many exception handlers - not just style and bugs.",
    ],
    tags: ["Software Design", "Complexity", "Modular Design"],
  },
  {
    title: "AI Skills with Matt Pocock",
    channel: "The Pragmatic Engineer",
    youtubeId: "4DhcSPkEbwI",
    startSeconds: 150,
    description:
      "Matt Pocock, creator of Total TypeScript and of the widely used \"grill me\" skill for AI coding agents, explains how he plans, delegates and course-corrects with agents. His view: AI has largely eaten tactical programming, leaving us the strategic work, and the classic software engineering books turn out to hold the ideas that work best with agents.",
    keyIdeas: [
      "An agent can't read your mind. \"Grill me\" is a very small skill that tells the agent to interview you relentlessly, so it learns what you value and what is in and out of scope before it writes code.",
      "The more context an agent holds, the worse it performs (Dex Horthy's \"smart zone\" and \"dumb zone\"). So he turns a grilling session into a spec that says where the work ends, splits it into tickets of one session each, and runs an implementer loop over them while he is away from the keyboard.",
      "Match planning to the work: a small change you can check afterward needs no grilling, work that fits one session gets \"grill me\", and work spanning many sessions gets his Wayfinder skill - a map of decisions with a fog of war that each grilling, prototype or research ticket clears.",
      "Cheap prototypes are what keep up-front planning from becoming waterfall: build three or four versions, pick a favorite and iterate before writing the spec.",
      "\"Leading words\" steer agents. Terms like \"tracer bullets\" from The Pragmatic Programmer, \"deep modules\" from A Philosophy of Software Design, and \"vertical slices\" are in the model's priors. He reached for them because agents kept building the whole database layer before the app on top of it, and once he used them, the agent repeated them in its own reasoning.",
      "Build a shared domain language with the agent, Eric Evans's ubiquitous language from Domain-Driven Design. Once you both say \"materialization cascade\", you can describe a change in far fewer words.",
      "Memento-driven development: an agent starts every session with no memory, so it can't learn to work around a bad codebase the way a person does. Optimize the code for a newcomer - which is what software fundamentals have always aimed at.",
      "He has mixed feelings about test-driven development for agents. It suits small human working memory, which agents don't share, but agents do need feedback loops, so he asks for proof that a change works and watches for tautological tests that just restate the code. He still recommends it for the confidence it gives people.",
    ],
    howToApply: [
      "Before a large or hard-to-reverse change, have the agent interview you until the scope and tricky decisions are settled; skip that for a quick fix you can review afterward.",
      "Write the decisions down as a spec, then split it into tickets small enough for one fresh session each.",
      "Ask for a thin tracer bullet through every layer first, and name the concepts you want (\"vertical slice\", \"deep module\") in prompts and skills.",
      "Keep a glossary of domain terms, and use the same names in conversation and in the code.",
      "Ask for evidence that a change works, such as a test that fails without it, and have a review agent reject tests that only restate the implementation.",
      "Schedule regular codebase care - he runs an architecture-improvement skill every morning and turns its proposals into tickets - and treat yourself as your agents' platform team.",
      "Read his three picks: The Pragmatic Programmer, A Philosophy of Software Design, and the first few chapters of Domain-Driven Design.",
    ],
    tags: ["AI-Assisted Development", "Agent Workflows", "Software Fundamentals"],
  },
];

export const booksData: readonly Book[] = [
  {
    title: "The Pragmatic Programmer, 20th Anniversary Edition",
    authors: ["David Thomas", "Andrew Hunt"],
    status: "reading",
    url: "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/",
  },
];

export const voiceAssistantData = {
  privacyNotice:
    "The voice assistant uses your microphone, and ElevenLabs processes the audio of the conversation.",
} as const;

// Figures come from the Observatory and pr-starmap repos (gh and git); keep them as written.
// pr-starmap is private and archived, so it is named but never linked.
const observatoryCaseStudy: CaseStudy = {
  slug: "observatory",
  title: "Migrating an AI-built prototype into a production Angular app, with AI",
  byline: "Anthony Turner · September 2026",
  projectName: "Observatory",
  metaDescription:
    "How Anthony Turner directed AI agents to migrate a prototype of 16,288 lines of single-file HTML into a tested, production Angular app in five days: 105 merged pull requests and about 1,500 automated tests.",
  links: [
    { label: "Source on GitHub", href: "https://github.com/anthonyturner/observatory", kind: "github" },
    { label: "Live preview", href: "https://observatory-nu-ten.vercel.app", kind: "website" },
  ],
  socialImage: {
    url: "https://observatory-nu-ten.vercel.app/portfolio/observatory-poster.jpg",
    width: 1280,
    height: 720,
    alt: "The Observatory home screen",
  },
  summary:
    "I built a developer dashboard, pr-starmap, fast with AI coding agents. In three days it worked, but it had become three single-file HTML pages of 2,300 to 7,100 lines each: hard to test, hard to change, and impossible to hand to anyone. Rather than keep patching it, I planned a rebuild in Angular and directed AI agents (Claude Code) through it under an engineering process I set up: every change started as a GitHub issue, went through a pull request with tests and a written review, and was merged only once verified. In five days the new app, Observatory, replaced every feature of the old one. It ended with 105 merged pull requests, about 1,500 automated tests, and a clean shutdown of the original.",
  builtWith: [
    "Angular 22",
    "Strict TypeScript",
    "Angular CDK",
    "Three.js (WebGL)",
    "Node.js API",
    "Vitest",
    "Vercel",
    "Upstash Redis",
    "GitHub OAuth",
    "Claude Code",
  ],
  stats: [
    { value: "16,288", label: "lines of single-file HTML replaced" },
    { value: "105", label: "merged pull requests" },
    { value: "~1,500", label: "automated tests" },
    { value: "5 days", label: "to replace every feature of the old app" },
  ],
  video: {
    src: "https://observatory-nu-ten.vercel.app/portfolio/observatory-demo.mp4",
    poster: "https://observatory-nu-ten.vercel.app/portfolio/observatory-poster.jpg",
    caption:
      "A silent walkthrough of the live preview: sound and motion toggles, the star trails, the news feed, the orrery and one project's star map views.",
  },
  sections: [
    {
      heading: "The problem",
      blocks: [
        {
          kind: "paragraph",
          text: "pr-starmap ranks a developer's open pull requests \"blocked first\" and draws them as an animated star map, with a 3D \"orrery\" of every project and a voice assistant on the home page. Built quickly with AI, it grew into:",
        },
        {
          kind: "list",
          items: [
            {
              lead: "16,288 lines in three HTML files:",
              text: "7,091 (star map), 6,860 (home) and 2,337 (orrery), with the logic, styles and 3D code all in one file each.",
            },
            {
              lead: "No build, no types and no unit tests",
              text: "on the pages. Every change risked breaking something unrelated.",
            },
            {
              lead: "A delivery model that capped it:",
              text: "a Claude Code plugin that published snapshots as static pages, which couldn't reach GitHub live.",
            },
          ],
        },
        {
          kind: "paragraph",
          text: "It proved the idea. It was not something I would show an employer or keep extending.",
        },
      ],
    },
    {
      heading: "The decision: rebuild alongside, don't rewrite in place",
      blocks: [
        { kind: "paragraph", text: "I chose a strangler-style migration:" },
        {
          kind: "list",
          items: [
            {
              lead: "Keep the old app running.",
              text: "pr-starmap kept working while Observatory replaced it piece by piece.",
            },
            { lead: "Small pieces.", text: "Each step was sized at 30 to 90 minutes of work, one pull request each." },
            {
              lead: "A fixed order.",
              text: "Theme and shell first, then the home page's panels, the 3D core, live data, the orrery, the star map, and finally the voice assistant.",
            },
            {
              lead: "A hard independence rule.",
              text: "Observatory could never depend on pr-starmap at runtime, so the old one could be deleted at the end.",
            },
          ],
        },
      ],
    },
    {
      heading: "How I directed the AI: process over prompts",
      blocks: [
        {
          kind: "paragraph",
          text: "The work was done by AI agents. The speed and quality came from the rules I set around them.",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Every change was tracked.",
              text: "Each change started as a GitHub issue with acceptance criteria, got its own branch and pull request, and was merged with a merge commit. That's 102 issues and 105 pull requests, all readable in the repo.",
            },
            {
              lead: "Written standards the agents follow.",
              text: "An AGENTS.md routes each agent to the rules it needs: SOLID and Clean Code, comment style, how to verify a change, and six Architecture Decision Records. One ADR keeps the AI assistant local-only for security; another records which tasks may run on the machine at all.",
            },
            {
              lead: "An honest review on every pull request.",
              text: "Each PR description has a Verified section and a Not verified section, and each gets a posted review before merge. When the evidence was weak, the PR said so.",
            },
            {
              lead: "Parallel agents without collisions.",
              text: "Several AI sessions worked on the repo at once, each in its own git worktree, so no two ever shared a checkout.",
            },
            {
              lead: "Faithful ports.",
              text: "For the visuals I required function-for-function ports of the original drawing code, including matching random seeds, so the new app looks the same rather than \"inspired by\".",
            },
          ],
        },
      ],
    },
    {
      heading: "How the work was verified",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "Automated tests:",
              text: "936 front-end tests (Vitest) and 583 API tests (Node's test runner), across 197 and 102 test files. Lint, strict type-checking and formatting ran on every change.",
            },
            {
              lead: "Real screenshots:",
              text: "for visual work the agent ran the app and captured headless-Chrome screenshots, including WebGL through a software renderer. Two real bugs surfaced this way: an overlay hidden behind the 3D canvas, and a toolbar running off narrow screens.",
            },
            {
              lead: "A final gap audit:",
              text: "before calling the migration done, a separate AI agent compared both codebases feature by feature. It found about 45 features fully ported and a short list missing. It also showed that several of my own progress notes were wrong: some things I'd noted as missing were already built. Lesson: verify against the code, not the notes.",
            },
          ],
        },
      ],
    },
    {
      heading: "What got built",
      blocks: [
        {
          kind: "table",
          columns: ["Area", "In Observatory"],
          rows: [
            [
              "Architecture",
              "104 Angular components, about 34,500 lines of app TypeScript, plus a 13,000-line Node API of its own",
            ],
            [
              "Live data",
              "GitHub through gh locally, or a server token when hosted. Refresh forces a fresh read instead of a cached one.",
            ],
            [
              "3D",
              "A WebGL core and a Three.js orrery with custom shaders (lit planets, ring shadows, a ray-marched corona, bloom). Both load lazily, and a 2D fallback takes over if WebGL fails.",
            ],
            [
              "Voice assistant",
              "Speech-to-text (ElevenLabs Scribe, with in-browser Whisper as fallback) and replies read aloud. The assistant runs on Claude Code and can look up projects, pull requests and usage.",
            ],
            [
              "Hosting",
              "Deployed on Vercel with GitHub sign-in, an allowlist, a read-only public preview, and Upstash Redis for stored data",
            ],
            ["Terminal", "A command-line review queue sharing triage with the web app"],
          ],
        },
      ],
    },
    {
      heading: "Retiring the old app",
      blocks: [
        { kind: "paragraph", text: "Finishing a migration means turning the old thing off cleanly:" },
        {
          kind: "list",
          items: [
            {
              lead: "Data carried over:",
              text: "usage history and 128 recorded agent handoffs were imported into Observatory.",
            },
            {
              lead: "Unhooked:",
              text: "the old plugin was uninstalled and its status-line hook removed, after checking that Observatory's replacements were already live.",
            },
            {
              lead: "Archived, not deleted:",
              text: "the old repository was archived on GitHub, read-only with its history kept.",
            },
            {
              lead: "Nothing lost locally:",
              text: "before the local copies were removed, every folder was checked for uncommitted work. Two unsaved files and two old experiments were saved first.",
            },
          ],
        },
      ],
    },
    {
      heading: "Mistakes, and what I took from them",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "A PR merged with a formatting warning.",
              text: "I fixed it in a follow-up and corrected the original PR's record instead of hiding it.",
            },
            {
              lead: "Documentation drift.",
              text: "The README still described the assistant's old AI provider after it had changed. The fix was a deliberate \"is the README still true?\" pass.",
            },
            {
              lead: "Notes aren't the source of truth.",
              text: "The gap audit showed several progress notes were wrong. Checking against the code is what made the final list trustworthy.",
            },
          ],
        },
      ],
    },
    {
      heading: "What this shows",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "Directing AI as an engineer.",
              text: "The agents wrote the code; I set the architecture, the order of work, the standards and the definition of done, and they held across 105 pull requests.",
            },
            {
              lead: "Modernising legacy code safely.",
              text: "Old and new ran side by side, the move happened in small verified steps, the data was migrated, and the old system was shut down cleanly.",
            },
            {
              lead: "Frontend depth:",
              text: "Angular with strict TypeScript, component architecture, WebGL and Three.js, accessibility (keyboard paths, screen-reader labels, reduced-motion support), and responsive layout.",
            },
            { lead: "Honest delivery:", text: "every change says what was verified and what wasn't." },
          ],
        },
      ],
    },
  ],
  timeline:
    "pr-starmap started 22 Sep 2026. Observatory's first PR merged 25 Sep, feature parity arrived 29 Sep, and pr-starmap was archived 29 Sep.",
};

const rivalsPulseBoardDemo = {
  kind: "video",
  title: "RivalsPulse Board Pulse Grid prototype",
  src: "/videos/rivals-pulse-board-pulse-grid-demo.mp4",
  poster: "/images/rivals-pulse-board-demo-live.jpg",
  caption: "Silent, 30-second prototype demo with sample match data. The display starts up, connects, and waits for a match. At 2–1, the 12-player scoreboard updates Nova’s stats. In Pulse Grid’s My Stats view, a cyan pulse animates behind Nova’s hero portrait. The main grid groups 15 knockouts, 4 deaths, 7 assists, and 2,180 damage blocked. Below it are 9 final hits, 11,460 damage dealt, and 54% accuracy. The board shows a 3–1 victory, then the camera pulls back to show the display beneath a monitor.",
} as const;

const rivalsPulseBoardMyStats = {
  kind: "image",
  image: {
    src: rivalsPulseBoardPulseGridStats,
    alt: "Pulse Grid My Stats on the Board display, with Nova’s hero portrait beside the grouped match stats",
    caption: "Pulse Grid’s My Stats view groups knockouts, deaths, assists, and damage blocked. A second row shows final hits, damage dealt, and accuracy. The prototype uses sample match data.",
  },
} as const;

const rivalsPulseBoardSocialImage = {
  url: "/images/rivals-pulse-board-demo-social.jpg",
  width: 1200,
  height: 630,
  alt: "RivalsPulse Board concept on a desk beneath a monitor, displaying sample match results",
} as const;

// Figures come from git and gh for anthonyturner/rivals_pulse (desktop app) and
// anthonyturner/rivals-pulse-web (web app), as of 30 Sep 2026. The desktop repo is
// private: cite counts, dates and features only, never its code, and never link it.
const rivalsPulseCaseStudy: CaseStudy = {
  slug: "rivals-pulse",
  title: "A real-time game overlay with a voice assistant, and the web app that feeds it",
  byline: "Anthony Turner · September 2026",
  projectName: "Rivals Pulse",
  metaDescription:
    "How Anthony Turner built Rivals Pulse: an Overwolf overlay for Marvel Rivals with a voice assistant grounded in live match data, and the Angular web app that serves its data. 261 merged pull requests and about 1,910 automated tests on the desktop app.",
  links: [
    { label: "Web app: rivalspulse.com", href: "https://rivalspulse.com", kind: "website" },
    { label: "Web app source on GitHub", href: "https://github.com/anthonyturner/rivals-pulse-web", kind: "github" },
  ],
  socialImage: rivalsPulseBoardSocialImage,
  summary:
    "Rivals Pulse is a companion for the game Marvel Rivals, in two parts. The desktop app runs inside the game through Overwolf: it reads live match events and draws a heads-up display of rosters, stats and match state, and a voice assistant answers questions out loud mid-match without the player leaving the game. The web app at rivalspulse.com is a coaching site with hero guides, counters, a team builder and meta reports, and it doubles as the data service the desktop app reads from. I built both on my own, directing AI coding agents through tracked issues, pull requests and reviews: 261 merged pull requests and about 1,910 automated tests on the desktop app, and 85 production releases of the web app.",
  builtWith: [
    "Angular 21 / 20",
    "TypeScript",
    "Signals + RxJS",
    "Overwolf ODK",
    "ElevenLabs Conversational AI",
    "Supabase",
    "IndexedDB",
    "Turso (libSQL)",
    "Vercel",
    "Jasmine + Karma",
  ],
  stats: [
    { value: "261", label: "merged pull requests on the desktop app" },
    { value: "~1,910", label: "automated tests on the desktop app" },
    { value: "16", label: "Overwolf windows: a dashboard and 15 overlays" },
    { value: "85", label: "production releases of the web app" },
  ],
  sections: [
    {
      heading: "RivalsPulse Board concept",
      blocks: [
        {
          kind: "paragraph",
          text: "I’m exploring a dedicated desk display for the Rivals Pulse scoreboard. This concept animation uses sample match data to show how the board could present an in-match update, personal stats, and the final result.",
        },
        rivalsPulseBoardDemo,
        {
          kind: "image",
          image: {
            src: rivalsPulseBoardDemoLive,
            alt: "Board concept showing two six-player rosters with hero portraits and Nova highlighted",
            caption: "In-match update. The sample scoreboard shows a 2–1 lead and keeps the player’s row easy to find.",
          },
        },
        rivalsPulseBoardMyStats,
        {
          kind: "image",
          image: {
            src: rivalsPulseBoardDemoVictory,
            alt: "Match Results screen labeled Victory with a 3–1 score and final stats for both teams",
            caption: "Victory. The sample results return to a two-team comparison after the match.",
          },
        },
        {
          kind: "image",
          image: {
            src: rivalsPulseBoardDemoDesk,
            alt: "Rendered scoreboard beneath a desktop monitor, behind a keyboard",
            caption: "Desk concept. The final shot shows the intended placement of the display.",
          },
        },
      ],
    },
    {
      heading: "The product",
      blocks: [
        {
          kind: "paragraph",
          text: "Players of a fast team shooter have seconds to make decisions and no time to alt-tab to a wiki. Rivals Pulse puts the information where the player already is:",
        },
        {
          kind: "list",
          items: [
            {
              lead: "In the game:",
              text: "a match bar, a live stats bar, ally and enemy rosters with a top-performer badge, last-match rosters carried into hero select, a session win/loss record and an end-of-match summary.",
            },
            {
              lead: "Out loud:",
              text: "a hotkey-activated voice assistant with on-screen subtitles and a spoken end-of-match wrap-up.",
            },
            {
              lead: "On the desktop:",
              text: "match history, hero stats and insight charts, hero lookup, counter search, a ban list, a glossary of game slang, and per-widget settings.",
            },
            {
              lead: "On the web:",
              text: "about 24 pages of coaching: a hero encyclopedia, hero and strategist guides, positioning guides, counters with a planner for dive compositions, a team builder, a tier list, season win-rate reports and live player-count stats.",
            },
          ],
        },
      ],
    },
    {
      heading: "Architecture: two apps, one data flow",
      blocks: [
        {
          kind: "table",
          columns: ["Part", "How it works"],
          rows: [
            [
              "Desktop app",
              "Angular 21 on Overwolf, with standalone components, signals and OnPush change detection. 96 components and 76 services across 16 windows and 19 hotkeys, fed by Overwolf's game events for live match, roster and scene data.",
            ],
            [
              "Local-first data",
              "An IndexedDB cache is reconciled with Supabase Postgres (row-level security), so match history stays visible when a stats provider is down.",
            ],
            [
              "Backend functions",
              "Supabase Edge Functions sync match and hero history from third-party stats providers and issue short-lived voice sessions.",
            ],
            [
              "Web app",
              "Angular 20 (zoneless) on Vercel with 13 serverless functions over a Turso database. It also serves heroes, the glossary and the tier list to the desktop app.",
            ],
            [
              "Fresh data without redeploys",
              "Scheduled jobs refresh game stats hourly, the tier list every six hours and the news daily. A nightly workflow adds new heroes to the database and opens a pull request for their portraits.",
            ],
          ],
        },
      ],
    },
    {
      heading: "A voice assistant grounded in live match data",
      blocks: [
        {
          kind: "paragraph",
          text: "The assistant runs on ElevenLabs Conversational AI over WebRTC. The design choices are what make it useful in a match rather than a demo:",
        },
        {
          kind: "list",
          items: [
            {
              lead: "Answers come from the app, not the model's memory.",
              text: "The agent calls eight tools that wrap the app's own services (counters, glossary, team composition, player stats, player comparison, hero guides, session record and match info), so it answers from the live match.",
            },
            {
              lead: "Latency against cost.",
              text: "A toggle hotkey opens the session, and it closes after 15 seconds of silence, with a hard cap on session length, balancing connection time against per-minute billing. It is off by default.",
            },
            {
              lead: "Secured sessions.",
              text: "Short-lived session tokens are minted by a backend function and rate-limited, so no API key ships in the app.",
            },
            {
              lead: "Platform rules first.",
              text: "The overlay treats other players' data conservatively, following the publisher's rules for overlays as the project understands them. That approach is written down once as a decision record and enforced in what the assistant will answer.",
            },
          ],
        },
        {
          kind: "video",
          title: "Rivals Pulse voice assistant",
          src: "/videos/rivals-pulse-voice-demo.mp4",
          poster: "/images/rivals-pulse-voice-demo-poster.jpg",
          caption: "Unedited match capture of the voice assistant in use. Turn sound on: the assistant is heard rather than shown, so the spoken questions and its replies are the demo.",
        },
      ],
    },
    {
      heading: "Hard problems in a real-time overlay",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "Out-of-memory crashes mid-match.",
              text: "Every game-event update started a new timer, and full event dumps were logged in every window. One timer per player and debug-only logging fixed it.",
            },
            {
              lead: "Wasted re-renders in teamfights.",
              text: "The stats bar rebuilt its DOM on every event tick. Signal equality checks, stable tracking keys and OnPush change detection stopped it.",
            },
            {
              lead: "Noisy game state.",
              text: "The game's scene flag flips between match and lobby for minutes after a match, which made the display flicker. It is now debounced once, at the source, instead of in every consumer.",
            },
            {
              lead: "Events that arrive in either order.",
              text: "Match start and a new match ID race each other, and carrying the last match's roster into hero select failed about three times in four. It now opens on whichever signal arrives first.",
            },
            {
              lead: "A stale season on the web app.",
              text: "A news parser matched the wrong headline and fell back to a hard-coded season. The fix scans every headline for the highest season and adds a regression test.",
            },
          ],
        },
      ],
    },
    {
      heading: "How I directed the AI",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "Issue-first, from July 2026.",
              text: "Since July, changes on the desktop app go from issue to branch, pull request, review and merge: 335 issues and 261 merged pull requests.",
            },
            {
              lead: "Written rules for the agents.",
              text: "A written agent guide, role definitions for product, refinement, UX, engineering and QA agents, and nine Architecture Decision Records.",
            },
            {
              lead: "Visible AI authorship.",
              text: "192 of the desktop app's 386 commits on main (about half) carry an AI co-author trailer, so the history shows which work was agent-written.",
            },
            {
              lead: "Guard rails in the tooling.",
              text: "Strict TypeScript with strict template checks, ESLint, conventional commits enforced by a commit hook, and lint on every commit.",
            },
            {
              lead: "Tests that match the code.",
              text: "The desktop app has about 33,000 lines of tests alongside about 35,400 lines of app code.",
            },
          ],
        },
      ],
    },
    {
      heading: "Mistakes along the way",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "A bad merge broke the build.",
              text: "A bad merge once left a stray brace and dropped a fix on main, breaking the build. A follow-up restored both.",
            },
            {
              lead: "Widgets built, then cut.",
              text: "Four HUD widgets and their services were built, then removed to reduce clutter.",
            },
            {
              lead: "Uneven test coverage.",
              text: "The web app has 30 tests against the desktop app's 1,910. Its stale-season fix added a regression test.",
            },
          ],
        },
      ],
    },
    {
      heading: "What this shows",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "Real-time front-end engineering:",
              text: "performance and correctness under a constant stream of game events, across 16 windows.",
            },
            {
              lead: "Practical AI integration:",
              text: "a voice agent that uses the app's own data through tools, with cost, security and platform rules designed in.",
            },
            {
              lead: "Full-stack delivery:",
              text: "Angular on the desktop and the web, Supabase and Turso data, serverless functions and scheduled data pipelines.",
            },
            {
              lead: "Directing AI with discipline:",
              text: "hundreds of tracked changes through pull requests, with decisions written down.",
            },
          ],
        },
      ],
    },
  ],
  timeline:
    "The desktop app's first commit was 25 Nov 2025. The web app started 4 Jun 2026 and first reached production on 15 Jun. The issue-first workflow began 16 Jul, the web app took the Rivals Pulse name on 30 Jul, and the voice assistant merged 22 Sep. The desktop app is at version 1.0 and not yet released on the Overwolf store.",
};

const rivalsPulseBoardCaseStudy: CaseStudy = {
  slug: "rivalspulse-board",
  title: "Designing a touchscreen scoreboard for RivalsPulse",
  byline: "Anthony Turner · Hardware project in progress",
  projectName: "RivalsPulse Board",
  metaDescription:
    "An in-progress computer engineering case study by Anthony Turner on designing a Raspberry Pi touchscreen scoreboard, a 3D-printed enclosure, and a USB match-data connection.",
  summary:
    "I’m designing a dedicated desk display for the RivalsPulse match scoreboard so players can glance at both teams while keeping the game on their main monitor. I selected the display and computer, worked through power and data connections, and prepared enclosure and interface-animation briefs. The design now needs a bench prototype to check that the electronics, software, and printed parts work together.",
  links: [
    { label: "RivalsPulse software", href: "https://rivalspulse.com/", kind: "website" },
    { label: "Waveshare 12.3-inch touchscreen listing", href: "https://www.ebay.com/itm/267300254614", kind: "website" },
  ],
  socialImage: {
    url: "/images/rivals-pulse-board-slim-white-social.jpg",
    width: 1200,
    height: 630,
    alt: "Front, rear, and port views of the slim white RivalsPulse Board enclosure concept",
  },
  builtWith: ["Raspberry Pi 5", "DSI touchscreen", "Raspberry Pi OS", "Qt Quick / QML", "CAD", "PETG"],
  technologiesLabel: "Selected and planned technologies",
  stats: [
    { value: "12.3″", label: "Waveshare touchscreen" },
    { value: "1920 × 720", label: "display resolution" },
    { value: "12", label: "players in one view" },
    { value: "4 GB", label: "Pi 5 prototype baseline" },
  ],
  cover: {
    src: rivalsPulseBoardSlimWhite,
    alt: "Slim white Board concept with a small cyan light above the display, a fold-flat stand, and engraved marks beside the ports",
    caption: "Slim matte-white enclosure concept. Status light behavior, port placement, and physical fit still need bench verification.",
  },
  sections: [
    {
      heading: "RivalsPulse Board concept demo",
      blocks: [
        {
          ...rivalsPulseBoardDemo,
          caption: `${rivalsPulseBoardDemo.caption} The footage shows an earlier enclosure concept.`,
        },
        rivalsPulseBoardMyStats,
      ],
    },
    {
      heading: "Using the Pi beyond matches",
      blocks: [
        {
          kind: "paragraph",
          text: "I tested the Pulse Grid Qt Quick prototype with sample match data. These walkthroughs use an earlier enclosure concept to explore what else the touchscreen could do. Switching between the Board and Raspberry Pi OS still needs implementation and on-device testing.",
        },
        {
          kind: "video",
          title: "RivalsPulse Board browser and Pi desktop concept",
          src: "/videos/rivals-pulse-board-browser-desktop.mp4",
          poster: "/images/rivals-pulse-board-chromium.jpg",
          caption: "Silent concept walkthrough. In the proposed flow, Browser opens Chromium for public RivalsPulse pages and web research. Show Pi Desktop brings up Raspberry Pi OS, where Control Centre provides system settings. Return to Board brings the match interface back into view.",
        },
        {
          kind: "image",
          image: {
            src: rivalsPulseBoardPiDesktop,
            alt: "Raspberry Pi OS desktop displayed inside a RivalsPulse Board concept render",
            caption: "The Raspberry Pi desktop shown at the Board’s widescreen aspect ratio.",
          },
        },
        {
          kind: "credit",
          href: "https://www.raspberrypi.com/news/an-updated-look-for-the-raspberry-pi-desktop/",
          label: "Raspberry Pi desktop and Control Centre screenshots from Raspberry Pi",
        },
        {
          kind: "video",
          title: "RivalsPulse Board tablet concept",
          src: "/videos/rivals-pulse-board-tablet-concept.mp4",
          poster: "/images/rivals-pulse-board-tablet-home.jpg",
          caption: "Silent concept walkthrough. Tablet Home gives the Board a place to start between matches. Focus and Notes explores a timer and local notes, and Quick Settings gives common controls a place within reach.",
        },
        {
          kind: "image",
          image: {
            src: rivalsPulseBoardFocusNotes,
            alt: "Focus timer and local notes side by side on the Board’s touchscreen concept",
            caption: "The Focus and Notes concept puts a timer and notes together for use between matches.",
          },
        },
        {
          kind: "gallery",
          label: "View more Board concept screens",
          images: [
            {
              src: rivalsPulseBoardChromium,
              alt: "Chromium showing the RivalsPulse website in the Board display concept",
              caption: "Chromium on the Board with the public RivalsPulse website.",
            },
            {
              src: rivalsPulseBoardPiControlCentre,
              alt: "Raspberry Pi OS Control Centre shown on the Board display concept",
              caption: "Control Centre provides access to Raspberry Pi OS settings in the proposed desktop flow.",
            },
            {
              src: rivalsPulseBoardTabletHome,
              alt: "Tablet Home concept screen with shortcuts on the RivalsPulse Board display",
              caption: "Tablet Home groups the proposed shortcuts in one view.",
            },
            {
              src: rivalsPulseBoardQuickSettings,
              alt: "Quick Settings controls on the RivalsPulse Board tablet concept screen",
              caption: "Quick Settings puts frequently used controls within reach.",
            },
          ],
        },
      ],
    },
    {
      heading: "Choosing the electronics",
      blocks: [
        {
          kind: "paragraph",
          text: "I chose the Waveshare 12.3-DSI-TOUCH-A touch display because its 8:3 landscape format makes room for two six-player tables while keeping the case low. The Raspberry Pi 5 mounts behind the display at the factory M2.5 mounting points. A Display Serial Interface (DSI) ribbon carries video from the Pi to the screen, and the included GPIO power lead supplies the display from the Pi. The prototype plan uses a 27 W USB-C supply, a Pi Active Cooler and a microSD boot card.",
        },
      ],
    },
    {
      heading: "From match data to the touchscreen",
      blocks: [
        {
          kind: "flow",
          label: "Planned match-data path",
          steps: [
            { heading: "Windows + Overwolf", text: "The RivalsPulse companion reads the available match stats and prepares a full scoreboard update." },
            { heading: "USB serial to the Pi", text: "A planned USB serial link carries scoreboard data. The Pi has a separate USB-C power supply for the prototype." },
            { heading: "Qt Quick over DSI", text: "The Pi renders the interface locally and drives the widescreen touchscreen over its DSI ribbon." },
          ],
        },
        {
          kind: "paragraph",
          text: "I implemented and tested the Pulse Grid My Stats view in Qt Quick with sample match data. The planned app starts full-screen on 64-bit Raspberry Pi OS, shows connection status, then waits for a match or runs the demo. During a match, the display can switch between the 12-player scoreboard and My Stats before showing final results. On reconnect, the plan is to send the full scoreboard first so the display can recover a missed update. The live hardware and USB data link still need bench verification.",
        },
      ],
    },
    {
      heading: "Making the parts",
      blocks: [
        {
          kind: "gallery",
          label: "View the rear and port details",
          images: [
            {
              src: rivalsPulseBoardSlimWhiteRear,
              alt: "Rear angle of the slim white enclosure with an open stand and a small pulse mark below the vents",
              caption: "The rear concept shows the fold-flat stand and the pulse mark beneath the vents.",
            },
            {
              src: rivalsPulseBoardSlimWhitePorts,
              alt: "Close-up of three ports with engraved controller, PC, and power marks",
              caption: "Proposed port placement with engraved controller, PC, and power marks.",
            },
          ],
        },
        {
          kind: "image",
          image: {
            src: rivalsPulseBoardEnclosure,
            alt: "Rear enclosure plan showing a Pi on factory fixings, cover rails, display connectors, a vent and microSD hatch",
            caption: "Earlier rear assembly drawing. The Pi mounts to the display. Printed rails support the removable, vented cover.",
          },
        },
        {
          kind: "list",
          ordered: true,
          items: [
            {
              lead: "Measure the assembled parts.",
              text: "Use the Waveshare and Pi drawings for the front glass and screw locations. Check how much depth the cooler, plugs and DSI ribbon need, plus the reach to the power button and microSD slot.",
            },
            {
              lead: "Model the enclosure around those measurements.",
              text: "Plan a frame that keeps pressure off the glass, a stand braced to the frame, and a vented rear cover that comes off for service. Group the port openings around the actual cable path and leave access to the microSD without removing the display.",
            },
            {
              lead: "Split the PETG parts to fit the printer.",
              text: "The display glass is 322.63 mm wide, so the planned frame and cover use keyed sections sized for the Neptune 4 Plus’s 320 mm bed. Start with a small bezel corner and test pieces for the screw boss and port cutout before printing the full case.",
            },
          ],
        },
      ],
    },
    {
      heading: "How I’ll verify the prototype",
      blocks: [
        {
          kind: "list",
          items: [
            { lead: "Electronics.", text: "Check touch at the corners, run at normal brightness with the cover on, and watch for overheating or undervoltage." },
            { lead: "Mechanical fit.", text: "Check that the cover comes off cleanly, cables have room to bend, and the stand stays stable during taps and cable insertion." },
            { lead: "Software.", text: "Start from a cold boot, unplug and reconnect USB during a match, and verify that the board recovers the current score." },
            { lead: "Repeatability.", text: "Record the print settings, hardware revisions and assembly steps so a small pilot can use the same build checks." },
          ],
        },
      ],
    },
  ],
  timeline:
    "Complete so far: component selection, desk concept renders, an enclosure design handoff based on manufacturer drawings, and a storyboard for the startup and match screens. Next: verify the Pi and display on the bench, measure the assembled hardware, and print the fit checks. The case, on-device app, and USB data connection are still in development.",
};

export const caseStudies: readonly CaseStudy[] = [observatoryCaseStudy, rivalsPulseCaseStudy, rivalsPulseBoardCaseStudy];
