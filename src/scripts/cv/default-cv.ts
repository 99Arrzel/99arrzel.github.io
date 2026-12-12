// The document a first-time visitor lands on. It's my own CV, which makes the
// tool self-demonstrating: every feature is visible against real content
// instead of lorem, and "clear and start yours" is one button away.

export const DEFAULT_CV = `---
name: Andrés Carrillo Zelada
title: Full-Stack Engineer · Next.js / TypeScript / AWS
location: Buenos Aires, Argentina (UTC-3) · Remote
email: af.carrillo@live.com
links:
  - linkedin.com/in/99arrzel
  - github.com/99Arrzel
  - 99arrzel.github.io
extra: Full overlap with US Eastern · Spanish (native) · English C1 — EF SET
template: broadsheet
page: Letter
density: tight
accent: #2f62c8
rail:
  - Technical Skills
  - Education
---

## Professional Summary

Full-stack engineer with 3+ years shipping production web apps, most recently on contract for US SaaS teams. I own features end to end: Next.js and React front ends, Node and Prisma back ends, AWS delivery and Stripe billing. I run an AI-augmented workflow (parallel coding agents behind automated review gates) that took my merged PRs from about 18 to about 100 a month.

## Technical Skills

**Frontend:** TypeScript, JavaScript, React, Next.js, Tailwind CSS, Zustand
**Backend & Data:** Node.js, Prisma, MySQL, PostgreSQL, MongoDB, PHP / Laravel
**Infrastructure:** AWS (ECS, ECR, CloudFormation), Docker, GitHub Actions, Turborepo
**Payments / Auth:** Stripe, RBAC
**Testing:** Playwright, Selenium
**Workflow:** AI-augmented engineering (multi-agent workflows)

## Experience

### Full-Stack Engineer @ PostReminder (US SaaS) — Contract · Remote
Jul 2025 – Present

- Migrated a legacy PHP product to a Next.js 16 / React 19 / TypeScript monorepo (Turborepo + Bun workspaces).
- Own the AWS pipeline: GitHub Actions → ECR → ECS via CloudFormation, including scheduled tasks and rollbacks.
- Built RBAC and plan entitlements kept in sync with Stripe subscriptions.
- Own the MySQL/Prisma schema and wrote a resumable TypeScript runner for production backfills.
- Built the team's agentic workflow: merged PRs went from about 18 to about 100 a month after March 2026, 770 in total, the largest share on a six-engineer team.

### SDET @ FloQast (accounting SaaS) — Contract · Remote
Jun 2026 – Present

- Built a declarative database seeder that lets more than 1,000 Playwright and Selenium end-to-end tests run against a live dev environment.
- Set up isolated test accounts with their MongoDB records, Dropbox and Box storage and Harness feature flags, and documented the seeder for the team.

### Frontend Developer @ Apotheca — Contract · Remote
May 2025 – Feb 2026

- Maintained the Next.js server behind a headless BigCommerce storefront with Prismic content, cutting about 1 MB of page weight.
- Rebuilt the cart flow on a Zustand store.

### Full-Stack Engineer @ Gometrixs — Santa Cruz, Bolivia
Jun 2024 – Apr 2025

- Led development of Trippin, a greenfield property management system, and set the team's coding standards and code review.
- Migrated the codebase from JavaScript to TypeScript and fixed accounting and reporting in the company ERP.

### Full-Stack Engineer @ Viacon Tours — Santa Cruz, Bolivia
Sep 2023 – Apr 2024

- Helped build the internal ERP on Laravel microservices, including its move from JavaScript to TypeScript and from PHP 7 to PHP 8.
- Introduced code review and team conventions.

### Full-Stack Engineer @ Freelance — Remote
Feb 2023 – Jul 2023

- Built full-stack projects in Laravel and Vue for a range of clients.

## Education

### Systems Engineering @ Universidad Franz Tamayo — Coursework complete, thesis pending
2020 – 2024

### Computer Science @ University of Buenos Aires (UBA)
2018 – 2019

## Projects

### Remote Claude @ TypeScript, PWA — github.com/99Arrzel/remote-claude

Self-hosted PWA for driving Claude Code terminal sessions from any device.

### zreview @ TypeScript — github.com/99Arrzel/zreview

Review GitHub PRs in your editor's diff view from a real checkout, so imports and types resolve.

### BCP Bolivia QR Payments @ Python, ADB — github.com/99Arrzel/BCP-ADB-BOLIVIA

Generates bank payment QRs by automating the Android app over ADB, for a bank with no public API.
`;


/** The same document in Spanish, for `/es/cv`. Section headings match the
 *  Spanish names `lint.ts` recognises, so the ATS checks still pass. */
export const DEFAULT_CV_ES = `---
name: Andrés Carrillo Zelada
title: Ingeniero Full-Stack · Next.js / TypeScript / AWS
location: Buenos Aires, Argentina (UTC-3) · Remoto
email: af.carrillo@live.com
links:
  - linkedin.com/in/99arrzel
  - github.com/99Arrzel
  - 99arrzel.github.io
extra: Superposición total con el horario del Este de EE. UU. · Español (nativo) · Inglés C1 — EF SET
template: broadsheet
page: Letter
density: tight
accent: #2f62c8
rail:
  - Habilidades Técnicas
  - Educación
---

## Resumen Profesional

Ingeniero full-stack con más de 3 años entregando aplicaciones web en producción, últimamente por contrato para equipos SaaS de Estados Unidos. Me encargo de las funcionalidades de punta a punta: frontends en Next.js y React, backends en Node y Prisma, despliegues en AWS y cobros con Stripe. Trabajo con un flujo potenciado por IA (agentes de código en paralelo detrás de controles de revisión automatizados) que llevó mis PR mergeados de unos 18 a unos 100 por mes.

## Habilidades Técnicas

**Frontend:** TypeScript, JavaScript, React, Next.js, Tailwind CSS, Zustand
**Backend y Datos:** Node.js, Prisma, MySQL, PostgreSQL, MongoDB, PHP / Laravel
**Infraestructura:** AWS (ECS, ECR, CloudFormation), Docker, GitHub Actions, Turborepo
**Pagos / Autorización:** Stripe, RBAC
**Testing:** Playwright, Selenium
**Flujo de trabajo:** ingeniería potenciada por IA (flujos multiagente)

## Experiencia

### Ingeniero Full-Stack @ PostReminder (SaaS de EE. UU.) — Contrato · Remoto
Jul 2025 – Presente

- Migré un producto PHP heredado a un monorepo Next.js 16 / React 19 / TypeScript (Turborepo + Bun workspaces).
- Soy responsable del pipeline de AWS: GitHub Actions → ECR → ECS vía CloudFormation, incluyendo tareas programadas y rollbacks.
- Construí RBAC y permisos por plan sincronizados con las suscripciones de Stripe.
- Soy responsable del esquema MySQL/Prisma y escribí un runner reanudable en TypeScript para backfills en producción.
- Armé el flujo agéntico del equipo: los PR mergeados pasaron de unos 18 a unos 100 por mes desde marzo de 2026, 770 en total, la mayor parte en un equipo de seis ingenieros.

### SDET @ FloQast (SaaS contable) — Contrato · Remoto
Jun 2026 – Presente

- Construí un seeder declarativo de base de datos que permite correr más de 1.000 pruebas end-to-end de Playwright y Selenium contra un entorno de desarrollo real.
- Armé cuentas de prueba aisladas con sus registros de MongoDB, almacenamiento en Dropbox y Box y feature flags de Harness, y documenté el seeder para el equipo.

### Desarrollador Frontend @ Apotheca — Contrato · Remoto
May 2025 – Feb 2026

- Mantuve el servidor Next.js detrás de una tienda headless de BigCommerce con contenido en Prismic, recortando cerca de 1 MB del peso de la página.
- Rehíce el flujo del carrito sobre un store de Zustand.

### Ingeniero Full-Stack @ Gometrixs — Santa Cruz, Bolivia
Jun 2024 – Abr 2025

- Lideré el desarrollo de Trippin, un sistema de gestión de propiedades hecho desde cero, y definí los estándares de código y la revisión del equipo.
- Migré el código de JavaScript a TypeScript y corregí contabilidad y reportes en el ERP de la empresa.

### Ingeniero Full-Stack @ Viacon Tours — Santa Cruz, Bolivia
Sep 2023 – Abr 2024

- Colaboré en el ERP interno sobre microservicios en Laravel, incluida su migración de JavaScript a TypeScript y de PHP 7 a PHP 8.
- Introduje la revisión de código y las convenciones del equipo.

### Ingeniero Full-Stack @ Freelance — Remoto
Feb 2023 – Jul 2023

- Construí proyectos full-stack en Laravel y Vue para distintos clientes.

## Educación

### Ingeniería de Sistemas @ Universidad Franz Tamayo — Cursada completa, tesis pendiente
2020 – 2024

### Ciencias de la Computación @ Universidad de Buenos Aires (UBA)
2018 – 2019

## Proyectos

### Remote Claude @ TypeScript, PWA — github.com/99Arrzel/remote-claude

PWA autoalojada para manejar sesiones de Claude Code desde cualquier dispositivo.

### zreview @ TypeScript — github.com/99Arrzel/zreview

Revisá PR de GitHub en la vista de diff de tu editor desde un checkout real, para que los imports y los tipos resuelvan.

### BCP Bolivia QR Payments @ Python, ADB — github.com/99Arrzel/BCP-ADB-BOLIVIA

Genera QR de pago bancario automatizando la app de Android por ADB, para un banco sin API pública.
`;

/** Seed for "Start a blank CV". */
export const BLANK_CV = `---
name: Your Name
title: Your Title
location: City, Country
email: you@example.com
links:
  - github.com/you
template: ledger
page: A4
density: tight
accent: #2f62c8
---

## Summary

One or two sentences on what you build and who for.

## Experience

### Job Title @ Company — Remote
Jan 2024 – Present

- Achievement with a number in it, because numbers are what get read.

## Skills

**Languages:**
**Infrastructure:**

## Education

### Degree @ Institution
2018 – 2022
`;
