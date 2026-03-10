# Marketing Skills Library — Handoff

## Project Location
- **Local**: `/Users/peterrowley/Documents/AI Exploration/marketing-claude-skills`
- **Remote**: https://github.com/aceable-ai/mktg-skills
- **Showcase site**: https://aceable-ai.github.io/mktg-skills/ (needs GitHub Pages enabled — Settings > Pages > deploy from `main` / `docs`)

## What This Is
A Claude Code skills plugin for Aceable's marketing team. Provides 7 slash commands (`/content-brief`, `/blog-post`, `/seo-optimize`, `/campaign-brief`, `/ad-copy`, `/social-post`, `/content-calendar`) that generate brand-consistent marketing content. Brand voice guidelines are automatically baked into every command.

## How It Works
- **Source skills** live in `skills/` as directories with multiple `.md` files (SKILL.md + reference docs like TEMPLATES.md, PLATFORM_SPECS.md, etc.)
- **`brand-voice/`** is the foundation skill (not user-invocable) — defines Aceable's tone, vocabulary, messaging pillars, and 5 audience personas
- **`bin/install.js`** is the npx installer that merges each skill's files into a single flat `.md`, prepends brand-voice content, and writes to `.claude/commands/` in the user's project
- **`docs/index.html`** is the GitHub Pages showcase site (dark theme matching the finance-skills-library style)

## Install Command
```
npx github:aceable-ai/mktg-skills
```
This produces 7 flat files in `.claude/commands/`:
`ad-copy.md`, `blog-post.md`, `campaign-brief.md`, `content-brief.md`, `content-calendar.md`, `seo-optimize.md`, `social-post.md`

## Key Files
| File | Purpose |
|------|---------|
| `bin/install.js` | npx installer — merges skills into flat .md commands |
| `skills/brand-voice/` | Voice principles, tone spectrum, vocabulary, 5 personas |
| `skills/*/SKILL.md` | Core skill instructions with frontmatter |
| `skills/*/` (other .md) | Reference files (templates, checklists, platform specs) |
| `docs/index.html` | Showcase website (dark theme, Press Start 2P title) |
| `package.json` | npm config with `bin` field for npx execution |
| `.claude-plugin/` | Plugin metadata (plugin.json, marketplace.json) |
| `CLAUDE.md` | Project context for Claude Code sessions in this repo |

## What's Done
- [x] 8 skills across 4 categories (brand-voice + 7 user-invocable)
- [x] npx installer writing flat .md files to `.claude/commands/`
- [x] Brand voice embedded in every command automatically
- [x] Showcase website matching finance-skills-library design
- [x] Pushed to GitHub

## What's Not Done / Next Steps
- [ ] **Enable GitHub Pages** — go to repo Settings > Pages, set source to `main` branch, `/docs` folder
- [ ] **Brand voice refinement** — current content uses reasonable Aceable defaults; should be reviewed against actual brand guidelines
- [ ] **User testing** — have marketing team members run the installer and try each command
- [ ] **Finance installer fix** — the finance-skills-library at `/Users/peterrowley/Documents/AI Exploration/Claude Projects/Finance Claude Skills` has the same `.claude/skills/` bug; needs the same flat-file update
- [ ] **Persona validation** — the 5 personas (Teen Taylor, Parent Pat, Adult Alex, Ticket Tom, Realtor Riley) need review from the team
- [ ] **Add evaluations** — test scenarios for each skill (the n8n-mcp-skills plugin has an `evaluations/` directory as reference)

## Sister Project
The finance team has an identical setup:
- **Local**: `/Users/peterrowley/Documents/AI Exploration/Claude Projects/Finance Claude Skills`
- **Remote**: https://github.com/aceable-ai/finance-skills-library
- **Showcase**: https://aceable-ai.github.io/finance-skills-library/
- **Note**: Its installer still has the old `.claude/skills/` nested-directory pattern and needs the same fix applied here
