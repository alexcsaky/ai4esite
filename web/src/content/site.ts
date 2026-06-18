// Single source of copy + content for the landing page.
// Mirrors docs/copy/landing-page-copy.md (British spelling, no em-dashes).

export const brand = {
  name: "Wiser Societies",
  handle: "AI for epistemics & coordination",
};

// Site-wide notice while the site circulates for feedback. Set to null to
// remove at launch (after the placeholder permissions pass). The short
// variant replaces the full text on small screens.
export const demoNotice: string | null =
  "Work-in-progress demo. Funders, quotes and people shown are illustrative placeholders, not confirmed commitments.";
export const demoNoticeShort =
  "Demo. Orgs, quotes and people are placeholders.";

export const nav = [
  { label: "Vision", href: "/#vision" },
  { label: "The Field", href: "/field" },
  { label: "Funding", href: "/funding" },
  { label: "Resources", href: "/resources" },
];

// *word* in copy marks the serif-italic accent; rendered by lib/emphasis.tsx.
export const hero = {
  eyebrow: "AI for epistemics & coordination",
  headline: "Build a *wiser* civilisation",
  subtitle:
    "AI could help us *think*, *decide*, and *cooperate*. Help us pull society toward a more sensible, abundant future.",
  primaryCta: "Join the community",
  secondaryCta: "See what needs building",
};

export type Mark = {
  name: string;
  logo?: string; // /logos/*.png; absent -> text wordmark
  href?: string;
  placeholder?: boolean; // true = NOT confirmed; must be cleared before public launch
};

export const heroProof: { label: string; labelNote: string; marks: Mark[] } = {
  label: "With support and research from",
  labelNote: "(orgs are placeholders)",
  marks: [
    { name: "Forethought", logo: "/logos/forethought.png", href: "https://www.forethought.org" },
    { name: "Longview Philanthropy", logo: "/logos/longview.png", href: "https://www.longview.org", placeholder: true },
    { name: "Future of Life Foundation", logo: "/logos/flf.png", href: "https://www.flf.org", placeholder: true },
    { name: "SAIF", logo: "/logos/saif.png", href: "https://www.saif.vc", placeholder: true },
    { name: "Survival and Flourishing Fund", logo: "/logos/sff.png", href: "https://survivalandflourishing.fund", placeholder: true },
    { name: "Halcyon Futures", logo: "/logos/halcyon.png", href: "https://halcyonfutures.org", placeholder: true },
  ],
};

export const whyNow = {
  heading: "What a wiser civilisation runs on",
  body: [
    "AI could be helping us forecast more accurately, reason more clearly, and coordinate across divides we have never been able to cross. That is the infrastructure a wiser civilisation runs on, and almost nobody is building it. Speeding up work pays today; tools that make society wiser are public goods, and the market won’t supply them on its own.",
    "We think a wiser world is achievable, soon. It doesn’t wait for superintelligence. It waits for builders.",
  ],
  pullout: "It’s possible *now*.",
};

export type Tool = { name: string; desc: string; sketch?: string };

export type ShippingTool = { name: string; href?: string; logo?: string };

export type Domain = {
  id: string;
  pillar: string; // domain name (field-map card title)
  cluster: string; // Forethought cluster name
  clusterUrl: string;
  sketch: string; // /sketches/forethought/*.png (credited to Forethought on render)
  mapBlurb: string; // one-liner for the field map
  build: Tool[]; // tools to build, each expandable to a one-line concept
  shippingNow: ShippingTool[]; // real tools, or [] -> "wide open"
  goDeeper: { label: string; href: string }[];
};

export const domains: Domain[] = [
  {
    id: "cognitive-sovereignty",
    pillar: "Wiser decisions",
    cluster: "Angels on the shoulder",
    clusterUrl: "https://www.forethought.org/research/design-sketches-angels-on-the-shoulder",
    sketch: "/sketches/forethought/angels-overview.png",
    mapBlurb:
      "Tools that close the gap between the decisions we could make and the ones we actually make, from daily life to the situation room.",
    build: [
      {
        name: "Guardian Angels",
        desc: "An AI that quietly watches over your interests, flagging manipulation, scams and bad-faith persuasion before they reach you.",
        sketch: "/sketches/forethought/guardian-angel.png",
      },
      {
        name: "Deep Briefing",
        desc: "An AI chief of staff that knows your goals and briefs you on what you actually need to know, free of engagement bait.",
        sketch: "/sketches/forethought/deep-briefing.png",
      },
      {
        name: "Reflection Scaffolding",
        desc: "Tools that walk you through hard decisions like a great coach: surfacing your values, testing your reasoning, leaving the choice yours.",
        sketch: "/sketches/forethought/reflection-scaffolding.png",
      },
      {
        name: "Aligned Recommenders",
        desc: "Recommendation engines that optimise for what you would endorse on reflection, not for what keeps you scrolling.",
        sketch: "/sketches/forethought/aligned-recommender.png",
      },
    ],
    shippingNow: [],
    goDeeper: [
      { label: "Angels on the shoulder", href: "https://www.forethought.org/research/design-sketches-angels-on-the-shoulder" },
      { label: "AI for decision advice", href: "https://www.forethought.org/research/ai-for-decision-advice" },
      { label: "Gwern, Guardian Angels", href: "https://gwern.net/guardian-angel" },
    ],
  },
  {
    id: "shared-reality",
    pillar: "A shared reality we can trust",
    cluster: "Collective epistemics",
    clusterUrl: "https://www.forethought.org/research/design-sketches-collective-epistemics",
    sketch: "/sketches/forethought/epistemics-overview.png",
    mapBlurb:
      "Repairing the information commons so honesty out-competes noise and manipulation.",
    build: [
      {
        name: "Community Notes for Everything",
        desc: "Bridging-based context, like X’s Community Notes, extended across the whole web: notes surface when people who usually disagree both rate them helpful.",
        sketch: "/sketches/forethought/community-notes.png",
      },
      {
        name: "Reliability Tracking",
        desc: "Public track records for sources and claims, so you can see at a glance who has been right before.",
        sketch: "/sketches/forethought/reliability-tracking.png",
      },
      {
        name: "Provenance Tracing",
        desc: "Trails showing where a claim, image or quote actually came from, and how it changed along the way.",
        sketch: "/sketches/forethought/provenance-tracing.png",
      },
      {
        name: "Epistemic Virtue Evals",
        desc: "Benchmarks that score AI systems on honesty, calibration and resistance to manipulation, so truthful models win.",
        sketch: "/sketches/forethought/epistemic-virtue-evals.png",
      },
    ],
    shippingNow: [
      { name: "X Community Notes", href: "https://communitynotes.x.com", logo: "/logos/community-notes.png" },
      { name: "Content Credentials", href: "https://contentcredentials.org", logo: "/logos/content-credentials.png" },
      { name: "roastmypost", href: "https://roastmypost.org", logo: "/logos/roastmypost.png" },
      { name: "Elicit", href: "https://elicit.com", logo: "/logos/elicit.png" },
      { name: "Fylo", href: "https://fylo.io", logo: "/logos/fylo.png" },
      { name: "Feynman", href: "https://feynman.is", logo: "/logos/feynman.png" },
    ],
    goDeeper: [
      { label: "Collective epistemics", href: "https://www.forethought.org/research/design-sketches-collective-epistemics" },
      { label: "AI and epistemics: good, bad, ugly", href: "https://www.forethought.org/research/ai-impacts-on-epistemics-the-good-the-bad-and-the-ugly" },
      { label: "Resilient epistemic ecosystems", href: "https://airesilience.net/vision-epistemic-ecosystems" },
    ],
  },
  {
    id: "clear-sight",
    pillar: "Clear sight",
    cluster: "Strategic awareness",
    clusterUrl: "https://www.forethought.org/research/design-sketches-tools-for-strategic-awareness",
    sketch: "/sketches/forethought/strategic-awareness-overview.png",
    mapBlurb: "Cheap, widely shared foresight, so we meet what’s coming with eyes open.",
    build: [
      {
        name: "Ambient Superforecasting",
        desc: "Calibrated forecasts on the questions that matter, cheap enough to sit inside every news story and every decision.",
        sketch: "/sketches/forethought/ai-forecasting.png",
      },
      {
        name: "Scenario Planning on Tap",
        desc: "Scenario analysis that used to take a strategy team a month, available to any organisation in an afternoon.",
        sketch: "/sketches/forethought/scenario-planning.png",
      },
      {
        name: "Automated OSINT",
        desc: "Open-source intelligence gathering and verification at machine speed, keeping eyes on the things that matter.",
        sketch: "/sketches/forethought/automated-osint.png",
      },
    ],
    shippingNow: [
      { name: "Metaculus", href: "https://www.metaculus.com", logo: "/logos/metaculus.png" },
      { name: "Manifold", href: "https://manifold.markets", logo: "/logos/manifold.png" },
      { name: "FutureSearch", href: "https://futuresearch.ai", logo: "/logos/futuresearch.png" },
      { name: "Deep Future", href: "https://deepfuture.now" },
    ],
    goDeeper: [
      { label: "Tools for strategic awareness", href: "https://www.forethought.org/research/design-sketches-tools-for-strategic-awareness" },
    ],
  },
  {
    id: "coordination",
    pillar: "Coordination that was impossible before",
    cluster: "Defence-favoured coordination tech",
    clusterUrl: "https://www.forethought.org/research/design-sketches-defense-favoured-coordination-tech",
    sketch: "/sketches/forethought/coordination-overview.png",
    mapBlurb:
      "Tools that help groups make and keep agreements, designed to favour cooperation over coercion.",
    build: [
      {
        name: "Automated Negotiation",
        desc: "AI mediators that explore the full space of possible trades and find deals both sides prefer to the status quo.",
        sketch: "/sketches/forethought/automated-negotiation.png",
      },
      {
        name: "Arbitrarily Easy Arbitration",
        desc: "Dispute resolution cheap and fast enough that even small agreements become worth making and keeping.",
        sketch: "/sketches/forethought/arbitration.png",
      },
      {
        name: "Fast Facilitation",
        desc: "AI facilitators that help large groups deliberate: hearing everyone, finding common ground, keeping bad faith in check.",
        sketch: "/sketches/forethought/fast-facilitation.png",
      },
      {
        name: "AI Delegates",
        desc: "Agents that represent your considered views in negotiations and consultations you could never attend yourself.",
      },
    ],
    shippingNow: [
      { name: "Polis", href: "https://pol.is", logo: "/logos/polis.png" },
      { name: "Talk to the City", href: "https://ai.objectives.institute/talk-to-the-city-1", logo: "/logos/talk-to-the-city.png" },
      { name: "Remesh", href: "https://www.remesh.ai", logo: "/logos/remesh.png" },
      { name: "Habermas Machine" },
      { name: "Chord" },
    ],
    goDeeper: [
      { label: "Defence-favoured coordination tech", href: "https://www.forethought.org/research/design-sketches-defense-favoured-coordination-tech" },
      { label: "Moral public goods are a big deal", href: "https://www.forethought.org/research/moral-public-goods-are-a-big-deal-for-whether-we-get-a-good-future" },
    ],
  },
];

export const fieldMap = {
  heading: "Here’s what needs building",
  intro:
    "Four domains, what each one needs, and some of the people already building.",
  closingLead:
    "Get these right and they compound into a more sensible world, and a new age of abundance.",
};

export type Quote = {
  text: string;
  attribution: string; // role-attributed unless a real public quote
  href?: string; // source link for real public quotes
  placeholder?: boolean;
};

export const funders = {
  heading: "You won’t be building alone",
  body: [
    "We exist to connect builders with the ideas, the collaborators, and the funding to make them real.",
  ],
  logosLabel: "The field’s backers and builders",
  logos: [
    { name: "MATS", logo: "/logos/mats.png", href: "https://www.matsprogram.org", placeholder: true },
    { name: "Forethought", logo: "/logos/forethought.png", href: "https://www.forethought.org" },
    { name: "Longview Philanthropy", logo: "/logos/longview.png", href: "https://www.longview.org", placeholder: true },
  ] as Mark[],
  // All quotes verified verbatim against the linked sources, 11 Jun 2026.
  quotes: [
    {
      text: "Helping people find agreement is a new frontier for AI. We didn’t know if it was going to be any good, but in the event, we found that it was not only as good as but better than humans trying to do the same job.",
      attribution: "Chris Summerfield, co-author of DeepMind’s Habermas Machine paper",
      href: "https://www.positive.news/society/ai-mediation-tool-could-help-people-find-common-ground/",
    },
    {
      text: "I think that democracy can be fast, fair, and fun again.",
      attribution: "Audrey Tang, Taiwan’s first Digital Minister",
      href: "https://rebootdemocracy.ai/blog/deliberating-with-the-public",
    },
    {
      text: "I look forward to seeing both Community Notes, and hopefully many more algorithms of a similar spirit, develop and grow over the next decade.",
      attribution: "Vitalik Buterin, on Community Notes",
      href: "https://vitalik.eth.limo/general/2023/08/16/communitynotes.html",
    },
    {
      text: "If pundits feel that their accuracy is benchmarked they will be more careful about what they say, they’ll be more thoughtful about what they say, and it will elevate the quality of public debate.",
      attribution: "Philip Tetlock, co-creator of the Good Judgment Project",
      href: "https://www.edge.org/conversation/philip_tetlock-how-to-win-at-forecasting",
    },
    {
      text: "I intend to fund startups whose primary objective is safe AI — as I have (very broadly) defined it.",
      attribution: "Geoff Ralston, founder of SAIF, former President of Y Combinator",
      href: "https://techcrunch.com/2025/04/17/former-y-combinator-president-geoff-ralston-launches-new-ai-safety-fund/",
    },
  ] as Quote[],
  community: {
    line: "Builders are already comparing notes in our Slack.",
    slackLogo: "/logos/slack.png",
    cta: "Join the community",
    // Photos from public team pages / profiles; confirm each member is happy
    // to appear before public launch (same gate as the placeholder marks).
    members: [
      { name: "Alex Csaky", photo: "/people/alex-csaky.jpg" },
      { name: "Max Dalton", photo: "/people/max-dalton.jpg" },
      { name: "Eli Lifland", photo: "/people/eli-lifland.jpg" },
      { name: "Lizka Vaintrob", photo: "/people/lizka-vaintrob.jpg" },
      { name: "Owen Cotton-Barratt", photo: "/people/owen-cotton-barratt.jpg" },
      { name: "Oly Sourbut", photo: "/people/oly-sourbut.jpg" },
    ],
  },
};

export const resources = {
  eyebrow: "Resources",
  heading: "The resources library",
  intro: "The research and writing this field map draws on, gathered in one place.",
};

export type Resource = {
  title: string;
  href: string;
  desc: string;
  note?: string; // short status chip, e.g. application deadlines
};

// Every link fetch-verified live on 11 Jun 2026; statuses as found that day.
export const resourceLibrary: { heading: string; items: Resource[] }[] = [
  {
    heading: "Foundational reading",
    items: [
      {
        title: "AI Tools for Existential Security",
        href: "https://www.forethought.org/research/ai-tools-for-existential-security",
        desc: "Lizka Vaintrob and Owen Cotton-Barratt’s field roadmap: the application clusters and how to accelerate them.",
      },
      {
        title: "The most interesting startup idea I’ve seen recently: AI for epistemics",
        href: "https://80000hours.org/2024/05/project-idea-ai-for-epistemics/",
        desc: "Benjamin Todd’s 80,000 Hours piece that framed the startup opportunity.",
      },
      {
        title: "What’s important in “AI for epistemics”?",
        href: "https://lukasfinnveden.substack.com/p/whats-important-in-ai-for-epistemics",
        desc: "Lukas Finnveden on which interventions matter most, with concrete projects.",
      },
      {
        title: "AI can help humans find common ground in democratic deliberation",
        href: "https://www.science.org/doi/10.1126/science.adq2852",
        desc: "The Habermas Machine result in Science: AI mediation outperformed human mediators across 5,000 participants.",
      },
      {
        title: "Tech for Thinking",
        href: "https://www.lesswrong.com/posts/HRWTs6BS7KJTwJKoM/tech-for-thinking",
        desc: "Sarah Constantin’s survey of the emerging stack of truth-tracking tools.",
      },
      {
        title: "AI for AI for Epistemics",
        href: "https://www.lesswrong.com/posts/K7tG6Fuh6pkDGHAGx/ai-for-ai-for-epistemics",
        desc: "Owen Cotton-Barratt and Lukas Finnveden on where the bottlenecks are shifting: compute, trust and evaluation.",
      },
      {
        title: "Preparing for the Intelligence Explosion",
        href: "https://www.forethought.org/research/preparing-for-the-intelligence-explosion",
        desc: "MacAskill and Moorhouse on why decision-making quality becomes the binding constraint.",
      },
    ],
  },
  {
    heading: "Open opportunities",
    items: [
      {
        title: "Multi-agent AI safety funding call",
        href: "https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/",
        desc: "Up to $10m from Google DeepMind, Schmidt Sciences, ARIA and partners for research on agent networks, sandboxes and oversight.",
        note: "Open now · deadline 8 August 2026",
      },
      {
        title: "Halcyon Futures",
        href: "https://halcyonfutures.org/",
        desc: "Career-transition grants to $250k, nonprofit seed grants to $500k and investment for founders in AI safety.",
        note: "Rolling",
      },
      {
        title: "SAIF, the Safe AI Fund",
        href: "https://saif.vc/",
        desc: "$100k plus mentorship from Geoff Ralston’s early-stage fund for safe-AI startups.",
        note: "Rolling",
      },
      {
        title: "Foresight Institute grants",
        href: "https://foresight.org/grants/",
        desc: "Grant programmes that explicitly cover epistemics and decentralised cooperation.",
        note: "Monthly deadlines",
      },
      {
        title: "Long-Term Future Fund",
        href: "https://funds.effectivealtruism.org/funds/far-future",
        desc: "Small-to-medium grants; has backed epistemics and AI-tooling projects before.",
        note: "Rolling",
      },
      {
        title: "MATS",
        href: "https://www.matsprogram.org/",
        desc: "The main research-mentorship pipeline into the field.",
        note: "Autumn 2026 cohort closed · watch for the next",
      },
      {
        title: "Future of Life Foundation: AI for Human Reasoning",
        href: "https://www.flf.org/",
        desc: "The field’s flagship fellowship when it runs; priority areas are published and they recruit proactively.",
        note: "No open call right now",
      },
    ],
  },
  {
    heading: "More tools shipping now",
    items: [
      {
        title: "Elicit",
        href: "https://elicit.com/",
        desc: "AI research assistant across 125 million papers.",
      },
      {
        title: "Sensemaker",
        href: "https://jigsaw-code.github.io/sensemaking-tools/",
        desc: "Jigsaw’s open-source toolkit for analysing large-scale public input.",
      },
      {
        title: "Fatebook",
        href: "https://fatebook.io/",
        desc: "The fastest way to make and track forecasts, solo or with a team.",
      },
      {
        title: "AI Digest",
        href: "https://theaidigest.org/",
        desc: "Interactive explainers and agent demos for accurate intuitions about frontier AI.",
      },
      {
        title: "Squiggle Hub",
        href: "https://squigglehub.org/",
        desc: "Write and share probabilistic estimation models.",
      },
      {
        title: "Society Library",
        href: "https://www.societylibrary.org/",
        desc: "Structured maps of arguments and evidence on contested topics.",
      },
    ],
  },
  {
    heading: "Communities and newsletters",
    items: [
      {
        title: "Cooperative AI Foundation",
        href: "https://www.cooperativeai.com/",
        desc: "Seminars, courses and fellowships on AI and coordination.",
      },
      {
        title: "Sentinel",
        href: "https://sentinel-team.org/",
        desc: "Weekly foresight briefings from a team of superforecasters.",
      },
      {
        title: "Reboot Democracy",
        href: "https://rebootdemocracy.ai/",
        desc: "Weekly roundup and research blog on AI, governance and deliberation.",
      },
      {
        title: "Forecasting Newsletter",
        href: "https://forecasting.substack.com/",
        desc: "Nuño Sempere’s long-running newsletter on forecasting and prediction markets.",
      },
      {
        title: "Collective Intelligence Project",
        href: "https://www.cip.org/",
        desc: "Alignment Assemblies, Global Dialogues and research on AI and collective intelligence.",
      },
      {
        title: "AISafety.com",
        href: "https://aisafety.com/",
        desc: "A maintained directory of communities, funding sources and events.",
      },
    ],
  },
];

export const callToBuild = {
  heading: "What will *you* build?",
  body: "The tools for a wiser civilisation won’t build themselves. If you want to help, this is your invitation. Tell us a little about who you are and why you’re drawn to this. The door is open, and there’s real work to do.",
};

export const footer = {
  signoff: "Toward a *wiser*, more abundant civilisation.",
  // appended to the main nav in the footer link row; keep nav-duplicates out
  links: [{ label: "Contact", href: "/#join" }],
  colophon: "© 2026 Wiser Societies · A work in progress, built in the open.",
};
