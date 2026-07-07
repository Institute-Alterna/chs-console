# CHS Console

## Project Overview

Management platform for **Computing Honour Society (CHS)** chapters — attendance, events, members,
resources, and reporting for student-run chapters under **Institute Alterna**. Formerly the "CHS
Management System / CHS Management Portal". Tracked as Jira epic **CHS-11** (In Progress).

**Deployment:** Vercel (Next.js 16, serverless). **License:** MIT (open source — other chapters reuse it).

> **Current vs Planned.** The repo is an early scaffold. Sections marked **(current)** describe code
> that exists today; **Planned (CHS-11)** describes the target and is **not built yet** — never treat
> it as existing code. Update this file as features land.

---

## Tech Stack (current)

- Next.js 16 (App Router, React 19, **React Compiler enabled** via `next.config.ts`)
- TypeScript 6 (strict mode), path alias `@/* → src/*`
- **CSS Modules** (`*.module.css`) + `src/app/globals.css` — no Tailwind, no CSS framework
- Vitest 4 + Testing Library + `jsdom` (`vitest.config.ts`, setup `tests/setup.ts`)
- ESLint 9 flat config (`eslint-config-next` core-web-vitals + typescript)
- Runtime: Node ≥24, npm ≥11 (CI runs Node 26.x)

No database, auth, ORM, or styling framework is wired yet — do not assume Prisma/Tailwind/NextAuth.

---

## File Structure (current)

```
src/app/
├── layout.tsx        # Root layout + metadata
├── page.tsx          # Landing page (CSS Module: page.module.css)
├── page.module.css
└── globals.css       # Global styles / CSS variables
tests/
├── setup.ts          # jest-dom matchers for Vitest
└── home.test.tsx     # Landing page render test
.github/workflows/checks.yml   # CI: lint → typecheck → test → build
```

Planned code lands under `src/app/` (routes + `api/`) and `src/lib/`, `src/components/` as features
grow. Keep Server Components the default; add `"use client"` only when needed.

---

## Planned Architecture (CHS-11 — not built yet)

**Roadmap** (Jira tasks under CHS-11):

| Task | Focus |
|---|---|
| CHS-122 | Foundation + Access (auth, roles, member profiles) |
| CHS-123 | Core Experience (attendance, events, dashboards) |
| CHS-124 | Content, Learning, & Deployment |

**Roles (RBAC):** Member → Officer/Strategist → Faculty Adviser → Administrator (least-privilege;
enforce server-side).

**Core feature areas:** authentication & profiles · QR attendance / engagement tracking · event &
workshop registration · announcements/comms · resource library · financial tracking & approvals ·
competition/project tracking · achievements/badges · analytics & reporting.

**Integrations:** Google Workspace (calendar/SSO), Discord, Confluence, GitHub. Multi-chapter support
is a later phase — design data models chapter-scoped from the start.

Source of truth for requirements: Confluence "Requirements for Future Management Portal" (space
CHSROBINSON) and epic [CHS-11](https://alterna.atlassian.net/browse/CHS-11).

---

## Development Commands

```bash
npm run dev            # Dev server
npm run build          # Production build
npm run start          # Serve production build
npm run lint           # ESLint
npm run lint:fix       # ESLint auto-fix
npm run typecheck      # tsc --noEmit
npm test               # Vitest (run once)
npm run test:watch     # Vitest (watch)
npm run test:coverage  # Vitest coverage
```

---

## Verification Requirements

After every significant change, run (same order as CI):

1. `npm run lint`
2. `npm run typecheck`
3. `npm test`
4. `npm run build`

Work is **not** complete until all four pass. Add/adjust tests alongside behaviour changes.

---

## Reliability & Compliance

Guardrails for all new code (from the CHS-11 requirements):

- **Compliance:** FERPA & COPPA (minors' data) — collect the minimum, gate sensitive fields.
- **Accessibility:** WCAG AA — semantic HTML, labelled controls, keyboard + assistive-tech support.
- **Performance:** target <2s loads, mobile-responsive, high uptime.
- **Data safety:** assume regular backups + defined retention; make destructive actions reversible/confirmed.
- **Auditability:** log significant mutations (who/what/when) without logging secrets or PII.
- **Graceful degradation:** fail safe; never leave a user in a broken state on error.

---

## Security — no vulnerabilities (standing instruction)

Introduce **no security vulnerabilities**. On every change:

- **Validate & sanitise all input** — client *and* server; never trust request/query/env data.
- **Least-privilege RBAC** enforced on the **server** for every protected route/action — never rely on
  hidden UI as an access control.
- **No secrets in code** — only via environment variables; never commit credentials, tokens, or keys.
- **Never log** secrets, passwords, tokens, or student PII.
- **Parameterised queries only** — no string-built SQL/queries; avoid injection sinks.
- **Safe output** — no `dangerouslySetInnerHTML`/`eval` with untrusted data (XSS); escape by default.
- **Keep dependencies patched**; prefer the platform's built-in protections over hand-rolled crypto/auth.
- Run `/security-review` on any change touching auth, data access, uploads, or external input.

---

## Notes for Development

1. **British English** for content and UI strings; American spelling for code identifiers.
2. **Server Components by default** — add `"use client"` only when interactivity requires it.
3. **React Compiler is on** — follow the Rules of React (no mutating props/state, no refs during
   render, no `setState` in render).
4. **CSS Modules** for component styles; shared tokens in `globals.css`. Do not add Tailwind without
   an explicit decision.
5. **Keep this file in sync** — when a stack choice or module lands, move it from *Planned* to *current*.
6. **Commit often** — each feature or fix as a focused, logical commit.

---

## CI/CD

**GitHub Actions** (`.github/workflows/checks.yml`), runs on every push/PR:

- Node.js **26.x**, `npm ci`
- Pipeline: **lint → typecheck → test → build**, then verifies `.next/BUILD_ID` exists.
- All steps must pass; keep local verification aligned with this order.
