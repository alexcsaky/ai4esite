// Single source of copy + content for the landing page.
// Mirrors docs/copy/landing-page-copy.md (British spelling, no em-dashes).

export const brand = {
  name: "Wiser Societies",
  handle: "AI for epistemics & coordination",
};

// Site-wide notice while the site circulates for feedback. Set to null to
// remove at launch (after the placeholder permissions pass).
export const demoNotice: string | null =
  "Work-in-progress demo. Funders, quotes and people shown are illustrative placeholders, not confirmed commitments.";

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
    "AI can help us *think*, *decide*, and *cooperate*. Help us pull society toward a more sensible, abundant future.",
  primaryCta: "Join the community",
  secondaryCta: "See what needs building",
};

export type Mark = {
  name: string;
  logo?: string; // /logos/*.png; absent -> text wordmark
  href?: string;
  placeholder?: boolean; // true = NOT confirmed; must be cleared before public launch
};

export const heroProof: { label: string; marks: Mark[] } = {
  label: "With support and research from",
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
  heading: "These tools are waiting to be built",
  intro:
    "Four domains, what each one needs, and some of the people already building.",
  closingLead:
    "Get these right and they compound into a more sensible world, and a new age of abundance.",
  closing: "Which one will *you* build?",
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
  quotes: [
    {
      // Verified verbatim 11 Jun 2026 against the source post.
      text: "I look forward to seeing both Community Notes, and hopefully many more algorithms of a similar spirit, develop and grow over the next decade.",
      attribution: "Vitalik Buterin, on Community Notes",
      href: "https://vitalik.eth.limo/general/2023/08/16/communitynotes.html",
    },
    {
      text: "The bottleneck in this field isn’t money or ideas. It’s builders. Every serious attempt gets attention.",
      attribution: "Programme officer, AI philanthropy",
      placeholder: true,
    },
    {
      text: "The design sketches are public. The research is mapped. Someone just has to build the things.",
      attribution: "Research lead, epistemics organisation",
      placeholder: true,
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

export const callToBuild = {
  heading: "What will *you* build?",
  body: "The tools for a wiser civilisation won’t build themselves. If you want to help, this is your invitation. Tell us a little about who you are and why you’re drawn to this. The door is open, and there’s real work to do.",
};

export const footer = {
  tagline: "Building a wiser civilisation.",
  links: [
    { label: "Contact", href: "/#join" },
    { label: "Funding", href: "/funding" },
    { label: "Resources library", href: "/resources" },
  ],
};
