# Marketing Skills Library

Marketing-focused Claude Code skills for Aceable's team — content creation, campaign planning, social media, and brand voice consistency.

**Showcase**: [aceable-ai.github.io/mktg-skills](https://aceable-ai.github.io/mktg-skills/)

## Skills

| Skill | Category | Description |
|-------|----------|-------------|
| `brand-voice` | Brand & Strategy | Aceable's brand voice, tone guidelines, and audience personas (auto-loaded) |
| `content-brief` | Content Creation | Generate structured content briefs |
| `blog-post` | Content Creation | Write/edit blog posts with SEO best practices |
| `seo-optimize` | Content Creation | Audit and optimize content for search |
| `campaign-brief` | Campaign & Ads | Create campaign strategy documents |
| `ad-copy` | Campaign & Ads | Generate ad copy with A/B variants |
| `social-post` | Social Media | Create platform-specific social content |
| `content-calendar` | Social Media | Plan content calendars with themes |

## Installation

Run this in your project root:

```bash
npx github:aceable-ai/mktg-skills
```

This installs 7 slash commands (with brand voice baked in) to `.claude/commands/` in your project.

## Usage

```bash
# Generate a content brief
/content-brief drivers ed for teens in Texas

# Write a blog post
/blog-post 5 tips for new drivers

# Create ad copy
/ad-copy Google Ads for defensive driving course

# Plan social media
/social-post Instagram reel about parallel parking tips

# Plan a content calendar
/content-calendar Q2 2026 drivers ed awareness
```

## How It Works

The `brand-voice` skill automatically loads when any other marketing skill is invoked, ensuring all output follows Aceable's brand guidelines. Each skill includes reference files with templates, checklists, and platform-specific guidance.

## License

MIT
