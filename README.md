# DramaShort - Letterboxd for Chinese Short Dramas

**MVP Status:** Week 1 Core Build Complete ✅

**🌐 Live Production:** https://cdrama-ix0arfo8w-ezcat207s-projects.vercel.app

**📦 GitHub:** https://github.com/ezcat207/dramashort

**💻 Local Dev:** http://localhost:3002

---

## ✅ What's Built (Week 1 - Day 1)

### Core Features
- ✅ Next.js 15 + TypeScript + Tailwind CSS setup
- ✅ Type definitions (`lib/types.ts`)
- ✅ Drama database with 3 premium dramas (`lib/dramas.ts`)
- ✅ Homepage with drama grid
- ✅ Trope filtering UI
- ✅ Drama detail pages with YouTube embed
- ✅ Cultural context cards (amber backgrounds)
- ✅ K-drama analogy references

### Data Structure
```
17 premium dramas available at:
/Volumes/Lexar/oneweekoneproject/shortdata/cache/manual/

Currently using 3 sample dramas in code.
```

### Pages
- `/` - Homepage (Discover)
- `/drama/[slug]` - Drama detail page with YouTube player + cultural notes
- `/tropes` - Coming soon

---

## 🚧 Next Steps (按照 HUMAN.md)

### CRITICAL: Before Building More Features

**DO NOT SKIP VALIDATION!**

从 `HUMAN.md` 开始：

#### Task 1-3: Reddit 验证（本周必做）
1. Post question about short vs traditional dramas
2. Test cultural context engagement
3. Ask about MyDramaList pain points

**只有通过验证后才继续开发！**

---

### Week 1 Remaining Tasks

#### Task 5: Import All 17 Premium Dramas
**Status:** ⏳ Pending
**Time:** 2 hours

**Action needed:**
1. Fix JSON parsing in `scripts/merge-data.ts` (handle Chinese quotes)
2. Or manually add remaining 14 dramas to `lib/dramas.ts`
3. Add cultural notes for each drama's primary trope

#### Task 6: Write Cultural Context Cards
**Status:** ⏳ Pending (3/5 done in code)
**Time:** 2 hours

**Need to add:**
- Revenge Arc cultural context
- Secret Identity cultural context

#### Task 7: Test GPT-4 Cultural Generation
**Status:** ⏳ Not started
**Time:** 1 hour

**Action:**
Test if GPT-4o can auto-generate cultural notes for scaling to 7,291 dramas.

---

### Week 2: Supabase + Ratings

#### Task 8: Set Up Database
- Create Supabase project
- Run SQL schema (in HUMAN.md)
- Connect to app

#### Task 9: Create Seed Curators
- Your profile + 2 fake personas
- 15-30 total ratings

#### Task 10: Build Taste Matching
- "Users who liked X also liked Y"
- Simple SQL-based collaborative filtering

---

## 📂 File Structure

```
cdrama/
├── app/
│   ├── layout.tsx              # Root layout with nav
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Tailwind styles
│   └── drama/[slug]/page.tsx   # Drama detail pages
├── lib/
│   ├── types.ts                # TypeScript types
│   └── dramas.ts               # Drama data + helper functions
├── scripts/
│   └── merge-data.ts           # Data import script (needs fixing)
├── CLAUDE.md                   # Skill routing rules
├── HUMAN.md                    # Your task list
└── README.md                   # This file
```

---

## 🎨 Design System

**Colors:**
- Pink: `#FF6B9D` (primary brand color)
- Purple: `#5F27CD` (secondary)
- Amber: `#FFA502` (cultural context cards)

**Typography:**
- Headings: Bold, large sizes
- Body: Regular, comfortable line-height

**Components:**
- Drama cards: White bg, shadow on hover, scale image on hover
- Cultural context cards: Amber bg, left border, emoji icon
- Trope tags: Colored borders matching trope color

---

## 🚀 Running Locally

```bash
# Install dependencies (already done)
npm install

# Start dev server
npm run dev

# Visit
open http://localhost:3000
```

---

## 📊 Data Sources

**Premium dramas (17):**
- Douban: `/Volumes/Lexar/oneweekoneproject/shortdata/cache/manual/douban-data.json`
- YouTube: `/Volumes/Lexar/oneweekoneproject/shortdata/cache/manual/youtube-metadata.json`
- Tropes: `/Volumes/Lexar/oneweekoneproject/shortdata/analysis/drama-tropes.json`

**Basic dramas (7,291):**
- `/Volumes/Lexar/oneweekoneproject/shortdata/output/from_youtube/multi_platform_results.json`

---

## ⚠️ Important Reminders

1. **Validate first, build second**
   - 3 Reddit posts this week
   - Check premise assumptions
   - Only build if validation passes

2. **Start small, expand later**
   - 3 dramas working → add 14 more → add 7,291 later
   - Cultural notes quality > quantity

3. **Track metrics from Day 1**
   - Add Google Analytics before launch
   - UTM parameters for Reddit/YouTube links
   - Monitor retention: 30% return within 7 days

4. **Lightweight auth**
   - No passwords - email-only (Supabase magic links)
   - Can browse without auth
   - Auth only needed for rating/lists

---

## 📝 Design Decisions Made

1. **D + C Hybrid** - Letterboxd (taste network) + Cultural Context (differentiation)
2. **Short drama focus** - Not competing with MyDramaList for traditional dramas
3. **Free YouTube content** - Wedge vs paid apps (ReelShort/DramaBox)
4. **Community curators** - Human taste > algorithms
5. **Emotion data integration** - Use existing emotion analysis from `/shortdata/analysis/`

---

## 🎯 Success Criteria (30 Days)

| Metric | Target | Status |
|--------|--------|--------|
| Signups | 100+ | 0 |
| Ratings | 200+ | 0 |
| Repeat visits (7d) | 30%+ | 0% |
| Public lists created | 10+ | 0 |
| Cultural note votes | 50+ | 0 |

**Decision:** Go / Pivot / Stop (see HUMAN.md)

---

## 🚀 Deployment

**Platform:** Vercel (free tier)

**Production URL:** https://cdrama-ix0arfo8w-ezcat207s-projects.vercel.app

**GitHub Repository:** https://github.com/ezcat207/dramashort

**Deployment Status:**
- ✅ Automatic deployments enabled (push to `main` triggers deploy)
- ✅ Next.js SSG (Static Site Generation) for all drama pages
- ✅ GitHub → Vercel integration active

**To deploy manually:**
```bash
vercel --prod
```

**To redeploy:**
```bash
git push  # Automatic deployment via Vercel GitHub integration
```

---

## 🔗 Links

- **Design Doc:** `~/.gstack/projects/cdrama/power-main-design-20260402-225342.md`
- **Task List:** `HUMAN.md`
- **Reddit Validation Posts:** `REDDIT_VALIDATION_POSTS.md`
- **Data Inventory:** `/Volumes/Lexar/oneweekoneproject/shortdata/DATA_INVENTORY.md`

---

Generated with [Claude Code](https://claude.ai/code)
via [Happy](https://happy.engineering)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
Co-Authored-By: Happy <yesreply@happy.engineering>
