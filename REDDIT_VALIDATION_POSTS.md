# Reddit Validation Posts

These 3 posts test our core premises before building further features.

**Timeline:** Week 1 (before Task 5-7 in HUMAN.md)

**Subreddits to target:**
- r/CDrama (primary)
- r/asiandrama (secondary)
- r/ChineseDrama (tertiary)

**Success criteria:**
- At least 50 total comments across the 3 posts
- 30%+ of responses validate at least one premise
- Discovery of 3+ pain points with MyDramaList/existing tools

---

## Post 1: Short Drama Consumption Patterns

**Premise being tested:** Short dramas (微短剧) are a distinct content category that existing platforms don't serve well.

**Subreddit:** r/CDrama

**Title:** Do you watch short dramas (微短剧) differently than traditional dramas?

**Body:**

Hey everyone! Quick question about viewing habits.

I've noticed YouTube is full of Chinese short dramas (微短剧) — 60-90 minute full stories, often CEO romance or revenge plots. They seem really popular (some have millions of views), but I rarely see people discussing them the way they talk about traditional dramas.

**For those who watch both:**

1. Do you track short dramas the same way you track traditional C-dramas?
2. Do you use MyDramaList or other platforms for short dramas, or is it more like "binge and move on"?
3. Would you want a dedicated space to discover/rate short dramas, or is the YouTube algorithm good enough?

I'm trying to understand if short dramas are just "snack content" or if people actually want to curate/track them like they do with traditional dramas.

Thanks!

---

**Expected outcomes:**

✅ **Validates premise if:**
- Users say they don't track short dramas even though they watch them
- Users express frustration with discovering quality short dramas
- Users mention that MyDramaList doesn't have most short dramas

❌ **Invalidates premise if:**
- Most people say "I just use YouTube recommendations"
- No one cares about tracking/rating short dramas
- Short dramas are seen as throwaway content only

---

## Post 2: Cultural Context Value Test

**Premise being tested:** English-speaking fans want cultural context to understand tropes like 霸总 (domineering CEO).

**Subreddit:** r/CDrama

**Title:** [Meta] Would cultural context notes improve your drama-watching experience?

**Body:**

I'm working on a side project and want to test an idea with you all.

**Scenario:** You're browsing dramas and see two listings for the same show. Which would you click on?

**Option A (Standard):**
> **Title:** The CEO's Cinderella
> **Genre:** Romance
> **Tags:** CEO, Contract Marriage, Revenge
> **Description:** A poor girl enters a contract marriage with a domineering CEO...

**Option B (With Cultural Context):**
> **Title:** The CEO's Cinderella
> **Genre:** Romance
> **Tags:** 霸总 Romance, Contract Marriage, Revenge
> **Cultural Note:** 霸总 (bà zǒng) or "domineering CEO" is one of the most iconic C-drama archetypes. Unlike Western romance where power dynamics are often questioned, Chinese audiences embrace the fantasy of an all-powerful, obsessive male lead. Think Business Proposal (K-drama) meets Crazy Rich Asians energy.
> **Description:** A poor girl enters a contract marriage with a domineering CEO...

**Questions:**

1. Would the cultural context card (Option B) make you more likely to watch?
2. As a non-Chinese speaker, do you ever feel like you're missing cultural nuances when watching C-dramas?
3. Do you actively seek out explanations for tropes like 霸总, 重生 (rebirth), or 替身 (stand-in)?

Honest feedback appreciated! Trying to figure out if this is actually valuable or just clutter.

---

**Expected outcomes:**

✅ **Validates premise if:**
- Majority prefer Option B or say context helps
- Users mention they currently Google tropes manually
- Users share examples of cultural references they didn't understand

❌ **Invalidates premise if:**
- Most people say "just give me the drama, I don't need context"
- Users find cultural notes patronizing or unnecessary
- No one cares about understanding tropes — they just want recommendations

---

## Post 3: MyDramaList Pain Points

**Premise being tested:** MyDramaList is strong for traditional dramas but weak for short dramas and taste-based discovery.

**Subreddit:** r/asiandrama (cross-Asia perspective)

**Title:** MyDramaList users — what's your biggest frustration with the platform?

**Body:**

Love MyDramaList, but curious what could be better.

For me:
- **Missing content:** Tons of short dramas (微短剧) on YouTube aren't in the database
- **Discovery:** Hard to find "if you liked X, try Y" without manually browsing lists
- **Curator trust:** I want to follow people with similar taste, not just see aggregate ratings

What about you? If you could wave a magic wand and fix one thing about MDL, what would it be?

(Not affiliated with MDL — just a user wondering if there's room for something new in this space.)

---

**Expected outcomes:**

✅ **Validates premise if:**
- Users mention missing short drama content
- Users want better taste-based recommendations
- Users want to follow curators (Letterboxd-style)
- Users mention UX friction or outdated design

❌ **Invalidates premise if:**
- Most people say "MDL is perfect, nothing to change"
- Users say they don't need a new platform
- Short drama omissions are not a pain point

---

## Post-Validation Decision Tree

**After posting all 3:**

### Scenario A: 2+ premises validated strongly
→ **GO:** Continue with Task 5-7 (import all 17 dramas, write cultural context cards, test GPT-4 generation)
→ Build Week 2 features (Supabase + ratings)
→ Set 30-day launch goal

### Scenario B: 1 premise validated, 2 weak/unclear
→ **PIVOT:** Redesign around the validated premise only
→ Example: If only cultural context validates, focus on that differentiation and drop taste network
→ Re-run validation with narrower focus

### Scenario C: 0 premises validated
→ **STOP:** Do not build further
→ Return to /office-hours for new direction
→ Consider: Maybe the market doesn't need this, or the framing is wrong

---

## Validation Metrics (Track These)

For each post, log:
- **Upvotes** (engagement signal)
- **Comment count** (discussion depth)
- **Premise support %** (how many comments validate the premise)
- **Counter-evidence** (direct quotes that invalidate premise)
- **Unexpected insights** (things users said that surprised you)

**Minimum bar to proceed:**
- 15+ comments per post (meaningful engagement)
- 40%+ premise support across all 3 posts
- No fatal counter-evidence (e.g., "this already exists and works great")

---

## Next Steps After Validation

✅ **If validated:** Update HUMAN.md Task 1-3 status, proceed to Task 5
✅ **If pivot needed:** Schedule /office-hours session to redesign
✅ **If stopped:** Archive project, document learnings, move to next idea

**Document outcomes in:** `~/.gstack/projects/cdrama/validation-results.md`

---

Generated with [Claude Code](https://claude.ai/code)
via [Happy](https://happy.engineering)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
Co-Authored-By: Happy <yesreply@happy.engineering>
