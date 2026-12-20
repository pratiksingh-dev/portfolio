// =====================================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file to make the site yours.
//  Everything below is PLACEHOLDER text. Replace it with your own.
//
//  The world is a grid of COLS x ROWS cells. Each tile sits at (x, y)
//  (top-left cell, counted from 0) and covers w x h cells.
//  color: "orange" | "violet" | "peach" | "ink"
// =====================================================================

const SITE = {
  name: "Pratik Singh",
  role: "Product · Strategy · Design", // EDIT: your three disciplines
  intro:
    "A portfolio you can walk around in. Every coloured tile on the grid is a piece of my work. Step on one to open it.",
  email: "hello@example.com", // EDIT: public contact email
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/" }, // EDIT
    { label: "GitHub", url: "https://github.com/pratiksingh-dev" },
    { label: "Résumé", url: "#" }, // EDIT: link to a PDF
  ],
};

const WORLD = {
  cols: 26,
  rows: 18,
  start: { x: 12, y: 9 },

  // Faint guide text painted on the grid
  signs: [
    { x: 10, y: 7, text: "↑ About · Skills" },
    { x: 14, y: 11, text: "Work ↓ ↘" },
    { x: 18, y: 4, text: "Contact →" },
  ],

  tiles: [
    {
      id: "about", type: "about", x: 7, y: 3, w: 3, h: 3, color: "violet",
      label: "About",
      title: "Curious by default.",
      summary: "Who I am and how I got here.",
      body: [
        ["", "I started out fascinated by why people use some products every day and abandon others in a week. That question still drives my work."],
        ["", "Today I take products end to end: talking to users, framing the problem, aligning teams and shipping in small, testable steps."],
        ["Outside work", "Reading, sketching interfaces on paper, and trying every new app I can find."],
      ],
    },
    {
      id: "skills", type: "skills", x: 13, y: 2, w: 3, h: 3, color: "peach",
      label: "Skills",
      title: "My toolkit.",
      summary: "What I bring to a team.",
      stats: [
        ["User research", 9],
        ["Product strategy", 8],
        ["Prototyping", 7],
        ["Data & experiments", 8],
        ["Storytelling", 9],
      ],
    },
    {
      id: "p1", type: "project", x: 3, y: 10, w: 3, h: 3, color: "orange",
      label: "Work 01",
      title: "Onboarding, Rebuilt",
      summary: "Redesigned a sign-up flow from research to rollout.",
      metric: "+34% activation",
      tags: ["Research", "UX", "A/B tests"],
      body: [
        ["The problem", "Most new users dropped out before finishing sign-up, and nobody knew which step lost them."],
        ["What I did", "Ran interviews and funnel analysis, cut the flow from seven steps to three, and tested each change."],
        ["Result", "Activation rose 34% in six weeks, and the new flow became the template for other teams."],
      ],
    },
    {
      id: "p2", type: "project", x: 9, y: 13, w: 3, h: 3, color: "violet",
      label: "Work 02",
      title: "Insights Dashboard",
      summary: "A self-serve analytics layer for a B2B platform.",
      metric: "−60% support tickets",
      tags: ["Strategy", "Data"],
      body: [
        ["The problem", "Customers emailed support for numbers that already existed in the product but were hard to find."],
        ["What I did", "Mapped the top questions, then designed a dashboard that answered them on the first screen."],
        ["Result", "Data-related support tickets fell by 60% within a quarter."],
      ],
    },
    {
      id: "p3", type: "project", x: 17, y: 12, w: 3, h: 3, color: "peach",
      label: "Work 03",
      title: "AI Review Assistant",
      summary: "Turned thousands of app reviews into a weekly signal.",
      metric: "4 hours → 10 minutes",
      tags: ["AI", "Discovery"],
      body: [
        ["The problem", "The team read app reviews by hand, so feedback reached the roadmap weeks late."],
        ["What I did", "Built a pipeline that groups reviews by theme and posts a short weekly summary."],
        ["Result", "Weekly review triage went from four hours to ten minutes."],
      ],
    },
    {
      id: "p4", type: "project", x: 21, y: 8, w: 3, h: 3, color: "orange",
      label: "Work 04",
      title: "Marketplace Launch",
      summary: "A zero-to-one launch of a two-sided marketplace.",
      metric: "10k users in 90 days",
      tags: ["0 → 1", "Go-to-market"],
      body: [
        ["The problem", "A new marketplace had to attract buyers and sellers at the same time, on a small budget."],
        ["What I did", "Launched in one city first, recruited sellers by hand, and shipped weekly from user feedback."],
        ["Result", "10,000 users in the first 90 days, with growth that came mostly from referrals."],
      ],
    },
    {
      id: "contact", type: "contact", x: 21, y: 2, w: 3, h: 3, color: "ink",
      label: "Exit",
      title: "Let's talk.",
      summary: "Have a problem worth solving?",
    },
    {
      // Appears once every project has been visited
      id: "bonus", type: "bonus", x: 1, y: 1, w: 2, h: 2, color: "violet",
      label: "Secret",
      title: "You found everything.",
      summary: "Thanks for exploring.",
      body: [
        ["", "You visited every project, so you clearly like to dig. That's a good sign we'd work well together."],
        ["", "Say hi and mention the secret tile."],
      ],
      hidden: true,
    },
  ],
};
