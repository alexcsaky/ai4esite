// Single source of copy + content for the landing page.
// Mirrors docs/copy/landing-page-copy.md (British spelling, no em-dashes).

export const brand = {
  name: "Wiser Societies",
  handle: "AI for epistemics & coordination",
};

export const nav = [
  { label: "Vision", href: "/#vision" },
  { label: "The Field", href: "/#field" },
  { label: "Resources", href: "/#resources" },
];

// *word* in copy marks the serif-italic accent; rendered by lib/emphasis.tsx.
export const hero = {
  eyebrow: "AI for epistemics & coordination",
  headline: "Build a *wiser* civilisation",
  subtitle:
    "The same AI that could drown the world in noise can be the best thing that ever happened to how we *think*, decide, and *cooperate*. Founders, researchers, builders: help us pull society toward a more sensible, abundant future.",
  primaryCta: "Join the community",
  secondaryCta: "See what needs building",
};

export const whyNow = {
  heading: "Far more than productivity",
  body: [
    "Right now, near-term AI is mostly used to speed up writing emails and code. The same technology could be helping us forecast more accurately, reason more clearly, and coordinate across divides in society we have never been able to cross before.",
    "This isn’t a promise about some far-off superintelligence. We just need the builders to make it real.",
  ],
  pullout: "It’s possible *now*.",
  pillarLeadIn: "We think it is worth building toward something far more ambitious.",
  closing: "Get these right and they compound into a more sensible world, and a new age of abundance.",
};

export type Tool = { name: string; desc: string };

export type Domain = {
  id: string;
  pillar: string; // value framing (Section 2)
  cluster: string; // Forethought cluster name
  clusterUrl: string;
  sketch: string; // /sketches/domains/*.png
  pillarBlurb: string; // one-liner for the pillar
  mapBlurb: string; // one-liner for the field map
  build: Tool[]; // tools to build, each expandable to a one-line concept
  shippingNow: string[]; // real tools, or [] -> "wide open"
  goDeeper: { label: string; href: string }[];
};

export const domains: Domain[] = [
  {
    id: "cognitive-sovereignty",
    pillar: "Cognitive sovereignty",
    cluster: "Angels on the shoulder",
    clusterUrl: "https://www.forethought.org/research/design-sketches-angels-on-the-shoulder",
    sketch: "/sketches/domains/cognitive-sovereignty.png",
    pillarBlurb:
      "AI that helps you think for yourself instead of thinking for you. Clearer reasoning, better decisions, and minds that are harder to manipulate.",
    mapBlurb:
      "AI that works for you, not on you: helping you learn, decide, and act on your own considered values.",
    build: [
      {
        name: "Guardian Angels",
        desc: "An AI that quietly watches over your interests, flagging manipulation, scams and bad-faith persuasion before they reach you.",
      },
      {
        name: "Deep Briefing",
        desc: "An AI chief of staff that knows your goals and briefs you on what you actually need to know, free of engagement bait.",
      },
      {
        name: "Reflection Scaffolding",
        desc: "Tools that walk you through hard decisions like a great coach: surfacing your values, testing your reasoning, leaving the choice yours.",
      },
      {
        name: "Aligned Recommenders",
        desc: "Recommendation engines that optimise for what you would endorse on reflection, not for what keeps you scrolling.",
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
    sketch: "/sketches/domains/shared-reality.png",
    pillarBlurb:
      "An information environment where truth travels faster than falsehood, where you can tell what’s reliable and who to trust, and where bad actors find it harder to deceive.",
    mapBlurb:
      "Repairing the information commons so honesty out-competes noise and manipulation.",
    build: [
      {
        name: "Community Notes for Everything",
        desc: "Bridging-based context, like X’s Community Notes, extended across the whole web: notes surface when people who usually disagree both rate them helpful.",
      },
      {
        name: "Reliability Tracking",
        desc: "Public track records for sources and claims, so you can see at a glance who has been right before.",
      },
      {
        name: "Provenance Tracing",
        desc: "Trails showing where a claim, image or quote actually came from, and how it changed along the way.",
      },
      {
        name: "Epistemic Virtue Evals",
        desc: "Benchmarks that score AI systems on honesty, calibration and resistance to manipulation, so truthful models win.",
      },
    ],
    shippingNow: ["X Community Notes", "roastmypost"],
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
    sketch: "/sketches/domains/clear-sight.png",
    pillarBlurb:
      "Forecasting, scenario-planning and sense-making on tap, so we navigate the AI transition by foresight rather than by luck.",
    mapBlurb: "Cheap, widely shared foresight, so we meet what’s coming with eyes open.",
    build: [
      {
        name: "Ambient Superforecasting",
        desc: "Calibrated forecasts on the questions that matter, cheap enough to sit inside every news story and every decision.",
      },
      {
        name: "Scenario Planning on Tap",
        desc: "Scenario analysis that used to take a strategy team a month, available to any organisation in an afternoon.",
      },
      {
        name: "Automated OSINT",
        desc: "Open-source intelligence gathering and verification at machine speed, keeping eyes on the things that matter.",
      },
    ],
    shippingNow: ["Metaculus", "Manifold"],
    goDeeper: [
      { label: "Tools for strategic awareness", href: "https://www.forethought.org/research/design-sketches-tools-for-strategic-awareness" },
    ],
  },
  {
    id: "coordination",
    pillar: "Coordination that was impossible before",
    cluster: "Defence-favoured coordination tech",
    clusterUrl: "https://www.forethought.org/research/design-sketches-defense-favoured-coordination-tech",
    sketch: "/sketches/domains/coordination.png",
    pillarBlurb:
      "Helping groups across society build trust, find agreement, and strike deals the old tools could never reach, built to favour defence over attack.",
    mapBlurb:
      "Tools that help groups make and keep agreements, designed to favour cooperation over coercion.",
    build: [
      {
        name: "Automated Negotiation",
        desc: "AI mediators that explore the full space of possible trades and find deals both sides prefer to the status quo.",
      },
      {
        name: "Arbitrarily Easy Arbitration",
        desc: "Dispute resolution cheap and fast enough that even small agreements become worth making and keeping.",
      },
      {
        name: "Fast Facilitation",
        desc: "AI facilitators that help large groups deliberate: hearing everyone, finding common ground, keeping bad faith in check.",
      },
      {
        name: "AI Delegates",
        desc: "Agents that represent your considered views in negotiations and consultations you could never attend yourself.",
      },
    ],
    shippingNow: ["Polis", "Habermas Machine", "Chord"],
    goDeeper: [
      { label: "Defence-favoured coordination tech", href: "https://www.forethought.org/research/design-sketches-defense-favoured-coordination-tech" },
      { label: "Moral public goods are a big deal", href: "https://www.forethought.org/research/moral-public-goods-are-a-big-deal-for-whether-we-get-a-good-future" },
    ],
  },
];

export const fieldMap = {
  heading: "A whole field is waiting to be built",
  intro:
    "Here are four domains, the kinds of tools each one needs, and some of the people starting to build them.",
  closing: "Which one will *you* build?",
};

export const funders = {
  heading: "You won’t be building alone",
  body: [
    "This is a field with real momentum behind it. Funders across philanthropy and venture are very interested in backing people who work here. Researchers are mapping the open problems. A community is forming around the people who build.",
    "We exist to connect them: the builders with the ideas, and the support to make them real. If you’re building something in this space, we want to help you find your collaborators, your first users, and your funding.",
  ],
  cta: "Join the community",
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
    { label: "Resources library", href: "/#resources" },
  ],
};
