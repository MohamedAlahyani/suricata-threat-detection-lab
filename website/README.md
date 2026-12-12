# Advanced Configuration of the Suricata IPS

LAB-28 university report by **Mohamed Alahyani** and **Mouad Hassari**. The report compares passive IDS with selective inline IPS using harmless HTTP requests. It includes a separately labeled browser simulation and a nine-minute presentation with one minute of buffer.

## Run locally

Use Node.js 22 or newer and pnpm 10.32.1. On a machine without pnpm, use `npx --yes pnpm@10.32.1` in place of `pnpm`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. The build is a static export in `out/`. Use `pnpm preview` to serve the generated files locally at `http://127.0.0.1:4173`.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:browser
```

## Stack

Next.js App Router 16.5.1, React 19.3.1, strict TypeScript 5.9.3, Tailwind CSS 4.3.5, shadcn/ui (registry-generated button), Recharts 3.11.3, Lucide React 1.90.0, Motion 15.0.2 and GSAP 3.15.1. The lockfile records the dependency tree. The report chapters use typed content records so navigation and search reuse the same headings and descriptions. No environment variables, database, authentication or runtime data service are required.

The site loads Cabinet Grotesk from [Fontshare](https://www.fontshare.com/fonts/cabinet-grotesk) with an Arial fallback. The generated cover illustration is stored as a local WebP.

## Routes and data

- `/implementation/` is the chronological Project Development chapter, from the first two guests through the final system. Its sections live in `src/content/development.ts`.
- `/architecture/` compares four stages from the original single segment to the inline sensor. `/technology/`, `/detection-prevention/` and `/reliability/` explain the engine, policy and recovery.
- `/`, `/introduction/`, `/state-of-the-art/`, `/evaluation/`, `/conclusion/` and `/references/` introduce, interpret and document the work. Chapter sections live in `src/content/report.ts`.
- `/experiments/` is the implementation traceability appendix with 16 filterable records. See `src/data/experiments.ts`.
- `/results/` reads the authoritative aggregates and conversation transcription in `src/data/metrics/http.json`. Scenario IDs identify cohorts. Unknown values stay nullable. All counts retain their denominators. Scan reporting is qualitative.
- `/evidence/` uses the experiment records for methodology and findings and the manifest in `src/data/evidence.ts` for reviewed source metadata. Static EVE parsing and filtering are in `src/lib/evidence.ts`. The explorer uses an allowlisted LAB-27 extract. React renders the JSON as text.
- `/demonstration/` models two policy outcomes locally. `/presentation/` reuses the topology, demonstration and results. Arrow keys, Page Up/Down, Home/End, full screen and an optional elapsed timer support delivery.
- `src/components/` holds layout, documentation, architecture, experiments, charts, evidence and presentation components. `tests/` includes data validation, isolated synthetic EVE fixtures and Chromium tests against the exported pages.

## Evidence integration

Follow [EVIDENCE_TODO.md](EVIDENCE_TODO.md). Feed only sanitized, approved text to the EVE parser for publication. Store the resulting events and skipped line numbers in `src/data/reviewed-eve.ts`. The parser returns skipped line numbers and leaves its input intact. Review the event `raw` objects as well as display fields because the explorer includes expandable JSON. When an approved screenshot becomes available, add it under `public/evidence/`, register the approved path in the evidence manifest and render it with `EvidenceImage`.

The LAB-27 client, server and alert exports support Mohamed’s matched series within the shared comparison. The static explorer contains six sanitized LAB-27 alerts. Mouad’s repository records support the tuning metrics and the reviewed VM exports support the observed scan decisions and availability controls. The 14 offline parser and metrics tests passed on rerun. The pooled HTTP totals, full VM parse totals and exact LAB-29 reboot counters retain team-reported provenance. LAB-26 is a partially implemented prototype. Draft first-person perspectives require both authors’ review.

## Vercel deployment

1. Import the `lab28-documentation-website` branch of `MohamedAlahyani/suricata-threat-detection-lab`. Select `website/` as the Vercel Root Directory.
2. In Vercel, import the GitHub repository with the **Next.js** preset. Select Node.js 22 or newer. Use `pnpm install --frozen-lockfile` for install and `pnpm build` for build. The static export output directory is `out`.
3. Configure the authorized report branch as the production branch. Deploy the reviewed report and choose deployment protection settings that allow unauthenticated access to the production site.
4. Open the production URL from an incognito browser. Verify the home page and direct links to `/results/` and `/presentation/` without signing in. Use the actual verified URL in the submission.

See the [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports) and [Vercel Next.js documentation](https://vercel.com/docs/frameworks/full-stack/nextjs).

Deployment and academic submission are pending. The hosted report has no connection to the isolated VMs.
