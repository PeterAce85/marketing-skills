---
name: content-calendar
description: Plan content calendars with themes, posting cadence, and platform mix. Use when planning content schedules, creating editorial calendars, organizing content themes, or building publishing timelines for marketing.
---

# Content Calendar Planner

Plan structured content calendars for Aceable's marketing channels. Calendars align with brand pillars, seasonal opportunities, and audience behavior.

**Usage**: `/content-calendar $ARGUMENTS`

**Examples**:
- `/content-calendar Q2 2026 social media plan`
- `/content-calendar blog content calendar for summer drivers ed push`
- `/content-calendar March content plan for all channels`

---

## Before You Begin

Load brand context:
- Review `../brand-voice/SKILL.md` for voice and tone
- Reference `../brand-voice/PERSONAS.md` for audience targeting and seasonal notes
- Check `PLANNING_GUIDE.md` for theme ideas and cadence recommendations

---

## Calendar Planning Process

### Step 1: Define the Scope
From `$ARGUMENTS`, identify:
- **Time period**: Week, month, quarter
- **Channels**: Blog, social (which platforms), email, or all
- **Product focus**: Drivers ed, defensive driving, real estate, or mixed
- **Campaign tie-ins**: Any active campaigns to support?

### Step 2: Set Themes

Each week or month should have a theme that ties content together:

| Week | Theme | Pillar | Product |
|------|-------|--------|---------|
| Week 1 | [Theme name] | [Pillar] | [Product] |
| Week 2 | [Theme name] | [Pillar] | [Product] |
| Week 3 | [Theme name] | [Pillar] | [Product] |
| Week 4 | [Theme name] | [Pillar] | [Product] |

Themes should rotate through:
- Content pillars (Educational, Relatable, Inspirational, Promotional, Community)
- Product lines
- Funnel stages (awareness → consideration → conversion)

### Step 3: Map Content to Calendar

For each day/week, specify:
- **Date**
- **Channel** (Blog, Instagram, LinkedIn, TikTok, X, Email)
- **Content type** (Post, Reel, Carousel, Thread, Blog, Newsletter)
- **Topic / Title**
- **Target persona**
- **CTA**
- **Status** (Idea, Drafted, In Review, Scheduled, Published)

### Step 4: Balance the Mix

Ensure the calendar follows these ratios:

**Content Pillar Mix**:
| Pillar | Target % |
|--------|----------|
| Educational | 40% |
| Relatable | 25% |
| Inspirational | 15% |
| Promotional | 15% |
| Community | 5% |

**Funnel Stage Mix**:
| Stage | Target % |
|-------|----------|
| Awareness (TOFU) | 50% |
| Consideration (MOFU) | 30% |
| Conversion (BOFU) | 20% |

---

## Output Format

```markdown
# Content Calendar: [Time Period]

## Overview
- **Period**: [Start] — [End]
- **Channels**: [List]
- **Primary Product**: [Product line]
- **Campaign Tie-ins**: [Active campaigns]

## Monthly Themes
| Week | Theme | Focus |
|------|-------|-------|
| [dates] | [Theme] | [Details] |

## Calendar

### Week of [Date]
**Theme**: [Theme Name]

| Day | Channel | Type | Topic | Persona | CTA | Status |
|-----|---------|------|-------|---------|-----|--------|
| Mon | Blog | How-to | [Title] | [Persona] | [CTA] | Idea |
| Tue | Instagram | Reel | [Topic] | [Persona] | [CTA] | Idea |
| Wed | LinkedIn | Post | [Topic] | [Persona] | [CTA] | Idea |
| Thu | TikTok | Video | [Topic] | [Persona] | [CTA] | Idea |
| Fri | X | Thread | [Topic] | [Persona] | [CTA] | Idea |

[Repeat for each week]

## Content Mix Analysis
| Metric | Target | Actual |
|--------|--------|--------|
| Educational % | 40% | [X]% |
| Relatable % | 25% | [X]% |
| Inspirational % | 15% | [X]% |
| Promotional % | 15% | [X]% |
| Community % | 5% | [X]% |

## Key Dates & Hooks
- [Date]: [Holiday, event, or seasonal hook]
- [Date]: [Product launch or campaign milestone]

## Notes
- [Any special considerations]
```

---

## Posting Cadence Recommendations

| Channel | Frequency | Best Days | Best Times |
|---------|-----------|-----------|------------|
| Blog | 2–3x/week | Tue, Wed, Thu | 10 AM ET |
| Instagram | 4–5x/week | Mon–Fri | 11 AM–1 PM ET |
| LinkedIn | 2–3x/week | Tue, Wed, Thu | 7–9 AM ET |
| TikTok | 3–5x/week | Mon–Sat | 6–10 PM ET |
| X | 3–5x/week | Mon–Fri | 8 AM, 12 PM, 5 PM ET |
| Email | 1–2x/week | Tue, Thu | 10 AM ET |

---

## Quality Checks

- [ ] Every week has a clear theme
- [ ] Content pillar mix is balanced (within 5% of targets)
- [ ] All major personas represented across the period
- [ ] No more than 2 promotional posts in a row on any channel
- [ ] Key dates and seasonal hooks are included
- [ ] Funnel stages are balanced
- [ ] Each post has a clear CTA
- [ ] Cross-channel content creates a cohesive story
