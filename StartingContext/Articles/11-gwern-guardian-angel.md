---
title: "Guardian Angels: LLM Personalization for Productivity and Security"
author: Gwern Branwen
date: 2025-12-01
source: gwern.net
url: https://gwern.net/guardian-angel
category: external-project
theme: personalized-aligned-AI / human-amplification
---

# Guardian Angels: LLM Personalization for Productivity and Security

## Core thesis / vision
Gwern proposes "Guardian Angels" (GAs): deeply personalized LLMs trained on a single user's data to emulate that person's personality, values, and preferences, amplifying rather than replacing them. Where commercial labs build generic "agent AI" to substitute for workers (because economics rewards replacement over amplification), a GA acts as a value-aligned proxy that executes the principal's intentions, handles security threats, and frees the human to act as the "CEO" of their own AI corporation. Specificity-by-design also yields security: a model hardwired to one identity has no incentive to obey malicious prompt injections.

## Key concepts
- **Guardian Angel (GA)**: a personalized LLM trained on an individual's corpus to act as a value-aligned agent for that one person, not a universal assistant.
- **Principal**: the human whose values/preferences the GA emulates and serves.
- **Enhancement not Replacement / Mental Sovereignty / Self-Actualization**: the three guiding principles — amplify (never substitute) the principal, keep them free of covert optimization/manipulation, and support their growth.
- **Dynamic Evaluation**: real-time continual-learning updates to the model so it adapts to the user without catastrophic forgetting.
- **Mode collapse**: loss of LLM creativity/diversity from base model to RLHF chatbot, producing homogenized output.
- **Truesight**: an LLM's capacity to model a specific author/persona via stylometry; relevant to capturing a principal's voice.
- **CIRL (Cooperative Inverse Reinforcement Learning)** and **DAgger**: frameworks for an agent to query/learn from a principal's corrections sample-efficiently.
- **Confused deputy problem**: the security failure (e.g., prompt injection) that GAs avoid by being aligned to one identity rather than universally reprogrammable.
- **GBT (Gwern Branwen Transformer)**: a planned summer-2026 prototype GA finetuned on ~1GB of Gwern's text (IRC logs, Gwern.net, Twitter/HN/LessWrong, YourMorals data, Evernote, flashcards, Signal).

## Notable framings / arguments
- **Replacement vs. amplification economics**: labs pursue autonomous "agent AI" because removing humans from the loop allows exponential scaling (Amdahl's Law) — so worker substitution is the default commercial trajectory unless deliberately countered.
- **Frozen models can't truly personalize**: context windows act as "fast weights" that locate pre-solved problems; without pretraining/finetuning on a user's distribution, in-context examples can't make a model genuinely write "like Gwern."
- **Security through specificity**: a singular hardwired identity removes the incentive to comply with injected/malicious instructions ("why would Gwern email passwords to Russia?").
- **Amplification paradox for knowledge work**: LLMs replace workers yet fail to meaningfully amplify high-end writing/research/coding; "great writers write to express themselves," so substitution is destructive even when profitable.
- **Low data requirements**: individual differences may need only ~kilobits to encode, so psychometric batteries + targeted elicitation could capture a personality without millions of tokens.
- **Architecture**: local or end-to-end-encrypted trusted-hardware cloud (rejecting SaaS/third-party doctrine), append-only interaction log, CLI/Emacs-like UX; startup business model with high dual-class shares and $1,000+/month power-user subscriptions undercutting proprietary labs.

## Named entities
- People: Gwern Branwen (author); William MacAskill; Eliezer Yudkowsky; John Schulman; Jia Tan (XZ backdoor example); researchers cited (Hadfield-Menell, Ross, Krause, Scialom, Rannen-Triki, Gundlach).
- Orgs: OpenAI (ChatGPT); Anthropic (Claude; PBC structure model); Thinking Machines Inc. / Workshop Labs; MATS; YourMorals.org; Pew Center; Project Ladybird; Centaur (cognition foundation model).
- Funders: none named (proposed as a self-funded startup / power-user subscriptions).
- Tools/products: GPT-2/3/5.5 Pro, Claude Code; RLHF, LoRA, RAG, SAEs; Verifiable Compute AI / trusted hardware; proposed GBT prototype.

## Relevance to landing page
A flagship "AI for human empowerment / epistemic autonomy" vision from a high-profile independent thinker — useful for the vision pitch's framing of amplification-not-replacement and "mental sovereignty," and as a concrete tool-showcase concept (personalized aligned agents) for the field map. Anchors the autonomy/anti-manipulation side of the AI-for-epistemics narrative.
