# HAN Website — AI Working Rules

These instructions are for AI coding agents. They are not website content and must never be linked from the public UI, navigation, sitemap, feed, or search index.

## General rules

- Preserve the existing static HTML, CSS, and JavaScript architecture.
- Reuse existing components, classes, page structure, and wording style before adding anything new.
- Keep Turkish content under `/docs/tr/` and English content under `/docs/`.
- Every new or changed Turkish documentation page must have an equivalent English page in the same change.
- Language selectors must open the equivalent page in the other language, not a section landing page.
- Do not invent facts, Blueprint connections, values, labels, video details, or screenshots.
- Do not add unrelated explanations or redesign unrelated sections.
- Keep UI copy natural and editorial. Avoid decorative AI-style callouts, excessive gradients, glowing effects, emojis, and generic filler.
- Before completion, run the local server and verify changed routes, internal links, language pairs, and the sitemap.

## Repository hygiene

- Treat existing uncommitted changes as intentional unless the user says otherwise.
- Do not remove or restore unrelated files.
- Do not commit or push unless the user explicitly asks.
- Update `sitemap.xml` when public documentation routes are added or removed.

