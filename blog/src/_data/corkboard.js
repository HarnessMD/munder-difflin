// Data for the Corkboard theme (BLOG_THEME=corkboard, the default).
//
// cast      the hosts that sit in each section's label row, in rotation order.
//           A post can pick its own with `hosts: [oscar, pam]` in frontmatter.
// features  the in article use case card. Headline and line are word for word
//           from munderdiffl.in (see the blog redesign brief); a post picks one
//           with `feature: team` in frontmatter, otherwise its category decides.
// tints     soft portrait backgrounds, cycled with the cast.
const cast = [
  ["oscar", "Oscar"],
  ["pam", "Pam"],
  ["angela", "Angela"],
  ["dwight", "Dwight"],
  ["jim", "Jim"],
  ["kevin", "Kevin"],
  ["toby", "Toby"],
  ["michael", "Michael"],
  ["stanley", "Stanley"],
  ["phyllis", "Phyllis"],
  ["ryan", "Ryan"],
  ["andy", "Andy"],
  ["meredith", "Meredith"],
  ["creed", "Creed"],
  ["kelly", "Kelly"],
];
const tints = ["#E7F1FA", "#FCE8F3", "#FFF3D2", "#E6F7EC", "#ECE7F8"];

export default {
  cast: cast.map(([key, name], i) => ({ key, name, hc: tints[i % tints.length] })),
  tints,

  // The footer's walking cast, left to right.
  walkers: ["jim", "pam", "dwight", "angela", "kevin", "oscar", "stanley", "phyllis", "toby"],

  features: {
    team: {
      key: "Team",
      h: "Hire a team. Give everyone a face.",
      p: "Start from 36 role templates or write your own. Each agent gets a name, a face and the model it runs on, then a desk in your office. Add, swap or rename them any time.",
      bar: "Agents",
      example: "Example: a small team",
      agents: [
        { who: "oscar", name: "Oscar", role: "Research analyst", chip: "Grok" },
        { who: "pam", name: "Pam", role: "Product designer", chip: "Claude Code" },
        { who: "angela", name: "Angela", role: "Bookkeeper", chip: "Codex" },
      ],
    },
    subscriptions: {
      key: "Subscriptions",
      h: "Bring the subscriptions you already pay for.",
      p: "Sign in with the plans you already have. Twelve engines work side by side in one office, so each agent can run on the model that suits its job.",
      bar: "Engines",
      example: "Example: three plans, one office",
      agents: [
        { name: "Claude Code", role: "Pam, Product designer", chip: "Signed in", ok: true },
        { name: "Codex", role: "Angela, Bookkeeper", chip: "Signed in", ok: true },
        { name: "Grok", role: "Oscar, Research analyst", chip: "Signed in", ok: true },
      ],
    },
    skills: {
      key: "Skills",
      h: "Plug in a skill. Your agent knows it.",
      p: "MCP servers, skills, plugins and tools: over 2,000 in the catalog, with official servers from Slack, Google, GitHub, Notion, Stripe and more. Or connect anything with an API.",
      bar: "Catalog",
      example: "Example: Oscar's tools",
      agents: [{ who: "oscar", name: "Oscar", role: "Research analyst" }],
      chips: ["GitHub", "Notion", "Slack"],
      add: "+ Add a skill",
    },
    schedules: {
      key: "Schedules",
      h: "Works 24x7. Even while you sleep.",
      p: "Schedules and webhooks start work on their own. Close your laptop and a Cloud Office keeps going, with agents that message the ones on your computer.",
      bar: "Automations",
      example: "Example: Oscar writes a morning brief",
      agents: [{ who: "oscar", name: "Oscar", role: "Research analyst", chip: "Grok" }],
      task: "Read the sources on your list and sum up anything new.",
      when: "Every morning, 08:00",
      status: "Scheduled",
    },
  },

  // Category to feature when a post sets no `feature`.
  categoryFeature: {
    guides: "schedules",
    "use-cases": "schedules",
    comparisons: "subscriptions",
    news: "skills",
    internals: "skills",
    concepts: "team",
    orchestration: "team",
    memory: "team",
    "ai-tools": "team",
    story: "team",
  },
  defaultFeature: "team",

  // Chip colours on the board, by category slug (landing colours, no red).
  chipClass: {
    guides: "c-guides",
    comparisons: "c-comparisons",
    concepts: "c-concepts",
    news: "c-news",
    story: "c-story",
    "use-cases": "c-usecases",
    internals: "c-internals",
    orchestration: "c-orchestration",
    "ai-tools": "c-aitools",
    memory: "c-memory",
  },

  // Topic page intros live in topic.njk (shared with the press theme).
  download: "https://harnessmd.com/download",
};
