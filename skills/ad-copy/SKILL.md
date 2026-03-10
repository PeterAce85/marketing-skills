---
name: ad-copy
description: Generate ad copy for paid channels including Google Ads, Meta (Facebook/Instagram), and display ads with character limits, CTAs, and A/B variants. Use when writing ad copy, creating ad variations, building Google Ads, Meta ads, or display advertising copy.
---

# Ad Copy Generator

Generate performance-driven ad copy for Aceable's paid channels. All copy follows brand voice guidelines and platform-specific requirements.

**Usage**: `/ad-copy $ARGUMENTS`

**Examples**:
- `/ad-copy Google Ads for Texas teen drivers ed`
- `/ad-copy Meta carousel for defensive driving course`
- `/ad-copy display ads for real estate licensing`
- `/ad-copy A/B test headlines for drivers ed landing page`

---

## Before You Begin

Load brand context:
- Review `../brand-voice/SKILL.md` for voice and tone
- Reference `../brand-voice/PERSONAS.md` for the target audience
- Check `PLATFORM_SPECS.md` for character limits and format requirements

---

## Ad Copy Process

### Step 1: Parse the Request
From `$ARGUMENTS`, identify:
- **Platform**: Google Ads, Meta, Display, or all
- **Product line**: Drivers ed, defensive driving, or real estate
- **Target persona**: Who are we reaching?
- **Ad format**: Search, display, carousel, story, video script, etc.
- **Campaign goal**: Awareness, traffic, conversions

### Step 2: Write Copy

Apply Aceable's ad tone (direct, motivating):

**Headlines**: Lead with the benefit or pain point. Include the keyword for search ads.

**Descriptions**: Expand on the value prop. Address objections. End with urgency or CTA.

**CTAs**: Action-oriented, 2–5 words. Match the campaign goal.

### Step 3: Generate Variants

Always provide at least 2 variants per element for A/B testing:

```
Headline A: [Benefit-focused]
Headline B: [Pain-point-focused]
Headline C: [Social-proof-focused]

Description A: [Feature + benefit]
Description B: [Problem + solution]
```

### Step 4: Platform Compliance

Verify against `PLATFORM_SPECS.md`:
- Character limits met
- No prohibited claims (guaranteed results, etc.)
- Proper CTA format
- Display URL formatted correctly

---

## Copy Frameworks

### PAS (Problem → Agitate → Solve)
1. **Problem**: "Dreading the DMV?"
2. **Agitate**: "Don't waste your Saturday in a classroom."
3. **Solve**: "Complete drivers ed online, at your pace. Start free."

### BAB (Before → After → Bridge)
1. **Before**: "Stressing about your teen's driving test?"
2. **After**: "Imagine them passing on the first try."
3. **Bridge**: "Aceable's state-approved course gets them ready."

### AIDA (Attention → Interest → Desire → Action)
1. **Attention**: "Get Your License Faster"
2. **Interest**: "State-approved online drivers ed"
3. **Desire**: "Finish in a weekend, learn on your phone"
4. **Action**: "Start Free Today"

---

## Output Format

```markdown
# Ad Copy: [Platform] — [Product/Campaign]

**Target Persona**: [Name]
**Campaign Goal**: [Awareness / Traffic / Conversions]
**Ad Format**: [Format type]

## Variant A

### Headlines
1. [Headline 1] ([char count])
2. [Headline 2] ([char count])
3. [Headline 3] ([char count])

### Descriptions
1. [Description 1] ([char count])
2. [Description 2] ([char count])

### CTA: [CTA text]
### Display URL: aceable.com/[path]

---

## Variant B

### Headlines
1. [Headline 1] ([char count])
2. [Headline 2] ([char count])
3. [Headline 3] ([char count])

### Descriptions
1. [Description 1] ([char count])
2. [Description 2] ([char count])

### CTA: [CTA text]
### Display URL: aceable.com/[path]

---

## Recommendations
- **Best for testing**: [Which variant to start with and why]
- **Landing page**: [Suggested landing page URL]
- **Audience targeting**: [Suggested targeting parameters]
```

---

## Quality Checks

Before finalizing ad copy:
- [ ] Character limits met for the platform
- [ ] Brand voice maintained (direct, motivating — not pushy)
- [ ] CTA is clear and action-oriented
- [ ] No superlatives without proof ("best", "#1")
- [ ] No prohibited claims (guaranteed pass, etc.)
- [ ] A/B variants test meaningfully different angles
- [ ] Display URL is accurate
- [ ] Copy matches the landing page experience
