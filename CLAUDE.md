# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

**marketing-claude-skills** is a collection of Claude Code skills built for Aceable's marketing team. It provides expert guidance for content creation, campaign planning, social media, and brand voice consistency.

**Repository**: https://github.com/aceable-ai/mktg-skills

## Repository Structure

```
mktg-skills/
├── bin/                       # npx installer
│   └── install.js
├── .claude-plugin/            # Claude Code plugin configuration
│   ├── plugin.json
│   └── marketplace.json
├── skills/                    # Individual skill implementations
│   ├── brand-voice/           # Foundation skill (auto-loaded, not user-invocable)
│   ├── content-brief/         # Content brief generation
│   ├── blog-post/             # Blog post writing/editing
│   ├── seo-optimize/          # SEO audit and optimization
│   ├── campaign-brief/        # Campaign strategy documents
│   ├── ad-copy/               # Paid channel ad copy
│   ├── social-post/           # Social media content
│   └── content-calendar/      # Content calendar planning
├── docs/                      # GitHub Pages showcase site
│   └── index.html
├── package.json               # npm package config (for npx installer)
├── README.md
└── CLAUDE.md
```

## The 8 Skills

### Brand & Strategy
1. **brand-voice** (background skill) — Defines Aceable's brand voice, tone, audience personas. Auto-loaded by other skills.

### Content Creation
2. **content-brief** — Generate structured content briefs with audience, keywords, messaging
3. **blog-post** — Write/edit blog posts with Aceable tone and SEO best practices
4. **seo-optimize** — Audit and optimize content for search performance

### Campaign & Ads
5. **campaign-brief** — Create campaign strategy documents with objectives, audiences, KPIs
6. **ad-copy** — Generate ad copy for Google Ads, Meta, display with A/B variants

### Social Media
7. **social-post** — Create platform-specific social content (Instagram, LinkedIn, TikTok, X)
8. **content-calendar** — Plan content calendars with themes and posting cadence

## Key Design Decisions

- **brand-voice** is `user-invocable: false` — it auto-loads when other marketing skills run
- Each skill uses `$ARGUMENTS` for flexible invocation (e.g., `/blog-post electric vehicles for teens`)
- Reference files (TEMPLATES.md, PLATFORM_SPECS.md, etc.) keep SKILL.md focused
- All content skills inherit Aceable's brand voice automatically

## Working with This Repository

### Installation
Users install skills into their project via:
```
npx github:aceable-ai/mktg-skills
```
This copies all skill files into `.claude/commands/` in the current project.

### When Adding New Skills
1. Create skill directory under `skills/`
2. Write SKILL.md with frontmatter (name, description)
3. Add reference files as needed
4. Add the skill name to the SKILLS array in `bin/install.js`
5. Update the website to include the new skill

### Skill Activation
Skills activate when invoked with slash commands:
- `/blog-post 5 tips for new teen drivers` → blog-post
- `/ad-copy Google Ads for drivers ed` → ad-copy
- `/content-calendar Q2 2026 all channels` → content-calendar
