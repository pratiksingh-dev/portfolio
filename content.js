// =====================================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file to update the site.
//
//  The world is a grid of COLS x ROWS cells. Each tile sits at (x, y)
//  (top-left cell, counted from 0) and covers w x h cells.
//  color: "orange" | "violet" | "peach" | "ink"
// =====================================================================

const SITE = {
  name: "Pratik Singh",
  role: "Product · Research · AI",
  headline: ["I find the decision", "hiding in the data."],
  intro:
    "Product & User Research at Olyv. I turn interviews and funnels into features that ship, and measure what they change.",
  // Three proof points shown big on the intro screen
  proof: [
    { prefix: "₹", value: 57, suffix: " Cr", label: "monthly lending funnel I helped optimise" },
    { prefix: "+", value: 45, suffix: "%", label: "click-through from one A/B experiment" },
    { prefix: "", value: 0, text: "CPO", label: "adopted the AI research hub I built" },
  ],
  email: "pratiksingh00580@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/pratik-singh-559880253" },
    { label: "GitHub", url: "https://github.com/pratiksingh-dev" },
  ],
};

const WORLD = {
  cols: 28,
  rows: 18,
  start: { x: 12, y: 9 },

  // Order used by "Take the tour" and the panel's next / previous buttons
  tour: ["p1", "p2", "p3", "p4", "about", "path", "skills", "contact"],

  // Labelled areas painted on the grid
  zones: [
    { x: 2, y: 1, w: 15, h: 5, label: "About me" },
    { x: 2, y: 7, w: 10, h: 9, label: "Lending · Olyv" },
    { x: 14, y: 8, w: 12, h: 8, label: "AI Lab" },
  ],

  signs: [{ x: 18, y: 3, text: "Contact →" }],

  // Small sparks to collect. Each one reveals a short fact.
  collectibles: [
    { x: 1, y: 1, fact: "2× Quarterly Performance Recognition at Olyv" },
    { x: 19, y: 6, fact: "Led LPU's C-Summit '25 and raised ₹1.5L in CSR funding" },
    { x: 13, y: 16, fact: "Top 10 Campus Ambassador, IIT Roorkee E-Summit" },
    { x: 27, y: 7, fact: "Google UX Design certified" },
  ],

  tiles: [
    {
      id: "p1", type: "project", x: 8, y: 8, w: 3, h: 3, color: "orange",
      label: "Work 01 · Lending",
      title: "Lender Selection",
      summary: "Helping borrowers pick lenders that actually approve them.",
      metric: "Single-lender picks ~10% → ~7%",
      tags: ["Lending", "Funnel analysis", "Shipped"],
      charts: [
        {
          kind: "bars", title: "Rejection rate by number of lenders picked", unit: "%",
          items: [
            { label: "1 lender", value: 65, highlight: true },
            { label: "2 lenders", value: 50 },
          ],
        },
        {
          kind: "change", title: "Borrowers picking only one lender", unit: "%",
          before: 10, after: 7, approx: true,
        },
      ],
      mock: "lenders",
      body: [
        ["The insight", "Borrowers who picked just one lender were rejected about 65% of the time, versus about 50% when they picked two."],
        ["What shipped", "An approval-probability indicator next to each lender, and a “Select All” option."],
        ["Result", "Single-lender selection dropped from ~10% to ~7%, across a funnel disbursing ₹57 Cr a month."],
      ],
    },
    {
      id: "p2", type: "project", x: 4, y: 12, w: 3, h: 3, color: "violet",
      label: "Work 02 · Lending",
      title: "EMI Reminders",
      summary: "Repayment messages tuned by risk and language.",
      metric: "+45% CTR",
      tags: ["Experiment", "6 languages"],
      charts: [
        {
          kind: "bars", title: "Average click-through, indexed to control = 100", unit: "",
          items: [
            { label: "Control", value: 100 },
            { label: "Localised", value: 145, highlight: true },
          ],
        },
      ],
      mock: "message",
      body: [
        ["The test", "A 50/50 A/B experiment on EMI repayment messages, segmented by borrower risk and localised into six languages."],
        ["Result", "Average click-through rate rose 45%."],
      ],
    },
    {
      id: "p3", type: "project", x: 16, y: 9, w: 3, h: 3, color: "peach",
      label: "Work 03 · AI Lab",
      title: "AI Research Hub",
      summary: "One place to ask what users are telling us.",
      metric: "Adopted by the CPO",
      tags: ["Generative AI", "Internal tool"],
      flow: {
        title: "How it works",
        inputs: ["User research", "Customer feedback", "Confluence", "Jira releases"],
        hub: "AI research hub",
        outputs: ["CPO", "Director of Design", "PM team"],
      },
      body: [
        ["What it is", "A conversational AI hub over research, customer feedback and Confluence, plus a Jira-linked feed tying each release to its business impact."],
        ["Result", "Used by the CPO, the Director of Design and the PM team."],
      ],
    },
    {
      id: "p4", type: "project", x: 21, y: 12, w: 3, h: 3, color: "orange",
      label: "Work 04 · AI Lab",
      title: "Competitor Intel",
      summary: "An AI read on what rivals are advertising.",
      metric: "Led a team of 4",
      tags: ["Co-founder", "0 → 1", "AI"],
      flow: {
        title: "How it works",
        inputs: ["Meta Ad Library"],
        hub: "AI analysis",
        outputs: ["Competitor patterns", "Marketing insights", "Recommendations"],
      },
      body: [
        ["The idea", "Founders can't watch every competitor's ads. This tool used Meta Ad Library data to turn them into marketing insights."],
        ["My role", "Led discovery, validation and scoping as co-founder of HelpStartup, and took a four-person team from idea to prototype."],
      ],
    },
    {
      id: "about", type: "about", x: 3, y: 2, w: 3, h: 3, color: "violet",
      label: "About",
      title: "Research first.",
      summary: "Product & User Research at Olyv.",
      body: [
        ["", "I work on lending and payments products at Olyv, where I turn interviews, funnel data and market signals into PRDs, roadmaps and launches, and present them to the CPO."],
        ["", "Before that I co-founded HelpStartup, a startup studio building AI tools for early-stage founders."],
      ],
    },
    {
      id: "path", type: "path", x: 8, y: 2, w: 3, h: 3, color: "peach",
      label: "Path",
      title: "Where I've been.",
      summary: "The short version.",
      body: [
        ["2026 — Now", "Product & User Research, Olyv"],
        ["2024 — 2025", "Co-Founder (Product), HelpStartup"],
        ["2022 — 2026", "B.Tech Computer Science, Lovely Professional University"],
      ],
    },
    {
      id: "skills", type: "skills", x: 13, y: 2, w: 3, h: 3, color: "peach",
      label: "Toolkit",
      title: "How I work.",
      summary: "The tools behind the decisions.",
      body: [
        ["Product", "Discovery, roadmapping, PRDs, go-to-market"],
        ["Research", "User interviews, usability testing, competitive analysis"],
        ["Data", "SQL, Python, product analytics, A/B testing"],
        ["Build", "Generative AI, React, Figma"],
      ],
    },
    {
      id: "contact", type: "contact", x: 22, y: 2, w: 3, h: 3, color: "ink",
      label: "Exit",
      title: "Let's talk.",
      summary: "Open to product roles and good problems.",
    },
    {
      id: "bonus", type: "bonus", x: 25, y: 15, w: 2, h: 2, color: "violet",
      label: "Secret",
      title: "You found everything.",
      summary: "Thanks for exploring.",
      body: [
        ["", "You opened every project. That kind of curiosity is exactly what I look for in a team."],
        ["", "Say hi and mention the secret tile."],
      ],
      hidden: true,
    },
  ],
};
