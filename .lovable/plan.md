# Arnold Roy portfolio

## Outcome
Build the complete, responsive portfolio described in the supplied brief, with the supplied reference guiding the visual direction. Use Arnold's provided professional details, mark missing facts honestly, and do not invent client results, endorsements, certifications, or AI engineering employment.

## Work
- Replace the home-page placeholder with the full portfolio: fixed navigation, hero, about, skills, business experience, project previews, approach, references, education, contact, and footer.
- Add `/projects` and reusable project-detail pages for all eight requested project URLs, showing each as a demonstration or work in progress, not as a claimed client delivery.
- Add `/contact` with validated enquiry fields and the configured contact method; keep the address editable until Arnold supplies it.
- Add the floating chat/voice assistant interface. Clearly show when AI service credentials are not connected; do not simulate AI answers.
- Match the reference's dark, grid-based green visual language, with accessible controls, responsive layouts, and restrained motion. Keep the portrait area neutral until Arnold's photo is available.
- Give each content page its own descriptive social metadata, and keep the project catalogue reusable across listing and detail views.

## Technical details
- Use the existing TanStack Start routes and design tokens in `src/styles.css`; do not add a backend, send email, or call an AI provider without the required destination/configuration.
- Use a shared project catalogue and a validated dynamic project route for the eight specified slugs.
- Keep contact and assistant states transparent when integration details are missing; preserve a clear path to configure them later.