# CLAUDE.md: RBLS Holdings

Standing instructions for Claude Code in this repository. This is a
starter version, to be expanded once the owner's requirements are in.

- This is a separate project from AT YOUR SERVICE. Don't copy its
  branding, content, colours, or business rules here.
- Read `PRD.md` before substantial work. Treat only what it lists under
  "Confirmed" as approved, and ask about anything material that is
  still open.
- The owner is a beginner and discusses decisions with ChatGPT. Explain
  trade-offs in plain language.
- Never invent business facts: services, prices, addresses, clients,
  testimonials, credentials, or statistics.
- Treat the files in `assets/` as originals. Never modify, rename, or
  overwrite them, and make optimized copies for the site instead.
- Never commit or publish anything in `private/`, `.env` files, or
  secrets.
- The web form must genuinely deliver submissions before it shows a
  success message. Validate input, add spam protection, and handle
  personal data responsibly.
- Approved stack: Node.js + Astro (static output), Netlify hosting,
  Netlify Forms. Don't add frameworks (React and so on), dependencies,
  servers, paid services, or anything with recurring cost without the
  owner's approval.
- Keep colours as CSS variables in `src/styles/global.css`. The current
  values are neutral placeholders, not brand colours.
- Run `npm run build` after changes. It must pass.
- Don't commit, push, deploy, or create remote repos or sites unless the
  owner asks.
- After changes, run the available checks and build, and report results
  honestly.
