// ---------------------------------------------------------------
//  YOUR PROJECTS LIVE HERE.  To add one, copy a block, paste it at
//  the end of the list (before the closing ]), and edit the words.
//  - metric / metricLabel : the big number on the card cover
//  - link (optional)      : adds a "read more" button (a URL or "#/about")
//  - color                : peach | sky | lilac | orange
// ---------------------------------------------------------------
window.PROJECTS = [
  {
    title: "Office Inventory Management App",
    org: "Supply Chain internship · product owner & builder",
    year: "2026",
    image: "images/inventory-1-search.webp",
    imageAlt: "Screenshot of the app: a stock search showing matching parts with quantities and locations (sample data)",
    metricLabel: "daily receiving time",
    blurb: "Found the problem, interviewed the people who use the stock, prioritized features, prototyped in Sheets, then deployed it with IT on its own VM for internal use and handed it over. Photo-based receiving, AI document reading and an auditable ledger.",
    tags: ["Product ownership", "Requirements", "Stakeholders", "AI-assisted build"],
    link: "#inventory",
    linkText: "Read the case study →",
    color: "peach"
  },
  {
    title: "NPI Clear to Build Dashboard",
    org: "Tenstorrent · Supply Chain & Program Management",
    year: "2026",
    metric: "3 hrs",
    metricLabel: "saved every week",
    blurb: "Built a clear-to-build dashboard in Google Apps Script that pulls ERP purchase orders, warehouse inventory and build plans into one view, works out which parts are short for each build milestone and when to place POs, and replaced three spreadsheets prepared by hand before every build meeting. Then I owned it, running the build meetings every two days with fresh supplier ETAs and stock updates.",
    tags: ["Requirements", "Dashboards", "Apps Script", "Program management"],
    image: "images/dash-overview.webp",
    imageAlt: "Screenshot of the dashboard overview with build-readiness tiles, a clear-to-build versus plan chart and the parts limiting the build (sample data)",
    link: "#dashboard",
    linkText: "Read the case study →",
    color: "sky"
  },
  {
    title: "AI Ops Ticket Agent",
    org: "Tenstorrent · Supply Chain / Business Systems",
    year: "2026",
    image: "images/ops-architecture.webp",
    imageAlt: "Architecture diagram: meeting summaries, email, Slack and trackers feed a Claude skill that routes action items to Jira Epics, with a human review step",
    metric: "13/20",
    metricLabel: "routed straight to the right Epic",
    blurb: "Built a Claude skill that sweeps meeting summaries, email, Slack and shared trackers, routes each action item to the right Jira Epic, flags duplicates, and creates tickets only after a person approves. Evaluated Glean first, then rolled it out to the PM team.",
    tags: ["AI agents", "Jira", "Process automation", "Build vs. buy"],
    link: "#ops-agent",
    linkText: "Read the case study →",
    color: "lilac"
  },
  {
    title: "Toronto Office Inventory Overhaul",
    org: "Tenstorrent · Supply Chain Operations",
    year: "2026",
    image: "images/inv-room-bins.webp",
    imageAlt: "Shelving with parts in clear labelled bins after the clean-up (part numbers blurred)",
    metric: "<50% → 85%+",
    metricLabel: "inventory accuracy",
    blurb: "Helped count, sort, clean and organize the whole Toronto office inventory across three rooms (900+ parts) using Lean and Six Sigma ideas, then set up the binning, labelling and tracking system and an SOP. Accuracy went from under 50% to over 85%, as stated by my manager.",
    tags: ["Lean / Six Sigma", "SOP", "Process improvement", "NPI support"],
    link: "#inventory-room",
    linkText: "Read the case study →",
    color: "orange"
  }
];
