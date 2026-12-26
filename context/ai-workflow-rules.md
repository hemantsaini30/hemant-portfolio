# AI workflow rules

## Every session
1. Read all the context files and the spec for the current feature (see `progress-tracker.md`).
2. Say which feature is current and what is blocking, if anything.

## Every feature
1. One feature at a time, in order. Do not start the next until the owner approves the current one.
2. Before coding: open the spec's reference images again and give a short plan. Wait if the plan raises a question.
3. If a spec is unclear or conflicts with an image, ask. Do not assume.
4. Check `node_modules/next/dist/docs/` for any Next.js API before using it.
5. Build only what the spec says. Ask before adding any library or feature outside it.
6. Run `npm run lint` and `npm run build`.
7. Compare with the reference image using a browser screenshot (commands in `ui-context.md`). Report honestly what still differs, and what could not be checked.
8. Give the owner the spec's checklist to test.
9. Update `progress-tracker.md`; update other context files if a decision changed.
10. Commit only after the owner approves. One commit per feature.

## Always
- Never invent facts about the owner; use bracketed placeholders.
- Write all code yourself; copy nothing from the reference site or its template repository.
- Never delete or overwrite anything in `assets/`.
- Never ask for the API key in chat; the owner puts it in `.env.local`.
- Stop dev servers you started.
