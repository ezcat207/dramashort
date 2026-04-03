# 🧑 Human Tasks - DramaShort MVP

**Last Updated:** 2026-04-02
**Timeline:** 1 month to validation
**Goal:** 100 users, 30% retention, validate demand

---

## ⚠️ CRITICAL: Validate BEFORE Building

**DO NOT skip this. 30 minutes of validation saves 3 weeks of wasted coding.**

### Task 1: Test Premise 1 (Short vs Traditional Drama Fans)
**Time:** 10 minutes
**Where:** Reddit r/CDrama

**Action:**
Post this question:
> "Quick question for the community: Do you watch short dramas (under 90 min total, like the ones on YouTube) or traditional dramas (20+ hours, 30-60 episodes)? Do they feel like different vibes to you?"

**What you're testing:** Are short drama fans a separate audience from traditional C-drama fans?

**Success criteria:**
- ✅ 10+ responses saying "yes, totally different vibes"
- ✅ Comments like "I only watch short dramas, long ones are too much commitment"

**Fail criteria:**
- ❌ Most people say "I watch both, no difference"
- ❌ <5 responses

**If it fails:** Rethink the wedge. You might need to target ALL dramas, not just short ones.

---

### Task 2: Test Premise 2 (Cultural Context is Valuable)
**Time:** 20 minutes
**Where:** Reddit r/CDrama

**Action:**
1. Create a simple webpage with ONE drama (e.g., "The CEO's Cinderella")
2. Make TWO versions:
   - Version A: Just title, YouTube embed, basic info
   - Version B: Same as A + cultural context card explaining "contract marriage" trope
3. Post both links in separate comments on a "recommendation request" thread
4. Track which gets more clicks + engagement

**What you're testing:** Do users care about cultural context, or is it noise?

**Success criteria:**
- ✅ Version B gets 2x+ clicks vs Version A
- ✅ Comments mention the cultural context ("Oh THAT's why!")

**Fail criteria:**
- ❌ No difference in engagement
- ❌ Comments ignore the cultural context

**If it fails:** Drop the cultural layer. Focus on pure taste network (Letterboxd clone without explainers).

---

### Task 3: Test Premise 3 (Users Will Use a New Platform)
**Time:** 10 minutes
**Where:** Reddit r/CDrama

**Action:**
Post this question:
> "Do you use MyDramaList to track what you've watched? If yes, what's missing for short dramas specifically?"

**What you're testing:** Are users frustrated with MyDramaList for short dramas, or is it good enough?

**Success criteria:**
- ✅ 5+ people say "MyDramaList is overwhelming for short dramas"
- ✅ Comments like "I wish there was a simpler version just for short stuff"

**Fail criteria:**
- ❌ Everyone loves MyDramaList, no complaints
- ❌ People don't track dramas at all

**If it fails:** You're competing head-to-head with MyDramaList. Very hard. Consider pivoting to Option A (pure discovery) or Option B (pure community).

---

## ✅ If All 3 Tests Pass → Build the MVP

---

## Week 1: Core Build (20-25 hours)

### Task 4: Set Up Project
**Time:** 1 hour

**Action:**
```bash
cd /Volumes/Lexar/oneweekoneproject/openshort_cc/cdrama
npx create-next-app@latest . --typescript --tailwind --app
```

**Files to create:**
- `lib/dramas.ts` — Import 17 premium dramas from `/Volumes/Lexar/oneweekoneproject/shortdata/cache/manual/`
- `.env.local` — Supabase credentials (create free account at supabase.com)

---

### Task 5: Import Premium Drama Data
**Time:** 2 hours

**Action:**
1. Read `/Volumes/Lexar/oneweekoneproject/shortdata/cache/manual/douban-data.json`
2. Read `/Volumes/Lexar/oneweekoneproject/shortdata/cache/manual/youtube-metadata.json`
3. Read `/Volumes/Lexar/oneweekoneproject/shortdata/analysis/drama-tropes.json`
4. Merge into unified format in `lib/dramas.ts`

**Data structure:**
```typescript
export interface Drama {
  id: string;
  slug: string;
  titleZh: string;
  titleEn: string | null;
  videoId: string;
  duration: number; // minutes
  views: number;
  channel: string;
  channelUrl: string;
  thumbnail: string;
  doubanId?: string;
  doubanRating?: number;
  actors?: string[];
  director?: string;
  tags: string[];
  tropes: Array<{
    name: string;
    emoji: string;
    isPrimary: boolean;
  }>;
  culturalNote?: string;
  kdramaLike?: string;
  uploadDate: string;
}

export const premiumDramas: Drama[] = [
  // 17 dramas from your data
];
```

**Output:** `lib/dramas.ts` with 17 dramas ready

---

### Task 6: Write Cultural Context Cards
**Time:** 3 hours

**Action:**
Write 5 cultural explainers by hand (copy from your existing notes or write new ones):

1. **Contract Marriage (契约婚姻)**
   - Why it's everywhere in C-dramas
   - K-drama equivalent: "fake dating" trope
   - 2-3 sentences

2. **CEO Romance (霸道总裁)**
   - The "domineering president" archetype
   - Why it resonates culturally
   - K-drama equivalent: "Business Proposal"

3. **Transmigration (穿越)**
   - Time travel / body swap trope
   - Cultural roots in Chinese fantasy literature
   - K-drama equivalent: "Mr. Queen"

4. **Revenge Arc (复仇)**
   - "Face" and family honor in Chinese culture
   - Why revenge plots are satisfying
   - K-drama equivalent: "The Glory"

5. **Secret Identity (隐藏身份)**
   - Hidden heiress / undercover CEO trope
   - Connection to Cinderella narratives
   - K-drama equivalent: "What's Wrong with Secretary Kim"

**Output:** `lib/cultural-notes.ts` with 5 explainers

---

### Task 7: Test Cultural Explainers with GPT-4
**Time:** 1 hour

**Action:**
Test if GPT-4o can auto-generate cultural context cards:

```typescript
const prompt = `Explain the "${tropeName}" trope in Chinese short dramas to an English speaker who loves K-dramas. 2-3 sentences. Include:
1. What it is
2. Why it's common in C-dramas
3. K-drama equivalent

Drama title: "${dramaTitle}"
Drama description: "${description}"`;
```

**Test with 3 dramas. If quality is good (80%+), use AI to scale to all 7,291 dramas later.**

**Output:** Decision — manual or AI-generated cultural notes?

---

## Week 2: Taste Layer (15-20 hours)

### Task 8: Set Up Supabase Database
**Time:** 2 hours

**Action:**
1. Create Supabase project (free tier)
2. Create tables:

```sql
-- dramas (seed with 17 premium dramas)
CREATE TABLE dramas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  video_id TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title_zh TEXT NOT NULL,
  title_en TEXT,
  duration INT,
  views BIGINT,
  channel TEXT,
  thumbnail TEXT,
  douban_id TEXT,
  douban_rating FLOAT,
  tags TEXT[],
  tropes JSONB,
  cultural_note TEXT,
  kdrama_like TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- users (magic link auth, no password)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ratings
CREATE TABLE ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  drama_id UUID REFERENCES dramas(id),
  stars INT CHECK (stars >= 1 AND stars <= 5),
  watched_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, drama_id)
);

-- lists (curated collections)
CREATE TABLE lists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  drama_ids UUID[],
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- follows (user follows curator)
CREATE TABLE follows (
  follower_id UUID REFERENCES users(id),
  curator_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (follower_id, curator_id)
);
```

**Output:** Supabase URL + anon key in `.env.local`

---

### Task 9: Create Seed Curator Profiles
**Time:** 2 hours

**Action:**
Manually create 3 fake curator profiles:
1. **Your real profile** (yourself)
2. **"Sarah" persona** — Asian-American woman who loves CEO romances
3. **"Mike" persona** — White guy who discovered C-dramas via revenge plots

For each curator:
- Rate 5-10 dramas (realistic spread: 3-5 stars)
- Create 1 public list
- Write personal bio

**Why:** Seed data makes the platform look alive when first users arrive.

**Output:** 3 curators with 15-30 total ratings

---

### Task 10: Implement Simple Taste Matching
**Time:** 3 hours

**Action:**
Build "Users who liked X also liked Y" algorithm:

```typescript
// Collaborative filtering (simple version)
async function getSimilarDramas(dramaId: string): Promise<Drama[]> {
  // 1. Find all users who rated this drama 4-5 stars
  // 2. Find what else they rated 4-5 stars
  // 3. Return top 5 by co-occurrence count
  // 4. Exclude dramas user already rated
}
```

**No ML needed for MVP.** Simple SQL queries work fine for <1000 users.

**Output:** "Similar dramas" section on drama detail page

---

## Week 3: Community Hooks (10-15 hours)

### Task 11: Build List Creation Feature
**Time:** 4 hours

**Action:**
- Page: `/lists/new`
- User can add dramas via search
- Drag-and-drop reorder
- Make public/private toggle
- Shareable URL: `/lists/[id]`

**Output:** Users can create "My Top 5 CEO Romances" lists

---

### Task 12: Cultural Context Voting
**Time:** 2 hours

**Action:**
Add "Was this context helpful?" buttons under each cultural card:
- 👍 Helpful
- 👎 Not helpful

Store votes in Supabase. Show vote count.

**Why:** Community validation makes cultural context more trustworthy.

**Output:** Vote counts visible on cultural cards

---

### Task 13: Prepare YouTube Comment Templates
**Time:** 1 hour

**Action:**
Write 5 comment templates for YouTube (non-spammy, genuinely helpful):

1. "If you liked this one, I made a list of similar dramas here: [link]"
2. "I track all the dramas from this channel at [link] — makes it easy to find the good ones"
3. "Great drama! Added it to my 'CEO romances' list: [link]"
4. "This is one of my favorites! See my full watchlist: [link]"
5. "If you want more context on the 'contract marriage' trope in this drama: [link]"

**Output:** `YOUTUBE_COMMENT_TEMPLATES.md`

---

## Week 4: Launch + Validation (15-20 hours)

### Task 14: Create 5 Curated Lists (Seed Content)
**Time:** 3 hours

**Action:**
Create these 5 lists on your platform:

1. **"Best Short Dramas Under 1 Hour"**
   - 5-7 dramas
   - Personal notes for each

2. **"Contract Marriage Romances (Explained)"**
   - 5-7 dramas with contract marriage trope
   - Cultural context for each

3. **"If You Liked Business Proposal..."**
   - 5-7 C-dramas similar to Business Proposal
   - K-drama analogies

4. **"Revenge Dramas That Don't Drag"**
   - 5-7 fast-paced revenge plots

5. **"CEO Romances That Aren't Toxic"**
   - 5-7 healthy CEO romance dramas
   - Notes on green flags

**Output:** 5 public lists ready to share

---

### Task 15: Reddit Soft Launch
**Time:** 5-7 hours over 7 days

**Action:**
- Browse r/CDrama for "recommendation request" posts
- Reply 3-5 times per day with genuinely helpful answers
- Include link to relevant curated list
- Example: "I made a guide here [link] with cultural context for each one"

**Target:** 40-50 signups from Reddit

**Track:** Use UTM parameters: `?utm_source=reddit&utm_campaign=soft_launch`

---

### Task 16: YouTube Comment Strategy
**Time:** 3-5 hours over 7 days

**Action:**
1. Find top 10 most-viewed dramas on Beagle/盛世短剧/心跳月光 channels
2. Watch first 10 minutes of each (know what you're commenting on)
3. Leave helpful comment with link to your list
4. Use comment templates from Task 13

**Target:** 30-40 signups from YouTube

**Track:** Use UTM parameters: `?utm_source=youtube&utm_campaign=comments`

---

### Task 17: User Interviews
**Time:** 3 hours

**Action:**
After 2 weeks, email the 10 most active users:

> Subject: Quick question from DramaShort

> Hey [Name],
>
> Thanks for using DramaShort! I noticed you've rated [X] dramas and created [Y] lists.
>
> Quick question: Why did you sign up? What would make you come back more often?
>
> (2-minute reply is fine — just want to understand what's working and what's not)
>
> Thanks!
> [Your name]

**Output:** Insights for iteration

---

## 📊 Metrics to Track (Daily)

Use Google Analytics 4 or Plausible:

1. **Traffic sources:**
   - Reddit vs YouTube — which drives more signups?

2. **Engagement:**
   - How many users rate at least 1 drama?
   - How many create a list?
   - How many return within 7 days?

3. **Cultural context:**
   - Vote counts on cultural cards
   - Do users expand the cards?

4. **Retention:**
   - Day 1, Day 7, Day 30 retention
   - Target: 30% return within 7 days

---

## 🎯 End-of-Month Decision

**After 30 days, check metrics:**

### 🟢 GO (keep building):
- ✅ 100+ signups
- ✅ 30%+ return within 7 days
- ✅ 5+ users created lists
- ✅ 3+ users emailed unprompted

**Next steps:** Expand to 100 dramas, build mobile app, add AI recommendations

---

### 🟡 PIVOT (change approach):
- ⚠️ 50-100 signups, low engagement

**Options:**
1. Drop social features → pure discovery (Option A)
2. Drop drama database → pure community (Option B)
3. Add traditional dramas (not just short dramas)

---

### 🔴 STOP (kill it):
- ❌ <50 signups
- ❌ No engagement (no ratings, no lists)
- ❌ No one returns

**Why it failed:** Test premises again. One of the 4 assumptions was wrong.

---

## 🚨 Red Flags to Watch For

1. **Users sign up but never rate anything** → product doesn't solve a real problem
2. **High traffic, zero conversions** → value prop unclear
3. **Users rate 1 drama then leave** → not sticky enough
4. **Only your friends signed up** → not reaching real target audience
5. **Cultural context cards ignored** → drop the C layer, focus on D

---

## 📝 Notes

- **No auth needed for browsing** — email-only for rating/lists (lightweight!)
- **Start with 17 premium dramas** — expand to 7,291 later if validated
- **Cultural context can be AI-generated** — but test quality first
- **Curators are key** — seed profiles make platform feel alive

---

**Remember:** The goal is NOT to build a perfect product. The goal is to validate demand in 30 days with minimal waste.

If users don't come back after 7 days, NO amount of features will save you. Focus on retention > features.

---

Generated with [Claude Code](https://claude.ai/code)
via [Happy](https://happy.engineering)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
Co-Authored-By: Happy <yesreply@happy.engineering>
