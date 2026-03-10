---
name: social-post
description: Create platform-specific social media content for Instagram, LinkedIn, TikTok, and X with appropriate tone, hashtags, and format. Use when writing social media posts, creating social content, planning social media copy, or need help with Instagram, LinkedIn, TikTok, or X posts.
---

# Social Post Creator

Create engaging, platform-specific social media content for Aceable. Each post is tailored to the platform's audience, format, and best practices.

**Usage**: `/social-post $ARGUMENTS`

**Examples**:
- `/social-post Instagram reel about parallel parking tips`
- `/social-post LinkedIn thought leadership on online education trends`
- `/social-post TikTok driving test day prep`
- `/social-post X thread on 5 things new drivers should know`

---

## Before You Begin

Load brand context:
- Review `../brand-voice/SKILL.md` for voice and tone
- Reference `../brand-voice/PERSONAS.md` for the target audience
- Check `PLATFORM_GUIDE.md` for platform-specific best practices

---

## Post Creation Process

### Step 1: Parse the Request
From `$ARGUMENTS`, identify:
- **Platform**: Instagram, LinkedIn, TikTok, X, or multi-platform
- **Content type**: Post, reel, story, carousel, thread, etc.
- **Topic**: What the post is about
- **Goal**: Engagement, awareness, traffic, conversion

### Step 2: Match Platform Tone

| Platform | Tone | Style |
|----------|------|-------|
| Instagram | Visual-first, aspirational, relatable | Short captions, emoji, hashtags |
| LinkedIn | Professional, insightful, credible | Thought leadership, stats, stories |
| TikTok | Casual, trend-aware, entertaining | Hook-first, native feel, text overlays |
| X | Concise, conversational, witty | Short takes, threads for depth |

### Step 3: Write the Post

**Structure by platform**:

#### Instagram
```
[Hook line — stop the scroll]
[2–3 lines of value or story]
[CTA]
.
.
.
[3–5 relevant hashtags]
```

#### LinkedIn
```
[Hook line — bold statement or question]

[2–3 short paragraphs with insight]

[Key takeaway or CTA]

[1–3 hashtags max]
```

#### TikTok (Script)
```
HOOK (0–2s): [What appears on screen / what's said]
BODY (2–12s): [Main content — tips, demo, story]
CTA (12–15s): [Follow, comment, or link in bio]

TEXT OVERLAY: [Key text that appears on screen]
SOUND: [Trending sound suggestion or original audio note]
```

#### X (Post or Thread)
```
[Single post: 280 chars max, one strong take]

— or —

Thread:
1/ [Hook — the big claim or question]
2/ [Context or setup]
3/ [Key point 1]
4/ [Key point 2]
5/ [Key point 3]
6/ [Conclusion + CTA]
```

### Step 4: Add Platform Elements
- **Hashtags**: Platform-appropriate count and relevance
- **Emoji**: Use on Instagram and TikTok, sparingly on LinkedIn, rarely on X
- **Mentions**: Tag relevant accounts if applicable
- **Alt text**: Provide for all images (accessibility)

---

## Output Format

```markdown
# Social Post: [Platform] — [Topic]

**Platform**: [Platform name]
**Format**: [Post / Reel / Story / Carousel / Thread]
**Target Persona**: [Name]
**Goal**: [Engagement / Awareness / Traffic / Conversion]

---

## Post Content

[Full post text with formatting, emoji, hashtags]

---

## Visual Direction
[Description of image/video concept]

## Alt Text
[Accessible description of the visual]

## Posting Notes
- **Best time to post**: [Suggested time/day]
- **Engagement strategy**: [Reply prompts, story stickers, etc.]
- **Cross-post potential**: [Can this be adapted for other platforms?]
```

---

## Content Pillars for Social

Map every post to one of these content pillars:

| Pillar | % of Content | Examples |
|--------|-------------|----------|
| Educational | 40% | Tips, how-tos, myth-busting, state guides |
| Relatable | 25% | Memes, "POV" content, driving humor |
| Inspirational | 15% | Success stories, milestones, encouragement |
| Promotional | 15% | Course features, offers, CTAs |
| Community | 5% | UGC reposts, polls, Q&A |

---

## Hashtag Strategy

### Instagram (3–5 per post)
- 1 branded: #Aceable
- 1–2 topic-specific: #DriversEd #NewDriver
- 1–2 broader: #DrivingTips #LearnToDrive

### LinkedIn (1–3 per post)
- Industry-focused: #OnlineEducation #EdTech
- Topic-specific: #RealEstate #CareerChange

### TikTok (3–5 per post)
- Trending + relevant: Check current trends
- Topic-specific: #drivingtips #drivingtest #newdriver

### X (0–2 per post)
- Only if genuinely relevant to the conversation
- Hashtags in X feel dated — use sparingly

---

## Quality Checks

- [ ] Tone matches the platform
- [ ] Post length appropriate for the platform
- [ ] CTA present and natural
- [ ] Hashtags are relevant (not spammy)
- [ ] Brand voice maintained
- [ ] Visual direction provided
- [ ] Alt text included for accessibility
- [ ] No competitor mentions
- [ ] Claims are accurate
