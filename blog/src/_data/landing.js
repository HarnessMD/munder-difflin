// The blog home in three parts: pages by kind of work, how to guides, the blog.
//
// audiences  one page each at /blog/for/<slug>/. `pair` stands first, `posts`
//            fills the page, `guides` are how to guides that fit that reader.
//            `cover` is the post whose title picture the card shows.
// howto      the how to guides on the home page, in groups. `q` is the question
//            on the card, `a` its short answer, `plan` the plan it needs.
// soon       posts that are written but not out yet. They are left out until
//            they exist; any other slug that is missing stops the build.
const audiences = [
  {
    slug: "solopreneurs",
    name: "Solopreneurs",
    who: "Freelancers, creators and one person businesses.",
    title: "AI guides for solopreneurs",
    description: "Guides for freelancers and one person businesses: what to run, which job to give an AI agent first, and what stays with you.",
    answer: "Start with work that repeats and that you can check in a minute: the morning mail, a market brief, the first draft of a newsletter, the questions for your accountant. Give each job to one agent with a clear order, read what comes back, and keep every message, price and payment waiting for your own yes.",
    cover: "ai-virtual-assistant",
    pair: ["one-person-company", "ai-agents-for-solopreneurs"],
    posts: ["ai-agents-for-business", "ai-virtual-assistant", "ai-employee-or-ai-assistant", "ai-bookkeeper", "automate-newsletter", "ai-for-social-media", "founder-os", "ai-agent-memory", "is-claude-code-max-worth-it"],
    guides: ["how-to-install-and-use-munder-difflin", "munder-difflin-automations", "munder-difflin-integrations"],
  },
  {
    slug: "founders",
    name: "Founders",
    who: "Startup founders and early teams.",
    title: "AI guides for founders",
    description: "Guides for startup founders: what AI costs, which roles to give to agents, and how to draft market briefs, updates and first emails.",
    answer: "Use agents for the work around a decision, not for the decision itself: a sourced market brief, account notes, the first draft of an investor update, the monthly questions for your accountant. One person owns the AI bill, somebody checks each result, and you sign what leaves the company.",
    cover: "ai-chief-of-staff",
    pair: ["how-much-do-startups-spend-on-ai", "startup-hiring"],
    posts: ["founder-os", "ai-chief-of-staff", "ai-market-research", "ai-sdr", "ai-for-startups", "ai-bookkeeper", "ai-agent-articles-for-founders", "yc-application-spring-2027", "do-agent-swarms-work", "agent-swarm-vs-agent-team", "the-multi-agent-cost-playbook"],
    guides: ["munder-difflin-orchestrator", "munder-difflin-office-memory", "munder-difflin-teams"],
  },
  {
    slug: "engineers",
    name: "Engineers",
    who: "Developers and engineering leads.",
    title: "AI agent guides for engineers",
    description: "Guides for developers: parallel coding agents, worktrees, subagents, reviews by a second agent, and what each way costs.",
    answer: "Give each agent its own branch or worktree, one clear task and a check it has to pass. Let a second agent review what the first one built, and merge only what the tests and you accept. The guides below cover Claude Code, Codex and other tools, their limits and what each way costs.",
    cover: "claude-code-agent-teams",
    pair: ["parallel-coding-agents", "codex-and-claude-code-together"],
    posts: ["claude-code-agent-teams", "claude-code-subagents-vs-multi-agent-harness", "claude-code-git-worktrees-vs-hive", "how-ai-agents-verify-their-own-work", "ai-agent-harness", "claude-opus-5-6-for-coding", "claude-code-best-practices", "codex-vs-claude-code-usage-limits", "how-to-build-an-agent-swarm", "best-claude-model-for-agents", "what-is-an-mcp-server"],
    guides: ["ai-agent-task-board-projects-and-due-dates", "munder-difflin-webhooks", "ai-agent-folder-permissions"],
  },
  {
    slug: "teams",
    name: "Teams and professionals",
    who: "Managers, specialists and knowledge workers.",
    title: "AI guides for teams and professionals",
    description: "Guides for managers and specialists: how to give an AI agent one job in a team, what research says, and who signs the result.",
    answer: "Treat an agent like a new colleague with one job: say who owns the result, what done looks like and what it must ask about first. Keep the notes where the whole team can read them, and let a person sign every step that reaches a customer or changes a record.",
    cover: "ai-for-hr",
    pair: ["ai-teammates", "ai-agent-team-for-your-department"],
    posts: ["claude-opus-5-6-for-knowledge-work", "ai-for-hr", "ai-for-consultants", "claude-for-legal", "weekly-report-template", "human-in-the-loop-ai-agents", "small-team-ai-agents-playbook", "ai-agent-memory", "claude-for-excel", "what-is-the-anthropic-economic-index"],
    guides: ["munder-difflin-teams", "munder-difflin-office-memory", "connect-slack-to-munder-difflin"],
  },
  {
    slug: "no-code",
    name: "People who don't code",
    who: "New to AI agents, and not a developer.",
    title: "AI agent guides for people who don't code",
    description: "Guides for people who don't code: how to pick a job for an AI agent, write a clear order, judge the answer and stay in charge.",
    answer: "You don't need to write code to run an AI agent. You need to pick a job you know well, write the order as you would for a new colleague, and judge the answer. Start with one small task that repeats, run it by hand three times, and only then put it on a schedule.",
    cover: "asd-ste100-prompting",
    pair: ["no-code-ai-agents", "ai-automation-ideas"],
    posts: ["asd-ste100-prompting", "chatgpt-custom-instructions", "ai-employee-or-ai-assistant", "what-is-claude-cowork", "best-claude-skills", "install-claude-code-without-terminal", "make-chatgpt-sound-more-human", "why-ai-agrees-with-you", "does-claude-train-on-your-data", "ai-articles-to-read"],
    guides: ["how-to-install-and-use-munder-difflin", "your-first-hour-with-munder-difflin", "ai-agent-folder-permissions"],
  },
  {
    slug: "small-business",
    name: "Small businesses",
    who: "Shops, studios, estate agents and local firms.",
    title: "AI guides for small businesses",
    description: "Guides for shops, studios, estate agents and local firms: quotes, product texts, listings and follow ups, with you reading every draft.",
    answer: "Start where a mistake is cheap and easy to see: a quote drafted from a client's mail, product texts for a shop, a listing and its follow ups. The agent writes the draft, you check names, prices and dates, and nothing reaches a customer until you have read it.",
    cover: "ai-for-small-business",
    pair: ["ai-for-small-business", "ai-for-ecommerce"],
    posts: ["ai-for-real-estate-agents", "real-estate-agent-business-plan", "ai-agents-for-business", "ai-bookkeeper", "whatsapp-ai-agent-rules", "agentic-payments", "sintra-alternatives", "marblism-alternatives", "claude-for-small-business", "chatgpt-for-small-business"],
    guides: ["how-to-install-and-use-munder-difflin", "munder-difflin-integrations", "munder-difflin-automations"],
  },
  {
    slug: "marketers",
    name: "Marketers and creators",
    who: "Marketing, content and social media.",
    title: "AI guides for marketers and creators",
    description: "Guides for marketing and content work: research, drafts for several channels, search in AI answers and checks before you post.",
    answer: "Agents help most in marketing before and after the creative part: collecting sources, checking claims, cutting one piece into drafts for several channels, and watching what changed on a page. You keep the idea, the voice and the last look, and every post waits for your yes.",
    cover: "ai-for-social-media",
    pair: ["ai-for-social-media", "ai-market-research"],
    posts: ["seo-audit-with-claude", "generative-engine-optimization-techniques", "automate-newsletter", "automate-content-with-meta-muse", "gta-6-marketing", "opusclip-alternatives", "openai-text-watermarking", "what-is-ai-slop", "make-chatgpt-sound-more-human", "chatgpt-for-marketing", "ideal-customer-profile-with-ai"],
    guides: ["munder-difflin-automations", "munder-difflin-integrations", "munder-difflin-stapler"],
  },
  {
    slug: "educators",
    name: "Teachers and students",
    who: "Teachers, trainers and learners.",
    title: "AI guides for teachers and students",
    description: "Guides for teachers, trainers and learners: lesson drafts, reading help, plans in small steps, and what to keep out of a chat.",
    answer: "Use AI to prepare, not to judge: turn a unit outline into lesson drafts, make a long text easier to work with, plan a task in small steps. Keep names and records of students out of a chat unless your school allows it, and check every fact before it reaches a class.",
    cover: "ai-for-teachers",
    pair: ["ai-for-teachers", "claude-for-teachers"],
    posts: ["goblin-tools-magic-todo", "lm-studio-chat-with-pdf", "why-ai-agrees-with-you", "chatgpt-custom-instructions", "claude-certification", "does-claude-watermark-text", "chatgpt-for-teachers", "claude-for-students"],
    guides: ["how-to-install-and-use-munder-difflin", "your-first-hour-with-munder-difflin"],
  },
];

const howto = [
  {
    id: "features",
    name: "Top features",
    line: "One question per guide, with the steps in order. The free plan lets you use Pro features up to a monthly allowance of work tokens.",
    items: [
      { slug: "how-to-install-and-use-munder-difflin", q: "How do you install Munder Difflin?", a: "From the download to a working office, step by step, on Mac, Windows or Linux.", plan: "Free" },
      { slug: "munder-difflin-cloud-office", q: "How do you set up a Cloud Office?", a: "A second office on our servers, so its agents keep working while your computer sleeps.", plan: "Max, or an add on for Teams" },
      { slug: "munder-difflin-integrations", q: "How do you connect Gmail, Notion and other apps?", a: "Connect a service once through Nango, then switch it on for your agents. They never see your password.", plan: "Pro" },
      { slug: "munder-difflin-automations", q: "How do you run agents on a schedule?", a: "Write the order once, pick the agent and the time, and the app sends it on every run.", plan: "Pro" },
      { slug: "munder-difflin-orchestrator", q: "How does one agent hand out the work?", a: "Send work to the orchestrator. It splits it into cards and gives each one to the agent that fits.", plan: "Pro" },
      { slug: "munder-difflin-office-memory", q: "How do agents share what they know?", a: "One memory for the whole office, searched by meaning, with a private cloud copy if you turn it on.", plan: "Pro" },
      { slug: "ai-agent-task-board-projects-and-due-dates", q: "How do you plan work on the task board?", a: "Projects, due dates and cards, so you can see who does what." },
      { slug: "munder-difflin-teams", q: "How do agents work across a team?", a: "Teammates join with an invite code, and their agents pass work and files between offices.", plan: "Teams" },
      { slug: "munder-difflin-stapler", q: "How do you hand over what is on your screen?", a: "The Stapler floats above every app: take a screenshot, record or dictate, and it goes to an agent.", plan: "Pro" },
    ],
  },
  {
    id: "connect",
    name: "Use your office from another AI app",
    line: "Add one address, https://mcp.harnessmd.com/mcp, and the AI app you already use can search your office and, if you allow it, hand work to your agents. You add the connector yourself: it is private to you, not a listing or an endorsement by the app's maker. This connection needs Pro, on trial or paid; the free allowance does not cover it.",
    items: [
      { slug: "connect-munder-difflin-to-ai-with-mcp", q: "How do you connect an AI app to your office?", a: "The address, the sign in, and what each app may do in your office.", plan: "Pro" },
      { slug: "connect-munder-difflin-to-claude", q: "How do you connect Claude?", a: "Add a custom connector on the web, sign in, then use it in the other Claude apps too.", plan: "Pro" },
      { slug: "connect-munder-difflin-to-chatgpt", q: "How do you connect ChatGPT?", a: "Which ChatGPT plans can add it, where the setting is, and how to check that it works.", plan: "Pro" },
      { slug: "connect-munder-difflin-to-gemini", q: "How do you connect Gemini?", a: "Add it as a custom app on the web, then use it in the mobile app too. Google offers this in the US only for now.", plan: "Pro" },
      { slug: "connect-munder-difflin-to-grok", q: "How do you connect Grok?", a: "Add a custom connector, sign in, and see who answers when Grok asks.", plan: "Pro" },
      { slug: "connect-munder-difflin-to-meta-muse", q: "How do you connect Meta Muse?", a: "Add the address as your own connector, and choose whether each hand off waits for your yes.", plan: "Pro" },
    ],
  },
];

// Shown as a plain list under the cards.
const more = [
  { name: "More features", slugs: ["your-first-hour-with-munder-difflin", "munder-difflin-webhooks", "connect-slack-to-munder-difflin", "munder-difflin-talk-memory", "run-multiple-ai-agent-offices", "ai-agent-folder-permissions", "how-to-hire-from-the-agent-gallery", "how-to-add-a-github-copilot-cli-agent", "run-munder-difflin-on-open-models"] },
  { name: "Assistants and coding agents", slugs: ["connect-grok-bot-to-claude-code", "connect-grok-bot-to-codex", "connect-grok-bot-to-antigravity", "connect-meta-muse-to-claude-code", "connect-meta-muse-to-codex", "connect-meta-muse-to-antigravity", "connect-openclaw-to-claude-code", "connect-openclaw-to-codex", "connect-openclaw-to-antigravity"] },
  { name: "Several assistants, one office", slugs: ["connect-claude-duet-with-grok-bot", "connect-claude-duet-with-meta-muse", "connect-grok-bot-with-meta-muse", "connect-claude-duet-grok-bot-and-meta-muse"] },
];

const soon = [
  "one-person-company", "ai-agents-for-solopreneurs", "how-much-do-startups-spend-on-ai", "startup-hiring",
  "parallel-coding-agents", "codex-and-claude-code-together", "ai-teammates", "ai-agent-team-for-your-department",
  "no-code-ai-agents", "ai-automation-ideas", "ai-agent-articles-for-founders", "ai-articles-to-read",
  "claude-for-small-business", "chatgpt-for-small-business", "chatgpt-for-marketing", "ideal-customer-profile-with-ai",
  "chatgpt-for-teachers", "claude-for-students",
];

export default {
  audiences,
  howto,
  more,
  soon,
  // Every guide shown under "How to": the general board leaves these out.
  guideSlugs: [...howto.flatMap((g) => g.items.map((i) => i.slug)), ...more.flatMap((m) => m.slugs)],
};
