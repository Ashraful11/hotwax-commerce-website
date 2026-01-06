# HubSpot Design Manager - Organized Structure

**Last Updated:** January 6, 2026
**Status:** Refactored and Organized

## 📊 Overview

This repository contains HubSpot CMS themes, templates, modules, and assets organized for optimal developer experience.

**Stats:**
- **Total Files:** ~1,063 files (after cleanup)
- **Total Size:** ~166-171MB
- **Themes:** 2 (Nixon base + Hotwax client)
- **Modules:** 88+ modules (55+ Nixon + 33+ Hotwax)
- **Templates:** 60 templates
- **Languages:** 20+ supported

## 📁 Folder Structure

```
design-manager/
│
├── Nixon/                          # Base theme (171MB)
│   ├── modules/                    # 55+ modules in 8 categories
│   │   ├── 1-core/                # Core settings (2)
│   │   ├── 2-layout/              # Headers, footers (4)
│   │   ├── 3-hero-banners/        # Hero sections (5)
│   │   ├── 4-content/             # Content modules (31)
│   │   ├── 5-blog/                # Blog modules (6)
│   │   ├── 6-forms-cta/           # Forms, buttons (2)
│   │   ├── 7-media/               # Media, galleries (9)
│   │   └── 8-interactive/         # Interactive elements
│   ├── templates/                  # 54 templates
│   ├── css/                        # Base stylesheets
│   ├── js/                         # Base scripts
│   ├── images/                     # Base assets (96MB+)
│   └── theme.json                  # Theme configuration
│
├── Hotwax_Systems_July2023/       # Client theme (3.4MB)
│   ├── modules/                    # 33+ client modules
│   │   └── 1-custom/              # All client-specific modules
│   ├── templates/                  # 6 custom templates
│   ├── css/                        # Client stylesheets
│   ├── js/                         # Client scripts
│   └── theme.json                  # Extends Nixon
│
├── Templates/                      # Shared templates
│   └── Custom/                     # Custom template library
│
├── Global content/                 # Global headers/footers
│   └── Global Groups/             # Organized by theme
│
├── _archive/                       # Archived content (1.9MB)
│   ├── _duplicates/               # Duplicate files
│   ├── _test-files/               # Test files
│   ├── _legacy-themes/            # Old themes
│   ├── _legacy-coded-files/       # Pre-theme-system files
│   └── _legacy-global-2016/       # 2016 content
│
└── [Other system folders]
```

## 🎯 Theme Architecture

### Nixon (Base Theme)
- **Purpose:** Foundation theme for all clients
- **Size:** 171MB
- **Modules:** 55+ organized modules
- **Status:** Production, stable base

### Hotwax_Systems_July2023 (Client Theme)
- **Purpose:** Active client customizations
- **Extends:** Nixon base theme
- **Size:** 3.4MB
- **Modules:** 33+ client-specific
- **Status:** Production, actively maintained

**Inheritance Model:**
```
Hotwax_Systems_July2023
    └── extends Nixon
            └── provides base modules & assets
```

## 🚀 Recent Refactoring (Jan 2026)

### Phase 1: Cleanup
- ✅ Created organized `_archive/` structure
- ✅ Moved 18 duplicate/test files (NO deletion)
- ✅ Archived legacy content (1.9MB)
- ✅ Added comprehensive analysis docs

### Phase 2: Module Reorganization
- ✅ Organized Nixon modules into 8 logical categories
- ✅ Organized Hotwax modules into client-specific folder
- ✅ Updated 591 module files
- ✅ All git operations preserved as renames

### Phase 3: Template Path Updates
- ✅ Updated all template module references
- ✅ Paths now reflect categorized structure
- ✅ Added README documentation

## 📋 Module Categories Explained

| Category | Purpose | Examples |
|----------|---------|----------|
| **1-core** | Essential page settings | page-settings, post-page-settings |
| **2-layout** | Site structure | header, footer, menu |
| **3-hero-banners** | Above-fold sections | banner, home-banner, hero-section |
| **4-content** | Content blocks | services, teams, pricing, testimonials |
| **5-blog** | Blog functionality | blog-listings, pagination, topics |
| **6-forms-cta** | User actions | buttons, forms, CTAs |
| **7-media** | Visual content | galleries, videos, portfolios |
| **8-interactive** | Dynamic elements | counters, filters, maps |

## 🔧 Development Workflow

### Working with Modules

**Nixon modules (base):**
```html
{% module "banner" path="../modules/3-hero-banners/banner", label="Banner" %}
```

**Hotwax modules (client):**
```html
{% module "blog_banner" path="../modules/1-custom/blog-banner", label="Blog Banner" %}
```

**Inherited Nixon modules from Hotwax:**
```html
{% module "post_settings" path="../modules/1-core/post-page-settings", label="Settings" %}
```

### HubSpot CLI Commands

**Upload changes:**
```bash
hs cms upload design-manager/Nixon/ Nixon/
hs cms upload design-manager/Hotwax_Systems_July2023/ Hotwax_Systems_July2023/
```

**Watch for auto-upload:**
```bash
hs cms watch design-manager/Nixon/ Nixon/
```

**Fetch from HubSpot:**
```bash
hs cms fetch Nixon design-manager/Nixon/
```

## 📚 Documentation Files

- `Nixon/modules/README.md` - Nixon module documentation
- `Hotwax_Systems_July2023/modules/README.md` - Hotwax module documentation
- `BACKUP-RECOVERY-GUIDE.md` - Recovery instructions
- `CODEBASE-ANALYSIS-REPORT.md` - Detailed analysis (24KB)
- `ARCHITECTURE-DIAGRAM.md` - Visual diagrams
- `CLEANUP-ACTION-ITEMS.md` - Cleanup guide

## 🔄 Recovery & Backup

### Git Backups
- **Branch:** `backup/pre-refactor-20260106`
- **Tag:** `pre-refactor-backup-20260106`

### Restore if Needed
```bash
# Full restore
git checkout backup/pre-refactor-20260106

# Restore specific file
git checkout backup/pre-refactor-20260106 -- path/to/file
```

## ⚠️ Important Notes

### Before Making Changes
1. **Test locally** before uploading to HubSpot
2. **Nixon changes** affect ALL client themes
3. **Always backup** before major changes
4. **Module paths** must match folder structure exactly

### Archive Policy
- **Nothing deleted** - all old files in `_archive/`
- **Duplicates** preserved in `_archive/_duplicates/`
- **Test files** preserved in `_archive/_test-files/`
- **Legacy content** preserved in `_archive/_legacy-*/`

## 📊 Performance Metrics

### Cleanup Results
- Files archived: 18+ duplicate/test files
- Space cleaned: ~1.9MB
- Legacy content: Organized and preserved
- Module organization: 8 logical categories

### Module Distribution
- Nixon: 55+ modules across 8 categories
- Hotwax: 33+ client-specific modules
- Shared: 5 override modules

## 🔗 Resources

- **HubSpot CMS Docs:** https://developers.hubspot.com/docs/cms
- **Module Documentation:** https://developers.hubspot.com/docs/cms/building-blocks/modules
- **Theme Documentation:** https://developers.hubspot.com/docs/cms/building-blocks/themes
- **Repository:** https://github.com/Ashraful11/HotWax_System_website

## 👥 Team

**Generated by:** Hotwax_marketing
**Refactored:** January 6, 2026
**Maintained by:** Hotwax Systems Development Team

---

**Note:** This structure was carefully refactored to improve developer experience while preserving all existing functionality and files. All changes are reversible via git history.
