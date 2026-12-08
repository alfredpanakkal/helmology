# Helmology writing guidelines

These guidelines apply to public-facing copy in the Helmology website, including page content, application descriptions, metadata, social previews and shared information panels.

## 1. Audience and purpose

Write for people deciding whether a Helm application is useful to them. Many readers work at sea; others may be researching maritime software or the projects behind it.

Answer the reader's practical questions:
- What does this application help me do?
- What information or workflow does it provide?
- What are its limits, dependencies or important conditions?
- Where can I verify or use it?

Do not assume every visitor is a seafarer or that every product is a maritime application.

## 2. Voice

Use a direct, informed and unforced voice. The author has experience as a serving seafarer and builds the software, but credentials should appear where they add context rather than as a repeated sales claim.

Prefer:
- Specific verbs and concrete nouns.
- Plain explanations of specialist terms when the intended reader may not know them.
- Natural sentence-length variation.
- Product-specific details supported by the code or live application.
- First person on the About page when describing the author's own work.

Avoid:
- Generic SaaS slogans and inflated claims.
- Repeated claims that every product is practical, focused, innovative or built for professionals.
- Corporate pep-talk language.
- Empty superlatives such as "best", "leading", "revolutionary" or "seamless".
- Artificially casual language, forced contractions or invented anecdotes.

## 3. Product descriptions

Keep the catalogue in `src/data/apps.ts`. Page components should present that shared source rather than duplicate product facts.

For each application, establish:
1. Its intended user or use case, where known.
2. The specific task or difficulty it addresses.
3. What the current version actually does.
4. Important limitations, data provenance or safety conditions.

Give each product its own emphasis. For example, Helm.Warning copy should explain NAVAREA sources and warning inspection; Helm.Ports should explain port-index search and the fields available; Helm.Seatime should explain voyage records and day-count estimates; Helm.Pomodoro should explain focus intervals and break controls.

Do not force every description into identical sentence patterns. Keep feature lists only when they help readers scan actual capabilities.

## 4. Accuracy and evidence

Treat the repository, application implementation, verified public deployment and authoritative source documentation as evidence.

Never invent:
- Statistics, coverage, update frequency or data freshness.
- Product capabilities, integrations, storage behavior or account features.
- User numbers, testimonials, customer outcomes or endorsements.
- Personal stories, motivations or events attributed to the author.
- Legal, tax, navigational or operational conclusions.

If a detail is not confirmed, omit it or describe the uncertainty plainly. Recheck time-sensitive figures before publishing them.

Distinguish source data from derived information. Do not imply that a third-party dataset is maintained by Helmology. Do not imply automatic synchronization when users must initiate backup or restore themselves.

## 5. Maritime, legal and tax content

Use established maritime terms accurately, including NAVAREA, NAVTEX, SafetyNET, SOLAS and Notices to Mariners.

Helm.Warning is a situational-awareness aid. Its copy must not imply that it replaces official navigational warnings, onboard publications, procedures or professional judgement.

Helm.Seatime day-count and tax outputs are planning aids. Do not present an estimate as a determination of Indian tax residency or as tax/legal advice. Preserve relevant qualifications.

Keep the disclaimer formal and unambiguous. Clarity and legal meaning take priority over conversational tone.

## 6. SEO and metadata

Write metadata for the actual page:
- Give each page a distinct, accurate title and description.
- Use the product name and relevant search terms naturally.
- Do not stuff lists of keywords into descriptions.
- Keep Open Graph and Twitter copy consistent with the visible page.
- Keep structured data aligned with verified product names, URLs, categories and capabilities.
- Do not promise live data, official endorsement or functionality that the page cannot demonstrate.

Metadata is a concise summary, not a second marketing campaign.

## 7. Editorial review checklist

Before approving copy, check:

- [ ] Does it tell the reader something concrete?
- [ ] Is every product claim supported by the current implementation or a verified source?
- [ ] Does this wording repeat another section without adding information?
- [ ] Does the sentence sound like a person explaining the product rather than a generic software template?
- [ ] Are maritime and technical terms used correctly?
- [ ] Are limitations, data provenance and estimates described honestly?
- [ ] Have unsupported statistics, anecdotes and superlatives been removed?
- [ ] Are safety, tax and legal qualifications intact?
- [ ] Do page metadata and structured data match the visible content?
- [ ] Does the complete page read naturally, not just each paragraph in isolation?

## 8. Anti-slop reference

The project uses the principles in [anti-ai-slop-writing skill](https://github.com/jalaalrd/anti-ai-slop-writing/blob/main/skills/anti-ai-slop-writing/SKILL.md) and its [banned-word reference](https://github.com/jalaalrd/anti-ai-slop-writing/blob/main/skills/anti-ai-slop-writing/references/banned-words.md) as an editorial aid: concrete language, varied structure, accurate claims and a voice suited to the author and audience.

Do not apply its banned-word list mechanically. Words such as "navigation", "critical", "comprehensive" in a technical context, or "landscape" in a literal geographic context may be correct. Replace a word only when it is vague, inflated or inaccurate in context.

Likewise, do not enforce arbitrary sentence-length, punctuation or list-count rules. Readability, accuracy and natural writing take precedence over attempts to game AI detectors.
