---
name: content-brief
description: Generate structured content briefs with target audience, keywords, messaging pillars, and Aceable brand guidelines. Use when planning content, creating briefs, outlining articles, or preparing content strategy documents.
---

# Content Brief Generator

Generate comprehensive content briefs for Aceable marketing content. Every brief is aligned with Aceable's brand voice and messaging pillars.

**Usage**: `/content-brief $ARGUMENTS`

**Examples**:
- `/content-brief drivers ed for teens in Texas`
- `/content-brief defensive driving course benefits`
- `/content-brief how to pass your driving test`

---

## Before You Begin

Load the brand-voice skill context:
- Review `../brand-voice/SKILL.md` for voice and tone guidelines
- Reference `../brand-voice/PERSONAS.md` to identify the target persona
- Apply appropriate tone from the Tone Spectrum

---

## Brief Generation Process

### Step 1: Understand the Topic
Parse `$ARGUMENTS` to identify:
- **Topic**: The subject matter
- **Product line**: Drivers ed, defensive driving, or real estate
- **Target persona**: Which persona (Teen Taylor, Parent Pat, etc.) is the primary audience

### Step 2: Keyword Research Framework
Suggest keywords organized by intent:

| Intent | Example Keywords |
|--------|-----------------|
| Informational | "how to get a drivers license in [state]" |
| Commercial | "best online drivers ed course" |
| Transactional | "drivers ed course sign up" |
| Navigational | "aceable drivers ed login" |

Include:
- 1 primary keyword (target in title and H1)
- 3–5 secondary keywords (use in H2s and body)
- 5–10 related/long-tail keywords (sprinkle naturally)

### Step 3: Generate the Brief

Output the brief using the template in `TEMPLATES.md`.

---

## Brief Output Structure

Every content brief must include:

1. **Title Options** (3 variations)
2. **Target Persona** (from PERSONAS.md)
3. **Content Goal** (awareness, consideration, conversion)
4. **Primary Keyword** + search volume estimate
5. **Secondary Keywords**
6. **Messaging Pillar Alignment** (which of the 5 pillars this supports)
7. **Outline** (H2/H3 structure with key points per section)
8. **Competitor Content Gap** (what's missing from current top results)
9. **CTA** (aligned with content goal and persona)
10. **Internal Linking Opportunities**
11. **Content Length Recommendation**
12. **Tone Guidance** (specific to this piece)

---

## Quality Checks

Before finalizing a content brief:

- [ ] Target persona is explicitly identified
- [ ] Keywords match search intent
- [ ] Outline has clear H2/H3 hierarchy
- [ ] At least one messaging pillar is supported
- [ ] CTA matches the content goal
- [ ] Tone matches the channel and persona
- [ ] Aceable's preferred vocabulary is used (see brand-voice)
- [ ] No competitor names mentioned
- [ ] State-specific requirements flagged if relevant

---

## Common Content Types

| Type | Typical Length | Goal | Best For |
|------|---------------|------|----------|
| How-to guide | 1,000–1,500 words | Awareness | SEO traffic |
| Listicle | 800–1,200 words | Awareness | Social sharing |
| State guide | 1,500–2,000 words | Consideration | SEO + conversion |
| Comparison | 1,000–1,500 words | Consideration | Bottom-of-funnel |
| FAQ page | 500–1,000 words | Awareness | Featured snippets |
| Landing page | 300–600 words | Conversion | Paid traffic |

See `TEMPLATES.md` for detailed templates for each content type.
