---
name: seo-optimize
description: Audit and optimize existing content for search performance — meta descriptions, headers, keyword density, internal linking suggestions. Use when optimizing content for SEO, auditing pages, improving search rankings, or checking keyword optimization.
---

# SEO Optimizer

Audit and optimize existing Aceable content for search engine performance. Provides actionable recommendations for improving organic visibility.

**Usage**: `/seo-optimize $ARGUMENTS`

**Examples**:
- `/seo-optimize [paste content or URL description]`
- `/seo-optimize check keyword density for "texas drivers ed"`
- `/seo-optimize audit our defensive driving landing page`

---

## Before You Begin

Load brand context:
- Review `../brand-voice/SKILL.md` — SEO optimizations must maintain brand voice
- Reference `AUDIT_CRITERIA.md` for the full scoring rubric

---

## Audit Process

### Step 1: Content Analysis
When the user provides content (pasted text or describes a page):

1. **Identify the primary keyword** — What query should this page rank for?
2. **Identify secondary keywords** — What related queries could this page capture?
3. **Determine search intent** — Informational, commercial, transactional, or navigational?
4. **Identify the target persona** — Who is this content for?

### Step 2: Score the Content
Run through each category in `AUDIT_CRITERIA.md` and score:

| Category | Weight | Max Score |
|----------|--------|-----------|
| Title & Meta | 20% | 20 |
| Headers & Structure | 15% | 15 |
| Keyword Usage | 20% | 20 |
| Content Quality | 20% | 20 |
| Internal Linking | 10% | 10 |
| Technical SEO | 15% | 15 |
| **Total** | **100%** | **100** |

### Step 3: Generate Recommendations
For each category scoring below 80%, provide:
- **Current state**: What exists now
- **Issue**: What's wrong
- **Recommendation**: Specific fix with example text
- **Priority**: High / Medium / Low

---

## Output Format

```markdown
# SEO Audit: [Page Title or Topic]

## Summary
- **Overall Score**: [X]/100
- **Primary Keyword**: [keyword]
- **Search Intent**: [type]
- **Target Persona**: [name]

## Scores by Category
| Category | Score | Grade |
|----------|-------|-------|
| Title & Meta | X/20 | [A/B/C/D/F] |
| Headers & Structure | X/15 | [grade] |
| Keyword Usage | X/20 | [grade] |
| Content Quality | X/20 | [grade] |
| Internal Linking | X/10 | [grade] |
| Technical SEO | X/15 | [grade] |

## Critical Issues (Fix Immediately)
1. [Issue + recommendation]
2. [Issue + recommendation]

## Improvements (High Impact)
1. [Issue + recommendation]
2. [Issue + recommendation]

## Quick Wins (Easy Fixes)
1. [Issue + recommendation]
2. [Issue + recommendation]

## Optimized Content Suggestions

### Suggested Meta Title
[Optimized title, 60 chars max]

### Suggested Meta Description
[Optimized description, 155 chars max]

### Suggested H2 Restructure
[If headers need improvement]

### Keyword Placement Map
[Where to add/adjust keyword usage]

### Internal Linking Opportunities
- Add link to: [page] with anchor text: "[text]"
- Add link from: [page] to this page
```

---

## Optimization Types

### Full Page Audit
Complete scoring across all categories. Use when auditing existing pages.

### Keyword Optimization
Focus on keyword usage, density, and placement. Use when targeting a specific keyword.

### Meta Tag Optimization
Focus on title tags and meta descriptions. Use for bulk meta tag updates.

### Content Structure Audit
Focus on headers, hierarchy, and readability. Use when restructuring content.

### Internal Linking Audit
Focus on link opportunities and anchor text. Use for site-wide linking improvements.

---

## Keyword Density Guidelines

- **Primary keyword**: 1–2% density (roughly 3–5 mentions per 500 words)
- **Secondary keywords**: 0.5–1% each
- **Related terms/synonyms**: Use naturally throughout
- **LSI keywords**: Include contextually related terms

### Keyword Placement Priority
1. Title tag (H1)
2. First paragraph (within first 100 words)
3. At least one H2
4. Last paragraph / conclusion
5. Meta description
6. Image alt text
7. URL slug

**Never**: Stuff keywords unnaturally. If it sounds forced, rewrite the sentence.

---

## Brand Voice Compliance

All SEO optimizations must maintain Aceable's brand voice:
- Don't sacrifice readability for keyword density
- Keep the friendly, approachable tone even in optimized content
- Use Aceable's preferred vocabulary (see brand-voice skill)
- CTAs should still feel natural, not keyword-stuffed
