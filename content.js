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
  intro:
    "I turn user research and data into product decisions. Every coloured tile on this grid is a piece of that work. Step on one to open it.",
  email: "pratiksingh00580@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/pratik-singh-559880253" },
    { label: "GitHub", url: "https://github.com/pratiksingh-dev" },
  ],
};

const WORLD = {
  cols: 26,
  rows: 18,
  start: { x: 12, y: 9 },

  signs: [
    { x: 10, y: 7, text: "↑ About · Toolkit" },
    { x: 3, y: 8, text: "← Path" },
    { x: 14, y: 11, text: "Work ↓ ↘" },
    { x: 18, y: 4, text: "Contact →" },
  ],

  tiles: [
    {
      id: "about", type: "about", x: 7, y: 3, w: 3, h: 3, color: "violet",
      label: "About",
      title: "Research first.",
      summary: "Product & User Research at Olyv.",
      body: [
        ["", "I work on lending and payments products at Olyv, where I turn interviews, funnel data and market signals into PRDs, roadmaps and launches."],
        ["", "Before that I co-founded HelpStartup, a startup studio building AI tools for early-stage founders."],
      ],
    },
    {
      id: "path", type: "path", x: 1, y: 4, w: 3, h: 3, color: "peach",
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
      id: "p1", type: "project", x: 3, y: 10, w: 3, h: 3, color: "orange",
      label: "Work 01",
      title: "Lender Selection",
      summary: "Helping borrowers pick lenders that actually approve them.",
      metric: "Single-lender picks ~10% → ~7%",
      tags: ["Lending", "Funnel analysis", "Shipped"],
      body: [
        ["The insight", "Borrowers who picked just one lender were rejected about 65% of the time, versus about 50% when they picked two."],
        ["What shipped", "An approval-probability indicator and a “Select All” option."],
        ["Result", "Single-lender selection dropped from ~10% to ~7%, across a funnel disbursing ₹57 Cr a month."],
      ],
    },
    {
      id: "p2", type: "project", x: 9, y: 13, w: 3, h: 3, color: "violet",
      label: "Work 02",
      title: "EMI Reminders",
      summary: "Repayment messages tuned by risk and language.",
      metric: "+45% CTR",
      tags: ["Experiment", "6 languages"],
      body: [
        ["The test", "A 50/50 A/B experiment on EMI repayment messages, segmented by risk and localised into six languages."],
        ["Result", "Average click-through rate rose 45%."],
      ],
    },
    {
      id: "p3", type: "project", x: 17, y: 12, w: 3, h: 3, color: "peach",
      label: "Work 03",
      title: "AI Research Hub",
      summary: "One place to ask what users are telling us.",
      metric: "Adopted by the CPO",
      tags: ["Generative AI", "Internal tool"],
      body: [
        ["What it is", "A conversational AI hub over research, customer feedback and Confluence, plus a Jira-linked feed tying releases to business impact."],
        ["Result", "Used by the CPO, the Director of Design and the PM team."],
      ],
    },
    {
      id: "p4", type: "project", x: 21, y: 8, w: 3, h: 3, color: "orange",
      label: "Work 04",
      title: "Competitor Intel",
      summary: "An AI read on what rivals are advertising.",
      metric: "Led a team of 4",
      tags: ["Co-founder", "0 → 1", "AI"],
      body: [
        ["The idea", "Founders can't watch every competitor's ads. This tool used Meta Ad Library data to turn them into marketing insights."],
        ["My role", "Led discovery, validation and scoping, and took a four-person team from idea to prototype."],
      ],
    },
    {
      id: "contact", type: "contact", x: 21, y: 2, w: 3, h: 3, color: "ink",
      label: "Exit",
      title: "Let's talk.",
      summary: "Open to product roles and good problems.",
    },
    {
      id: "bonus", type: "bonus", x: 1, y: 14, w: 2, h: 2, color: "violet",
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
