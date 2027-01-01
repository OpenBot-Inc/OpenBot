import type { Progress } from "./types";

/** Facts about the project. Keep in step with the READMEs and LICENSE.md. */
export const apps: {
  id: string;
  name: string;
  path: string;
  stack: string;
  job: string;
  owns: string[];
  progress: Progress;
  note: string;
}[] = [
  {
    id: "frontend",
    name: "Frontend",
    path: "apps/frontend",
    stack: "Next.js",
    job: "The public site, and the dashboard where admins set up the bot.",
    owns: ["Pages, layouts and styles", "Dashboard forms", "Calls to the backend API"],
    progress: "in-progress",
    note: "The public site is built. The dashboard hasn't been started.",
  },
  {
    id: "backend",
    name: "Backend",
    path: "apps/backend",
    stack: "Rust, Axum",
    job: "The API that handles login, permissions and settings for the dashboard.",
    owns: ["API routes", "Login and permission checks", "Validating and saving settings"],
    progress: "not-started",
    note: "Described in its README. No code yet.",
  },
  {
    id: "bot",
    name: "Bot",
    path: "apps/bot",
    stack: "Rust, Twilight",
    job: "The part that joins your server, listens for events and answers commands.",
    owns: ["The Discord connection", "Commands and replies", "Event handlers"],
    progress: "not-started",
    note: "Described in its README. No code yet.",
  },
];

export const openDecisions = [
  {
    title: "Database",
    body: "Where server settings, warnings, XP and other data are stored.",
  },
  {
    title: "Data flow",
    body: "Whether the bot gets its settings through the backend API or straight from the database.",
  },
];

export const forkSteps = [
  {
    title: "Fork it",
    body: "Make your own copy on GitHub, then clone it.",
    command: "git clone https://github.com/YOUR-NAME/OpenBot.git",
  },
  {
    title: "Open the part you care about",
    body: "Each app has its own folder and its own README.",
    command: "cd OpenBot/apps",
  },
  {
    title: "Change it",
    body: "Work on a branch, so your edit stays easy to review.",
    command: "git switch -c my-new-part",
  },
  {
    title: "Share it",
    body: "Open a pull request, or keep your version public under the same license.",
    command: "git push -u origin my-new-part",
  },
];

export const licenseRules = {
  allowed: [
    "Run it on servers for friends, games, hobbies and student clubs",
    "Read, copy and edit all of the code",
    "Fork it and share your version",
    "Send your changes back to the project",
  ],
  conditions: [
    "If you run or share an edited version, publish its source",
    "Keep the same license, and link back to the original",
  ],
  forbidden: [
    "Sell it, rent it or charge for access",
    "Build a paid service on top of it",
    "Use it in or for a company",
    "Run it on a server that is operated to make money",
  ],
};

export const questions = [
  {
    q: "Can I add OpenBot to my server today?",
    a: "Not yet. The project has just started and the bot itself hasn't been written. The status page shows what exists so far.",
  },
  {
    q: "Is it open source?",
    a: "It's source-available. You can read, edit, fork and share all of it, but the license doesn't allow commercial use, which open source licenses do.",
  },
  {
    q: "Do I have to publish my changes?",
    a: "Yes, if you run or share your edited version. You don't have to while you're only testing it privately, and you never have to publish tokens, passwords or user data.",
  },
  {
    q: "Can my company use it?",
    a: "No. The license rules out use in or on behalf of a business, including internal use.",
  },
  {
    q: "Why Rust?",
    a: "Both the bot and its API are planned in Rust: the bot with Twilight, and the API with Axum. The website uses Next.js.",
  },
  {
    q: "I don't write Rust. Can I still help?",
    a: "Yes. The website and the dashboard are TypeScript, and the open decisions need opinions as much as code.",
  },
];
