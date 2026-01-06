# COMPREHENSIVE HUBSPOT DESIGN MANAGER CODEBASE ANALYSIS

## EXECUTIVE SUMMARY

This is a production HubSpot CMS Design Manager repository with **1,081+ files** across multiple themes and templates. The codebase follows a **theme inheritance model** where the **Nixon** base theme (171MB) provides foundational modules and templates, extended by the active **Hotwax_Systems_July2023** client theme (3.4MB).

**Critical Finding**: The repository contains backup/duplicate files, test modules, and legacy theme folders that should be cleaned up.

---

## 1. FOLDER STRUCTURE OVERVIEW

```
/design-manager/
├── Nixon/                           [171MB - BASE THEME] 
│   ├── modules/                     [66 modules]
│   ├── templates/                   [42 templates]
│   ├── css/                         [17 CSS files]
│   ├── js/                          [12 JS files]
│   ├── images/                      [238+ images, 96MB+]
│   ├── fonts/                       [fonts files]
│   ├── macros/                      [utility macros]
│   ├── sections/                    [section definitions]
│   ├── theme.json                   [Theme configuration]
│   ├── fields.json                  [Global field definitions]
│   ├── README.md
│   └── license.txt
│
├── Hotwax_Systems_July2023/         [3.4MB - ACTIVE CLIENT THEME]
│   ├── modules/                     [45 modules (5 shared with Nixon)]
│   ├── templates/                   [8 custom templates + layouts]
│   ├── css/                         [12 CSS files - PERFORMANCE OPTIMIZED]
│   ├── js/                          [12 JS files - PERFORMANCE OPTIMIZED]
│   ├── fonts/                       [17 font files]
│   ├── theme.json                   [Extends Nixon]
│   ├── TESTING-GUIDE-RELATED-POSTS.md
│   └── README file (root)
│
├── Templates/Custom/                [1.1MB]
│   ├── Blog/                        [Blog templates]
│   ├── Email/                       [Email templates]
│   ├── Page/                        [Page templates]
│   └── System/                      [404, 500, Password pages]
│
├── Global content/                  [248KB]
│   └── Global Groups/               [25 .template.json files]
│       ├── Basic Groups/            [6 headers/footers]
│       ├── HWC/                     [HWC specific globals]
│       ├── Hotwaxsystems_Aug2016/   [Legacy theme]
│       ├── Oceania Theme 2016/      [Legacy theme]
│       └── hubtheme Theme/          [Legacy theme]
│
├── Coded files/                     [1.1MB - ARCHIVED LEGACY FILES]
│   └── Custom/
│       ├── email/                   [Multiple legacy email themes]
│       ├── page/                    [Multiple legacy page themes]
│       └── system/                  [Legacy system templates]
│
├── Marketplace/                     [1.2MB]
│   ├── HubSpotSiteSetup/           [Vast theme setup]
│   └── HubSpot/                     [Various marketplace items]
│
├── Custom modules/                  [28KB]
│   ├── floating_dashboard/
│   ├── cards-no-animation/
│   └── Turn Sections On/
│
├── HotWax_2021/                     [40KB - LEGACY]
│   └── Global Modules/
│
├── Custom/                          [16KB]
│   └── email/
│
├── modules/                         [20KB]
│   └── card-no-animation.module/
│
├── Default Search/                  [Empty]
├── root/                            [Empty]
├── Blog_detail.html                 [Root level file]
├── test.html                        [ROOT LEVEL TEST FILE - SHOULD DELETE]
└── .DS_Store
```

---

## 2. DETAILED THEME ANALYSIS

### A. NIXON BASE THEME (design-manager/Nixon/)

**Purpose**: Foundation theme providing all basic components and layouts

**Theme Configuration**:
```json
{
  "label": "Nixon",
  "preview_path": "./templates/migration-test-page.html",
  "responsive_breakpoints": [{"name": "mobile", "mediaQuery": "@media (max-width: 767px)"}]
}
```

**File Count**: 799 files total
- **Modules**: 66 modules total
- **Templates**: 42 template files
  - Base layouts: migration-test-page.html (preview)
  - Standard pages: about, blog, career, contact, faq, home, landing, pricing, resources, service, team, website
  - Blog layouts: blog-index, blog-post (multiple versions)
  - Portfolio layouts: portfolio-listing, portfolio-details
  - System pages: Not listed in templates (may be in Templates/Custom)
  
- **CSS**: 90 files
  - Main stylesheets: main.css, global.css, animate.css, theme-overrides.css
  - Library CSS: lightgallery, glide, splide, glider
  - Organized by SCSS structure: components/, elements/, generic/, objects/, tools/
  
- **JavaScript**: 76 files
  - Core: main.js, counter.js
  - Sliders: glide.js, splide.js, glider.min.js
  - Libraries: isotope, lightgallery, tooltip, parallax
  
- **Images**: 238+ images, ~96MB total
  - Largest: banner_gif.gif (1.56MB), portfoliodetails-8.jpg (1.3MB)
  - Portfolio backgrounds, banners, and preview images
  
- **Fonts**: 6 directories

**Key Modules** (66 total, including duplicates):
```
accordion, advanced-button, advanced-video, banner, banner-with-form, 
blog-banner, blog-listings, blog-listings-v2, blog-pagination, blog-topics, 
bookmark-links, bottom-pane, clients, contact-details, contact-with-icon-cards, 
counter, customizable-button, filter, footer, gallery, google-map, header, 
hero-section-with-counter, home-banner, icon-with-content, image-comparison, 
image-mapping, image-with-content, introduction-section, item-highlights, 
jobs, latest-blog-feed, listing-sidebar, logo-slider, map-with-content, 
our-process, page-settings, portfolio, portfolio-filter, portfolio-filter-v2, 
post-page-settings, post-sidebar, pricing, related-blog-feed, 
related-blog-feed-testbyAshraful, related-blog-feed-testbyAshrafulautomatic, 
related-posts-by-tags, resources-filter, result-slider, service-list, 
services, services-v2, statements, tabber, team, team-features, team-v2, 
testimonial-slider, timeline-slider, two-column-content, video-banner

DUPLICATE/COPY MODULES (Should be removed):
- services clone.module
- services-v2 copy.module
- testimonial-slider-v2 copy.module
- two-column-content copy.module

TEST MODULES (Should be removed):
- related-blog-feed-testbyAshraful.module
- related-blog-feed-testbyAshrafulautomatic.module
```

**Shared Modules with Hotwax** (5 modules):
```
blog-banner, blog-listings, blog-pagination, portfolio, related-posts-by-tags
```

---

### B. HOTWAX_SYSTEMS_JULY2023 CLIENT THEME

**Purpose**: Active client-specific theme extending Nixon base

**Theme Configuration**:
```json
{
  "label": "HotwaxSystems July2023 Theme",
  "extends": "Nixon",
  "preview_path": "./templates/migration-test-page.html",
  "is_available_for_new_content": true,
  "responsive_breakpoints": [{"name": "mobile", "mediaQuery": "@media (max-width: 767px)"}]
}
```

**File Count**: 282 files total
- **Modules**: 45 modules total (many custom for this client)
- **Templates**: 8 custom templates + layouts
  - Main blog templates: HotWax-blog-post.html, blog-index.html
  - Test/optimization: blog-post-TEST-filtered-related.html
  - Copy templates: blog-index copy.html (should delete), company-news-blog-post copy.html (should delete)
  - Layouts directory
  
- **CSS**: 48 files
  - Performance-optimized CSS files (recent optimization work)
  - Critical path CSS: performance-critical.css, blog-critical.css, contact-critical.css, slider-lcp-fix.css
  - Vendor CSS: revslider.css
  - Optimization-specific: lazy-loading.css
  
- **JavaScript**: 47 files  
  - Performance-optimized JavaScript (recent optimization work)
  - Inline optimization: blog-inline-optimization.html
  - Core optimizers: performance-optimizer.js, blog-optimizer.js, blog-render-blocking-fix.js, contact-optimizer.js
  - Vendor: revslider.js, isotope, lightgallery
  
- **Fonts**: 17 font files (duplicated from Nixon)

**Custom Modules** (45 total - specific to Hotwax):
```
Icon-with-content, Team, accelerator-cta, accelerator-features-carousel,
accelerator-hero, accelerator-platform-builder, accelerator-stats,
advanced-banner, blog-banner, blog-listings, blog-pagination, card-no-animation,
case-studies-slider, christmas-confetti, confetti-celebration, erp-process,
header_live_2025, home-slider, meet-the-team, member-details, odometer,
portfolio, portfolio-details, post-by-topics, posts-slider-by-topic,
related-posts-by-tags, related-posts-filtered-test, santa-flying,
sidebar-with-search, simple-hero-slider, simple-logo-slider, split-screen-hero,
tag-filter, three-column-content, and others

DUPLICATE/COPY MODULES (Should be removed):
- home-slider clone.module
- home-slider copy.module
- odometer copy.module

TEST/EXPERIMENTAL MODULES (Should be removed):
- home-slider-testing.module
- related-posts-filtered-test.module
```

**Shared Modules** (5 - inherited from Nixon but exist here too):
```
blog-banner, blog-listings, blog-pagination, portfolio, related-posts-by-tags
```

**Hotwax-Only Modules** (40 new/customized):
```
All others listed above - these are client-specific customizations
and accelerator-specific features (accelerator-* modules)
```

**Performance Optimizations**:
The Hotwax theme contains extensive performance optimization work:
- Inline critical CSS optimization (blog-inline-optimization.html)
- Lazy loading implementation
- Render-blocking fix for blog
- RevSlider optimization
- Recent commits show: "Blog Page Performance Optimizations Applied", "Contact Page Performance Fixes Deployed"

---

## 3. TEMPLATES ORGANIZATION (Templates/Custom/)

**Total Size**: 1.1MB
**Subdirectories**: Blog, Email, Page, System

### Structure:
```
Templates/Custom/
├── Blog/          - Blog listing and post templates
├── Email/         - Email campaign templates  
├── Page/          - Standard page templates (landing, about, etc.)
└── System/        - System templates (404, 500, password reset, etc.)
```

This appears to be a centralized template repository separate from theme-specific templates.

---

## 4. GLOBAL CONTENT (design-manager/Global content/)

**Purpose**: Shared headers/footers and global content groups across themes

**File Count**: 25 global template files
**Size**: 248KB

**Organization**:
```
Global Groups/
├── Basic Groups/                     [Current/HWS templates]
│   ├── HWS - Header.template.json
│   ├── HWS - Header - No Navigation.template.json
│   ├── HWS - Footer.template.json
│   └── Prelude 2.0 Header.template.json
│
├── HWC/                             [HWC specific]
│   ├── HWC - Header- No Navigation.template.json
│   └── HWC - Footer.template.json
│
├── Hotwaxsystems_Aug2016 Theme/    [LEGACY - 2016]
│   ├── Footer.template.json
│   ├── Header.template.json
│   └── Header- No Navigation.template.json
│
├── Oceania Theme 2016/             [LEGACY - 2016]
│   ├── Oceania Header 2016.template.json
│   ├── Oceania Footer 2016.template.json
│   └── Oceania LP Header 2016.template.json
│
└── hubtheme Theme/                 [LEGACY/MIXED]
    ├── Header.template.json
    ├── Header - No Navigation.template.json
    ├── Footer.template.json
    ├── Footer (Clone).template.json
    ├── Footer (Clone-1).template.json
    ├── HWS - Footer.template.json
    ├── HWS Footer.template.json
    ├── Full Width Blog Subscription Module.template.json
```

**Note**: Multiple legacy theme groups (2016 era) should be reviewed for removal if not actively used.

---

## 5. INHERITED/SHARED STRUCTURE

### How Theme Inheritance Works:

The Hotwax theme **extends Nixon** via `"extends": "Nixon"` in theme.json:
- When Hotwax uses a module, it first looks in Hotwax/modules
- If not found, it inherits from Nixon/modules
- Hotwax can override Nixon modules by creating same-named modules

### Shared Modules (5 total):
```
1. blog-banner        - Both themes have this module (customized in Hotwax)
2. blog-listings      - Both themes have this module (customized in Hotwax)
3. blog-pagination    - Both themes have this module (customized in Hotwax)
4. portfolio          - Both themes have this module (customized in Hotwax)
5. related-posts-by-tags - Both themes have this module (customized in Hotwax)
```

### Inheritance Strategy:
- **Core/Generic modules** (61 in Nixon): Used by base theme, inherited by Hotwax
- **Client-Customized modules** (5 in Hotwax): Override Nixon versions
- **Hotwax-Exclusive modules** (40 in Hotwax): New functionality for this client
  - Accelerator modules
  - Hotwax-specific features (santa-flying, christmas-confetti, confetti-celebration)
  - Advanced blog features (related-posts-filtered, tag-filter)

---

## 6. FILE ANALYSIS: DUPLICATES, BACKUPS, AND TEST FILES

### CRITICAL - Files to Delete:

**Root Level:**
1. `/design-manager/test.html` - Random test file at root
2. `/design-manager/Blog_detail.html` - Orphaned root file

**Hotwax Templates (should be removed):**
1. `Hotwax_Systems_July2023/templates/blog-index copy.html` - Duplicate template
2. `Hotwax_Systems_July2023/templates/company-news-blog-post copy.html` - Duplicate
3. `Hotwax_Systems_July2023/templates/ofbiz-tutorial-blog-post copy 2.html` - Duplicate

**Hotwax Modules (should be removed):**
1. `home-slider clone.module/` - Duplicate module
2. `home-slider copy.module/` - Duplicate module
3. `odometer copy.module/` - Duplicate module
4. `home-slider-testing.module/` - Test module
5. `related-posts-filtered-test.module/` - Test module

**Nixon Modules (should be removed):**
1. `services clone.module/` - Duplicate module
2. `services-v2 copy.module/` - Duplicate module
3. `testimonial-slider-v2 copy.module/` - Duplicate module
4. `two-column-content copy.module/` - Duplicate module
5. `related-blog-feed-testbyAshraful.module/` - Test module
6. `related-blog-feed-testbyAshrafulautomatic.module/` - Test module

**Nixon Templates:**
1. `Nixon/templates/team-page clone.html` - Duplicate template
2. `Nixon/templates/blog-post.html.bak` - Backup file
3. `Nixon/templates/migration-test-page.html` - Test page (used as preview, but verify if still needed)

**Global Content:**
1. `Global content/Global Groups/HWC/HWC/HWC - Footer.template.json`
   - Alternative: `HWC - Header- No Navigation.template.json`
2. `Global content/Global Groups/hubtheme Theme/*/Footer (Clone).template.json` - Cloned footer
3. `Global content/Global Groups/hubtheme Theme/*/Footer (Clone-1).template.json` - Cloned footer

**Other:**
1. `HotWax_2021/Global Modules/HotWax_Footer_Live copy.template.json` - Copy of global

### Backup/Unused Files:
- `Nixon/images/testimonial_author.png` - In images folder, possibly unused
- `Nixon/images/testimonial_bg.png` - In images folder, possibly unused  
- `Nixon/images/template-previews/backup-unsubscribe.png` - Marked as backup
- `Nixon/templates/system/backup-unsubscribe.html` - Marked as backup

### Empty Files (0 bytes):
Multiple .js and .css files in modules are empty (0 bytes) - likely placeholders or unused.

---

## 7. LEGACY/ARCHIVED FOLDERS

### Coded Files (1.1MB) - FULLY ARCHIVED

**Purpose**: Archive of old "coded" template files, not managed by theme system

**Content**:
```
Coded files/Custom/
├── email/
│   ├── HWC/                         [Old HWC email theme]
│   ├── HWS/                         [Old HWS email theme]
│   ├── Lead_Flows/                  [Old lead flow emails]
│   ├── default/                     [Old default emails]
│   ├── responsive/                  [Old responsive emails]
│   └── responsive_email/            [Old responsive variant]
│
├── page/
│   ├── HWC_-_2017-03/              [HWC 2017 archive]
│   ├── Hotwaxsystems_Aug2016-theme/ [HWS 2016 archive]
│   ├── Marketplace_Templates/       [Marketplace 2016]
│   ├── Templates/                   [Old templates]
│   ├── company_theme/               [Company theme archive]
│   ├── web_page_basic/              [Basic pages]
│   └── css/                         [CSS files]
│
└── system/
    ├── css/                         [System CSS]
    └── default/                     [Default system files]
```

**Status**: These are archived "coded" files (HTML/CSS/JS files written outside the module/theme system). Not actively used if the theme system is active.

**Recommendation**: Archive separately or remove if using theme system exclusively.

---

### HotWax_2021 (40KB) - LEGACY THEME

**Purpose**: Previous iteration of Hotwax Systems theme from 2021

**Content**: Only 1 item
```
Global Modules/
└── HotWax_Footer_Live copy.template.json
```

**Status**: Likely replaced by Hotwax_Systems_July2023

**Recommendation**: Can be removed if Hotwax_Systems_July2023 is the only active theme.

---

### Global Content Legacy Groups

**Legacy Global Theme Groups** (2016 era - not actively used):
1. Hotwaxsystems_Aug2016 Theme/ - 2016 version
2. Oceania Theme 2016/ - 2016 version
3. hubtheme Theme/ - Mixed/legacy content with clones

**Recommendation**: Review which templates are still in use. Remove if not needed.

---

### Marketplace (1.2MB)

**Purpose**: Marketplace-ready theme templates and modules

**Content**:
```
Marketplace/
├── HubSpotSiteSetup/
│   └── Vast_Site_Setup/            [Complete "Vast" theme]
│       ├── Coded_Files/
│       ├── Templates/
│       └── Custom_Modules/
│
└── HubSpot/                         [Other marketplace items]
```

**Status**: These appear to be complete theme packages ready for marketplace distribution, separate from the main design-manager themes.

---

## 8. STATISTICS SUMMARY

```
TOTAL FILES: 1,081 files
TOTAL SIZE: 176MB

BREAKDOWN BY THEME:
- Nixon base theme:                799 files (171MB)
  - Modules: 66
  - Templates: 42
  - Images: 238+ (96MB+)
  - CSS: 90 files
  - JS: 76 files

- Hotwax_Systems_July2023 (active): 282 files (3.4MB)
  - Modules: 45
  - Templates: 8
  - CSS: 48 files (optimized)
  - JS: 47 files (optimized)

SECONDARY DIRECTORIES:
- Templates/Custom:               1.1MB (centralized templates)
- Marketplace:                    1.2MB (marketplace themes)
- Coded files (archived):         1.1MB (legacy)
- Global content:                 248KB (shared headers/footers)
- Custom modules:                 28KB (supplementary)
- HotWax_2021:                    40KB (legacy theme)

INTERNATIONALIZATION:
- Locale directories: 102 directories
- Locale files: 129 files
- Supports 20+ languages across modules

CONFIGURATION FILES:
- Modules with fields.json: 106 (properly structured)
- Meta.json files: Comprehensive
- Module structure: Consistent (module.html, module.css, module.js pattern)
```

---

## 9. RECOMMENDATIONS FOR REFACTORING/CLEANUP

### PRIORITY 1 - IMMEDIATE CLEANUP (Safe deletions):

1. **Delete root-level test files**:
   - `/design-manager/test.html`
   - `/design-manager/Blog_detail.html`

2. **Delete duplicate modules** (VERIFY FIRST):
   - Nixon: services clone, services-v2 copy, testimonial-slider-v2 copy, two-column-content copy
   - Hotwax: home-slider clone, home-slider copy, odometer copy

3. **Delete test modules** (VERIFY FIRST):
   - Nixon: related-blog-feed-testbyAshraful, related-blog-feed-testbyAshrafulautomatic
   - Hotwax: home-slider-testing, related-posts-filtered-test

4. **Delete duplicate templates** (VERIFY FIRST):
   - Hotwax: blog-index copy.html, company-news-blog-post copy.html, ofbiz-tutorial-blog-post copy 2.html
   - Nixon: team-page clone.html, blog-post.html.bak

5. **Delete backup images**:
   - Remove backup-unsubscribe.png and backup-unsubscribe.html system files

### PRIORITY 2 - LEGACY CONTENT REVIEW:

1. **Review and remove legacy Global Content groups** (2016):
   - Hotwaxsystems_Aug2016 Theme
   - Oceania Theme 2016
   - Check which headers/footers are actually used before deleting

2. **Review HotWax_2021 folder**:
   - If Hotwax_Systems_July2023 is the only active theme, remove this

3. **Archive or remove Coded files folder**:
   - If using modern theme system exclusively, can be removed
   - Otherwise, document why it exists and organize better

### PRIORITY 3 - OPTIMIZATION & ORGANIZATION:

1. **Remove empty files** (0 bytes):
   - Many module.js and module.css files are empty
   - These are likely placeholders - verify before removal

2. **Consolidate duplicated fonts**:
   - Hotwax duplicates Nixon's fonts directory
   - Consider symlinking or inheriting via theme system

3. **Document module usage**:
   - Some shared modules (5) exist in both themes with customizations
   - Document which version is used where

4. **Optimize image assets**:
   - Nixon images folder is 96MB+
   - Consider compressing or moving to CDN if not already done

5. **Review performance-critical CSS**:
   - Hotwax theme has recent performance optimization work
   - Document which CSS files are critical path vs. non-critical

### PRIORITY 4 - DOCUMENTATION:

1. Create module reference guide showing:
   - Which modules are inherited vs. overridden
   - Which modules are Hotwax-exclusive
   - Module dependencies

2. Document performance optimizations:
   - List all performance-critical CSS/JS files
   - Document why each optimization exists

3. Create theme extension guide:
   - How to create new client themes extending Nixon

---

## 10. CRITICAL FINDINGS

### Positive Aspects:
1. ✓ Clean module structure (consistent meta.json, fields.json, module.html/css/js pattern)
2. ✓ Good internationalization support (102 locale directories, 20+ languages)
3. ✓ Proper theme inheritance model (Hotwax extends Nixon)
4. ✓ Recent performance optimizations in Hotwax theme
5. ✓ Well-organized custom modules and marketplace themes

### Concerns:
1. ⚠ Multiple backup/copy/clone files and modules cluttering the codebase
2. ⚠ Test modules left in active themes (5+ test modules)
3. ⚠ Legacy archived folders taking up 1.1MB (Coded files)
4. ⚠ Legacy 2016 theme groups in Global content still present
5. ⚠ Empty .js and .css files (placeholders?) in modules
6. ⚠ Large image assets (96MB+ in Nixon images) - not optimized?
7. ⚠ Hotwax theme duplicates font directories from Nixon (inheritance not used)

### Risk Areas:
1. **Duplicate shared modules**: The 5 shared modules (blog-banner, blog-listings, etc.) exist in both themes - need to verify which version is actually used
2. **Performance CSS files**: Recent optimization work in Hotwax theme needs to be tested to ensure nothing broke
3. **Migration test page**: Used as preview in both themes but never delete confirmation

---

## 11. FILE SIZE BREAKDOWN

```
Nixon Images:           96MB+ (87% of Nixon size)
Nixon Modules:          ~30MB
Nixon CSS:              ~2MB  
Nixon Templates:        ~2MB
Nixon JS:               ~1.5MB
Hotwax Modules:         ~1.5MB
Hotwax CSS:             ~0.8MB
Hotwax Templates:       ~0.3MB
Hotwax JS:              ~0.3MB
Marketplace:            1.2MB
Coded files archive:    1.1MB
Templates/Custom:       1.1MB
Global content:         248KB
Custom modules:         28KB
HotWax_2021:            40KB
```

**Key Insight**: The Nixon theme is primarily bloated by its image assets (96MB+). Consider whether all images are actually used in active templates.

---

## CONCLUSION

The HubSpot Design Manager codebase is well-structured with a proper theme inheritance model and good module organization. However, it needs cleanup of:
1. Duplicate and test files (7 duplicate modules, 5+ test modules, 4 duplicate templates)
2. Legacy archived content (1.1MB Coded files, legacy 2016 themes)
3. Documentation of which legacy global content is actually used
4. Verification of large image assets in Nixon

The Hotwax_Systems_July2023 theme shows recent performance optimization work and is actively maintained. Total codebase size is reasonable (~176MB) given the number of modules and image assets, but could be reduced by 10-15% through cleanup of duplicates and legacy content.
