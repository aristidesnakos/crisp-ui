<p align="center"><img src="apps/v4/public/icon.svg" alt="" width="72" height="72"></p>

# Real Good Site

Parts for sites that teach, onboard and check what people know, live on [realgood.site](https://realgood.site), as a [shadcn registry](https://ui.shadcn.com/docs/registry). Copy any of them into your own project with the stock `shadcn` CLI, or point your AI assistant at the site and have it do that for you.

There is no package to upgrade: you install the source and own it. The blocks are UI only. Sending, storage and access control are yours to build.

## Items

| Item               | What it is                                                          |
| ------------------ | ------------------------------------------------------------------- |
| `status-notify`    | The whole status-and-notify pattern, wired together                 |
| `status-strip`     | Headline number, segmented bar, legend and an action slot           |
| `recipient-roster` | One list of people with a switch per channel                        |
| `table-view`       | Pure helpers: named views with counts, stable sort, selection       |
| `data-table`       | Rows with saved views, live counts, selection and an action slot    |
| `confirm-send`     | Click, confirm with the count, send, "Sent to N"                    |
| `save-bar`         | "Unsaved changes" with Discard and Save, hidden when clean          |
| `approval`         | Pure helpers: settle an approval under an all, any or minimum rule  |
| `approval-step`    | A sign-off with a stated reason, behind an inline confirm           |
| `notify-envelope`  | Pure helpers: roster from lists, list comparison, one-message To/Cc |
| `learning-site` | A whole training site: the six parts below, wired together |
| `site-header` | Brand, links and one action that stays visible |
| `onboarding-form` | One question at a time, with a way back |
| `lesson-sidebar` | Course outline with progress, done and locked lessons |
| `day-agenda` | What is happening day by day, per person |
| `feedback-widget` | A score from 1 to 5 and an optional note |
| `quiz`             | Tap an answer, see at once whether it was right; score and retry    |
| `quiz-lib`         | Pure helpers: grade a pick, tally picks, check your questions       |
| `audit-timeline`   | Read-only "who did what, when, and why" list, grouped by day        |
| `audit-event`      | The `AuditEvent` type and pure helpers for building and grouping    |
| `alert-rules`      | Editor for reminder cadence, escalation and quiet hours             |
| `alert-rules-lib`  | Pure helpers: validate a rule, quiet-hours check, reminders due     |
| `calibration-desk` | The whole See to Record arc on one screen, as a worked example      |

```bash
npx shadcn@latest add https://realgood.site/r/learning-site.json
```

## Develop

Requires Node 20.9+ and pnpm.

```bash
pnpm install
pnpm dev             # docs site on http://localhost:4000
pnpm registry:build  # writes apps/v4/public/r/<name>.json
pnpm typecheck && pnpm lint && pnpm test
pnpm build
```

Registry items are declared in `apps/v4/registry-crisp.template.json` and their source lives in `apps/v4/registry/crisp/`. Cross-item dependencies are absolute URLs, so set `CRISP_REGISTRY_ORIGIN` (or deploy on Vercel, which sets `VERCEL_PROJECT_PRODUCTION_URL`) to the origin the registry is served from before building for production.

## Attribution

Real Good Site (this repository, `crisp-ui`) is a fork of [shadcn/ui](https://github.com/shadcn-ui/ui) and keeps its MIT licence. The docs shell and registry format are theirs; the items under `apps/v4/registry/crisp` are ours. See [LICENSE.md](./LICENSE.md).
