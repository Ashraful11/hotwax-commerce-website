# HUBSPOT DESIGN MANAGER - ARCHITECTURE DIAGRAM

## Theme Inheritance Model

```
                    ┌─────────────────────────────────────┐
                    │   NIXON BASE THEME (171MB)          │
                    │   (66 modules, 42 templates)        │
                    └──────────────┬──────────────────────┘
                                   │ extends
                                   ↓
                    ┌─────────────────────────────────────┐
                    │  HOTWAX_SYSTEMS_JULY2023 (3.4MB)    │
                    │  (45 modules, 8 templates)          │
                    │  - 5 modules override Nixon         │
                    │  - 40 modules are client-specific   │
                    └─────────────────────────────────────┘
```

### Inheritance Flow

```
Hotwax uses a module:
  1. First checks: Hotwax_Systems_July2023/modules/[module_name]/
  2. Not found? Inherits from: Nixon/modules/[module_name]/
  3. Uses the first one found

Example:
  blog-banner.module exists in BOTH themes
  → Hotwax uses its own customized version
  → Nixon version is ignored by Hotwax
```

---

## Directory Structure Tree

```
design-manager/
│
├── 🏗 ACTIVE PRODUCTION
│   ├── Nixon/                          [171MB - BASE THEME]
│   │   ├── modules/                    [66 modules + 6 duplicates/tests]
│   │   ├── templates/                  [42 templates + 2 duplicates]
│   │   ├── css/                        [90 files - SCSS structured]
│   │   ├── js/                         [76 files - vendors + custom]
│   │   ├── images/                     [238+ files, 96MB - BLOAT HERE]
│   │   ├── fonts/                      [6 directories]
│   │   ├── macros/                     [utility macros]
│   │   ├── sections/                   [section definitions]
│   │   └── theme.json                  [Base theme config]
│   │
│   └── Hotwax_Systems_July2023/        [3.4MB - ACTIVE CLIENT]
│       ├── modules/                    [45 modules + 5 duplicates/tests]
│       ├── templates/                  [8 custom templates + 3 duplicates]
│       ├── css/                        [48 files - PERFORMANCE OPTIMIZED]
│       ├── js/                         [47 files - PERFORMANCE OPTIMIZED]
│       ├── fonts/                      [17 files - DUPLICATED FROM NIXON]
│       └── theme.json                  [extends Nixon]
│
├── 📚 SHARED RESOURCES
│   ├── Templates/Custom/               [1.1MB - Centralized templates]
│   │   ├── Blog/
│   │   ├── Email/
│   │   ├── Page/
│   │   └── System/
│   │
│   └── Global content/                 [248KB - Headers/Footers]
│       └── Global Groups/
│           ├── Basic Groups/           [Current - HWS]
│           ├── HWC/                    [HWC specific]
│           ├── Hotwaxsystems_Aug2016/  [LEGACY - 2016]
│           ├── Oceania Theme 2016/     [LEGACY - 2016]
│           └── hubtheme Theme/         [LEGACY/MIXED]
│
├── 🛒 MARKETPLACE
│   ├── Marketplace/                    [1.2MB]
│   │   ├── HubSpotSiteSetup/          [Vast theme]
│   │   └── HubSpot/                    [Other items]
│
├── 🔧 SUPPLEMENTARY
│   ├── Custom modules/                 [28KB]
│   │   ├── floating_dashboard/
│   │   ├── cards-no-animation/
│   │   └── Turn Sections On/
│   │
│   ├── Custom/                         [16KB]
│   │   └── email/
│   │
│   └── modules/                        [20KB]
│       └── card-no-animation.module/
│
├── 📦 ARCHIVED LEGACY
│   ├── Coded files/                    [1.1MB - OLD CODED FILES]
│   │   └── Custom/
│   │       ├── email/
│   │       ├── page/
│   │       └── system/
│   │
│   └── HotWax_2021/                    [40KB - OLD HOTWAX THEME]
│       └── Global Modules/
│
├── 🚫 EMPTY/UNUSED
│   ├── Default Search/
│   └── root/
│
└── 🗑 FILES TO DELETE
    ├── test.html                       [Root test file]
    └── Blog_detail.html                [Orphaned file]
```

---

## Module Structure

```
[module_name].module/
├── meta.json               [Module metadata]
│   ├── module_id          (HubSpot ID)
│   ├── label              (Display name)
│   ├── content_types      (Where it can be used)
│   ├── host_template_types
│   └── is_available_for_new_content
│
├── fields.json             [Configurable field definitions]
│   ├── Field 1: text
│   ├── Field 2: choice
│   ├── Field 3: number
│   └── ... with visibility conditions
│
├── module.html             [Template markup]
├── module.css              [Component styling]
├── module.js               [Component interactivity]
│
└── _locales/               [Multi-language support]
    ├── en.json
    ├── es.json
    ├── fr.json
    └── ... 20+ languages
```

---

## File Distribution

```
SIZE BREAKDOWN (176MB total):

Nixon: 171MB (97.2%)
├── Images:        96MB   (87% of Nixon)
│   └── banner_gif.gif, portfoliodetails, banners, etc.
├── Modules:       30MB   (27% of Nixon)
└── CSS/JS/Other:   45MB

Hotwax: 3.4MB (1.9%)
├── Performance-optimized CSS/JS (recent work)
└── Custom modules & templates

Other directories: 1.6MB (0.9%)
├── Marketplace: 1.2MB
├── Templates:   1.1MB
├── Coded files: 1.1MB (legacy archive)
└── Global:      248KB
```

---

## Module Relationship Map

```
SHARED MODULES (5 - exist in both themes):
┌─────────────────────────────────────────┐
│ blog-banner                             │
│ blog-listings                           │
│ blog-pagination                         │
│ portfolio                               │
│ related-posts-by-tags                   │
└─────────────────────────────────────────┘
      ↑                         ↑
      │ Nixon version           │ Hotwax override
      │                         │
   Nixon/modules/          Hotwax_Systems_July2023/
   blog-banner.module/     blog-banner.module/
   (base)                  (customized)

INHERITED MODULES (61 - only in Nixon):
┌─────────────────────────────────────────┐
│ accordion, advanced-button, banner,     │
│ contact-details, footer, gallery,       │
│ google-map, header, hero-section,       │
│ home-banner, image-with-content,        │
│ jobs, latest-blog-feed, logo-slider,    │
│ page-settings, portfolio-filter,        │
│ post-page-settings, pricing,            │
│ services, team, team-v2,                │
│ testimonial-slider, video-banner        │
│ ... and 41 others (auto-inherited)      │
└─────────────────────────────────────────┘
      ↓
   Hotwax automatically gets these
   (no need to duplicate)

HOTWAX-EXCLUSIVE MODULES (40 - only in Hotwax):
┌─────────────────────────────────────────┐
│ accelerator-cta                         │
│ accelerator-features-carousel           │
│ accelerator-hero                        │
│ accelerator-platform-builder            │
│ accelerator-stats                       │
│ advanced-banner                         │
│ card-no-animation                       │
│ case-studies-slider                     │
│ christmas-confetti                      │
│ confetti-celebration                    │
│ erp-process                             │
│ header_live_2025                        │
│ home-slider                             │
│ meet-the-team                           │
│ member-details                          │
│ odometer                                │
│ portfolio-details                       │
│ post-by-topics                          │
│ posts-slider-by-topic                   │
│ related-posts-filtered-test             │
│ santa-flying                            │
│ sidebar-with-search                     │
│ simple-hero-slider                      │
│ simple-logo-slider                      │
│ split-screen-hero                       │
│ tag-filter                              │
│ three-column-content                    │
│ and 13 others...                        │
└─────────────────────────────────────────┘
      ↓
   Hotwax client-specific features
   (not available to other clients)
```

---

## Duplicate/Test Files Map

```
PROBLEMS IDENTIFIED:

HOTWAX DUPLICATES (5 items to delete):
├── modules/
│   ├── home-slider clone.module/       ❌ DUPLICATE
│   ├── home-slider copy.module/        ❌ DUPLICATE
│   ├── home-slider-testing.module/     ❌ TEST
│   ├── odometer copy.module/           ❌ DUPLICATE
│   └── related-posts-filtered-test.module/ ❌ TEST
├── templates/
│   ├── blog-index copy.html            ❌ DUPLICATE
│   ├── company-news-blog-post copy.html ❌ DUPLICATE
│   └── ofbiz-tutorial-blog-post copy 2.html ❌ DUPLICATE

NIXON DUPLICATES (6 items to delete):
├── modules/
│   ├── related-blog-feed-testbyAshraful.module/ ❌ TEST
│   ├── related-blog-feed-testbyAshrafulautomatic.module/ ❌ TEST
│   ├── services clone.module/          ❌ DUPLICATE
│   ├── services-v2 copy.module/        ❌ DUPLICATE
│   ├── testimonial-slider-v2 copy.module/ ❌ DUPLICATE
│   └── two-column-content copy.module/ ❌ DUPLICATE
├── templates/
│   ├── team-page clone.html            ❌ DUPLICATE
│   └── blog-post.html.bak              ❌ BACKUP

ROOT LEVEL (2 items to delete):
├── test.html                           ❌ TEST
└── Blog_detail.html                    ❌ ORPHANED

GLOBAL CONTENT DUPLICATES (4 items to review):
├── HWC - Footer.template.json          ⚠ REVIEW
├── Footer (Clone).template.json        ⚠ REVIEW
├── Footer (Clone-1).template.json      ⚠ REVIEW
└── HotWax_Footer_Live copy.template.json ⚠ REVIEW

TOTAL: 18+ files to clean up
```

---

## Performance Optimization Timeline

```
HOTWAX_SYSTEMS_JULY2023 RECENT WORK:

Recent commits show performance optimization work:
├── 34937f8 ✅ Blog Page Performance Optimizations Applied
├── 5e1f553 ✅ Contact Page Performance Fixes Deployed
├── 5ea6db5 Complete performance optimization suite
├── 540109e Simple Logo Slider: 1KB lightweight
└── 965f52f Simple Hero Slider: 2KB lightweight

OPTIMIZATION FILES:
├── CSS files:
│   ├── performance-critical.css         [Critical path]
│   ├── blog-critical.css                [Blog critical]
│   ├── contact-critical.css             [Contact critical]
│   ├── slider-lcp-fix.css               [LCP optimization]
│   └── lazy-loading.css                 [Lazy loading]
│
└── JS files:
    ├── performance-optimizer.js         [Core optimizer]
    ├── blog-optimizer.js                [Blog optimizer]
    ├── blog-render-blocking-fix.js      [Render fix]
    ├── contact-optimizer.js             [Contact optimizer]
    └── lazy-loading.js                  [Lazy loading]
```

---

## File Organization Quality

```
✅ WELL ORGANIZED:
├── Theme inheritance model          (Nixon → Hotwax)
├── Module structure                 (consistent pattern)
├── Configuration files              (theme.json, fields.json, meta.json)
├── Internationalization             (102 locale directories)
├── Performance optimization work    (recent commits)
└── Marketplace themes               (separate and complete)

⚠ NEEDS CLEANUP:
├── Duplicate modules                (7 duplicates)
├── Test modules                     (5 test modules)
├── Backup templates                 (4 backups/duplicates)
├── Root-level test files            (test.html, etc.)
├── Legacy archived folders          (Coded files, 2016 themes)
├── Font duplication                 (Hotwax copies Nixon fonts)
└── Empty placeholder files          (0-byte .js and .css)
```

---

## Migration Path (if creating new client theme)

```
TO CREATE A NEW CLIENT THEME:

1. Copy Nixon as template:
   cp -r design-manager/Nixon design-manager/ClientName_YYYYMM/

2. Update theme.json:
   {
     "label": "Client Name YYYYMM Theme",
     "extends": "Nixon",
     "is_available_for_new_content": true
   }

3. Customize modules as needed:
   ClientName_YYYYMM/modules/[module]/
   - Keep inherited modules as-is
   - Copy and modify only what you need

4. Add client-specific modules:
   ClientName_YYYYMM/modules/new-feature.module/

5. Add client-specific templates:
   ClientName_YYYYMM/templates/custom-page.html

6. Optimize for performance (like Hotwax did)
```

---

## Key Statistics

```
THEMES:
├── Nixon (active base):            66 modules, 42 templates
└── Hotwax (active client):         45 modules, 8 templates
                                    (5 shared, 40 exclusive)

FILES:
├── Total:                          1,081 files
├── Total size:                     176MB
├── Largest folder:                 Nixon (171MB)
└── Largest asset type:             Images (96MB+)

LANGUAGES:
├── Locale directories:             102
├── Locale files:                   129
└── Languages supported:            20+

CONFIGURATION:
├── Modules with fields.json:       106
├── Properly structured modules:    High quality
└── Inheritance model:              Clean and working

CLEANUP POTENTIAL:
├── Duplicate files:                7-10 modules/templates
├── Test modules:                   5-7 modules
├── Space to free:                  5-10MB (mostly modules)
└── Risk of cleanup:                LOW (duplicates only)
```

