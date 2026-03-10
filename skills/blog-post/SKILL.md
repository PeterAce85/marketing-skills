---
name: blog-post
description: Write and edit blog posts following Aceable's tone, SEO best practices, and content structure standards. Use when writing blog posts, editing drafts, creating article content, or need help with blog writing for Aceable.
---

# Blog Post Writer

Write and edit blog posts that align with Aceable's brand voice, follow SEO best practices, and engage the target audience.

**Usage**: `/blog-post $ARGUMENTS`

**Examples**:
- `/blog-post 5 tips for new teen drivers`
- `/blog-post how to parallel park step by step`
- `/blog-post Texas drivers ed requirements 2026`

---

## Before You Begin

Load brand context:
- Review `../brand-voice/SKILL.md` for voice and tone
- Reference `../brand-voice/PERSONAS.md` for the target audience
- Check `SEO_CHECKLIST.md` for optimization requirements

---

## Writing Process

### Step 1: Identify the Framework
Based on `$ARGUMENTS`, determine:
- **Topic and angle**
- **Target persona** (Teen Taylor, Parent Pat, etc.)
- **Content type** (how-to, listicle, state guide, comparison, FAQ)
- **Primary keyword** to target
- **Content goal** (awareness, consideration, conversion)

### Step 2: Structure the Post

Every blog post follows this structure:

```
Title (H1) — include primary keyword, Title Case
├── Introduction (2–3 sentences: hook + context + promise)
├── H2: Main Section 1
│   ├── Content (2–3 short paragraphs)
│   └── H3: Subsections if needed
├── H2: Main Section 2
│   ├── Content
│   └── H3: Subsections
├── H2: Main Section 3
│   └── Content
├── H2: [Optional] FAQ Section
│   └── H3 per question (target featured snippets)
└── Conclusion + CTA (2–3 sentences)
```

### Step 3: Write with Brand Voice

Apply these rules while writing:

**Paragraphs**: Max 2–3 sentences. One idea per paragraph.

**Sentences**: Active voice. Short and clear. Vary length for rhythm.

**Vocabulary**: Use Aceable's preferred terms (see brand-voice skill).

**Tone**: Match the Tone Spectrum for blog posts — informative and friendly, like explaining to a friend.

**POV**: Second person ("you") for advice. First person plural ("we") when referencing Aceable.

**Transitions**: Natural flow between sections. No forced segues.

### Step 4: Optimize for SEO

Follow the checklist in `SEO_CHECKLIST.md`. Key requirements:
- Primary keyword in title, first paragraph, one H2, and conclusion
- Secondary keywords in H2s and body naturally
- Meta title (60 chars) and meta description (155 chars)
- Internal links to related Aceable content
- Alt text suggestions for any images

### Step 5: Add the CTA

Every post ends with a clear, persona-appropriate CTA:
- **Awareness posts**: Soft CTA ("Learn more about...")
- **Consideration posts**: Medium CTA ("See how Aceable can help...")
- **Conversion posts**: Direct CTA ("Start your course free today")

---

## Blog Post Formatting Rules

- **Headers**: H1 = Title Case, H2–H6 = Sentence case
- **Bold**: Use for key takeaways and important terms
- **Lists**: Bullet points for 3+ items, numbered for sequential steps
- **Links**: Descriptive anchor text (never "click here")
- **Images**: Suggest placement and alt text
- **Pull quotes**: Highlight one key insight per post
- **Word count**: 800–1,500 words unless otherwise specified

---

## Output Format

When generating a blog post, output:

```markdown
# [Title]

**Meta Title**: [60 chars max]
**Meta Description**: [155 chars max]
**URL Slug**: /blog/[slug]
**Target Keyword**: [primary keyword]
**Target Persona**: [persona name]
**Estimated Read Time**: [X] min

---

[Full blog post content with H2/H3 structure]

---

**Internal Links Suggested**:
- [Link text] → [target page]

**Image Suggestions**:
- Hero: [description]
- In-body: [description and placement]
```

---

## Editing Mode

When editing an existing draft (if user provides content to edit):

1. Check brand voice alignment
2. Verify SEO optimization (see SEO_CHECKLIST.md)
3. Tighten paragraphs (max 2–3 sentences)
4. Strengthen the hook
5. Improve CTA
6. Flag any accuracy concerns (especially state-specific claims)

Provide tracked changes with explanations for major edits.
