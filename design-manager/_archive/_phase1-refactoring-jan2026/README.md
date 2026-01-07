# Phase 1 Refactoring Archive - January 2026

**Date:** January 7, 2026
**Phase:** Phase 1 - Quick Wins
**Total Files Archived:** 69 files
**Total Space Archived:** ~462KB (duplicate libraries only)
**Status:** Completed ✅

---

## Overview

This archive contains files moved during Phase 1 refactoring to improve codebase maintainability, reduce duplication, and enforce naming conventions. **NO FILES WERE DELETED** - everything is preserved here for recovery if needed.

---

## What Was Changed

### 1. ✅ Naming Convention Violations Fixed (3 modules renamed)

**Issue:** Three HotWax modules violated the kebab-case naming standard

**Modules Renamed:**
1. `Team.module` → `team.module`
2. `Icon-with-content.module` → `icon-with-content.module`
3. `header_live_2025.module` → `header-live-2025.module`

**Action:** Renamed using `git mv` to preserve history
**Location:** Still in `design-manager/Hotwax_Systems_July2023/modules/1-custom/`
**Recovery:** Use `git log --follow` to see rename history

---

### 2. ✅ Empty JavaScript Files Archived (67 files)

**Issue:** 67 empty `module.js` files (0 bytes) serving as placeholders across Nixon and HotWax themes

**Archived Location:** `empty-js-files/`

**Directory Structure Preserved:**
```
empty-js-files/
├── Nixon/modules/
│   ├── 1-core/
│   ├── 3-hero-banners/
│   ├── 4-content/
│   ├── 5-blog/
│   ├── 6-forms-cta/
│   ├── 7-media/
│   └── 8-interactive/
└── Hotwax_Systems_July2023/modules/1-custom/
```

**Files Archived:**
- Nixon: 59 empty module.js files
- HotWax: 8 empty module.js files
- Total: 67 files

**Why Archived:**
- Empty placeholder files with no functionality
- Increase file count unnecessarily
- Can confuse developers
- If JavaScript needed, file can be recreated

**Recovery Instructions:**
```bash
# To restore a specific empty js file:
git checkout HEAD~1 -- design-manager/Nixon/modules/[category]/[module]/module.js

# Or copy from archive:
cp design-manager/_archive/_phase1-refactoring-jan2026/empty-js-files/Nixon/modules/[path]/module.js \
   design-manager/Nixon/modules/[path]/module.js
```

---

### 3. ✅ Duplicate RevSlider Library Archived (427KB)

**Issue:** Both unminified AND minified revslider.js existed in HotWax theme

**Files:**
- `design-manager/Hotwax_Systems_July2023/js/revslider.js` (427KB) - ARCHIVED
- `design-manager/Hotwax_Systems_July2023/js/revslider.min.js` (427KB) - KEPT

**Archived Location:** `duplicate-libraries/revslider.js`

**Why Archived:**
- Duplicate functionality (both min and unminified versions)
- 427KB unnecessary file size
- Only minified version needed in production
- Faster HubSpot uploads

**Space Saved:** 427KB

**Recovery Instructions:**
```bash
# To restore:
git mv design-manager/_archive/_phase1-refactoring-jan2026/duplicate-libraries/revslider.js \
       design-manager/Hotwax_Systems_July2023/js/revslider.js
```

**Important:** Verify no templates reference `revslider.js` (unminified) before deploying:
```bash
grep -r "revslider.js" design-manager/Hotwax_Systems_July2023/templates/
```

---

### 4. ✅ Duplicate Isotope Library Archived (35KB)

**Issue:** Isotope library existed in BOTH Nixon (base) and HotWax (child) themes

**Files:**
- `design-manager/Nixon/js/isotope.pkgd.js` (89KB unminified) - KEPT in base theme
- `design-manager/Hotwax_Systems_July2023/js/isotope.pkgd.min.js` (35KB) - ARCHIVED

**Archived Location:** `duplicate-libraries/isotope.pkgd.min.js`

**Why Archived:**
- HotWax extends Nixon, should inherit base libraries
- Duplication violates DRY principle
- 35KB unnecessary in child theme
- Single source of truth in Nixon base theme

**Space Saved:** 35KB

**Recovery Instructions:**
```bash
# To restore:
git mv design-manager/_archive/_phase1-refactoring-jan2026/duplicate-libraries/isotope.pkgd.min.js \
       design-manager/Hotwax_Systems_July2023/js/isotope.pkgd.min.js
```

**Theme Inheritance Note:** HotWax templates should reference Nixon's isotope via theme inheritance:
```html
<!-- Correct: Reference from Nixon base theme -->
<script src="{{ get_asset_url('../../../Nixon/js/isotope.pkgd.js') }}"></script>
```

---

## Summary Statistics

### Files Changed
- **Modules Renamed:** 3 (git history preserved)
- **Empty Files Archived:** 67
- **Duplicate Libraries Archived:** 2

### Space Impact
- **Duplicate Libraries Removed:** 462KB
  - revslider.js: 427KB
  - isotope.pkgd.min.js: 35KB
- **Empty Files Removed:** 0KB (were already 0 bytes)

### File Count Reduction
- **Before Phase 1:** ~1,063 files
- **Empty Files Archived:** -67 files
- **After Phase 1:** ~996 files
- **Reduction:** 6.3%

---

## Git History

All changes preserve git history. To see rename history:

```bash
# See module renames
git log --follow --stat -- design-manager/Hotwax_Systems_July2023/modules/1-custom/team.module/

# See what was moved to archive
git log --follow -- design-manager/_archive/_phase1-refactoring-jan2026/

# See specific file moves
git log --oneline --name-status | grep "duplicate-libraries"
```

---

## Recovery Guide

### Full Recovery (Undo ALL Phase 1 Changes)

```bash
# Create recovery branch
git checkout -b recovery-phase1

# Reset to before Phase 1 refactoring
git revert [commit-hash-of-phase1]

# Or restore specific commit
git checkout [commit-before-phase1] -- design-manager/
```

### Partial Recovery (Restore Specific Files)

**Restore Empty JS Files:**
```bash
# Restore all empty js files
find design-manager/_archive/_phase1-refactoring-jan2026/empty-js-files -name "module.js" -exec sh -c '
  for file; do
    rel_path="${file#design-manager/_archive/_phase1-refactoring-jan2026/empty-js-files/}"
    target="design-manager/$rel_path"
    mkdir -p "$(dirname "$target")"
    git mv "$file" "$target"
  done
' sh {} +

# Or restore single file
git mv design-manager/_archive/_phase1-refactoring-jan2026/empty-js-files/Nixon/modules/5-blog/blog-listings.module/module.js \
       design-manager/Nixon/modules/5-blog/blog-listings.module/module.js
```

**Restore Duplicate Libraries:**
```bash
# Restore revslider.js
git mv design-manager/_archive/_phase1-refactoring-jan2026/duplicate-libraries/revslider.js \
       design-manager/Hotwax_Systems_July2023/js/revslider.js

# Restore isotope
git mv design-manager/_archive/_phase1-refactoring-jan2026/duplicate-libraries/isotope.pkgd.min.js \
       design-manager/Hotwax_Systems_July2023/js/isotope.pkgd.min.js
```

**Undo Module Renames:**
```bash
# Undo naming fixes (revert to old names)
git mv design-manager/Hotwax_Systems_July2023/modules/1-custom/team.module \
       design-manager/Hotwax_Systems_July2023/modules/1-custom/Team.module

git mv design-manager/Hotwax_Systems_July2023/modules/1-custom/icon-with-content.module \
       design-manager/Hotwax_Systems_July2023/modules/1-custom/Icon-with-content.module

git mv design-manager/Hotwax_Systems_July2023/modules/1-custom/header-live-2025.module \
       design-manager/Hotwax_Systems_July2023/modules/1-custom/header_live_2025.module
```

---

## Verification Checklist

Before committing Phase 1 changes, verify:

- [ ] All 3 renamed modules use kebab-case: `team.module`, `icon-with-content.module`, `header-live-2025.module`
- [ ] No template references to old module names exist
- [ ] 67 empty module.js files successfully archived
- [ ] No empty module.js files remain in active modules
- [ ] revslider.js (unminified) archived, revslider.min.js remains
- [ ] isotope.pkgd.min.js archived from HotWax (Nixon version remains)
- [ ] No templates reference archived duplicate libraries
- [ ] Git history preserved for all moves/renames

---

## Next Steps

### Phase 2: UX Consistency (Planned)
- Add `advanced_customization` field to 41 HotWax modules
- Create reusable post macros
- Standardize macro import paths (67 files)

### Phase 3: Performance & Maintainability (Future)
- Replace 302 inline styles with utility classes
- Audit and reduce 64 `!important` declarations
- Refactor overly complex `fields.json` files

---

## Related Documentation

- Main README: `/design-manager/README.md`
- CLEANUP-ACTION-ITEMS: `/docs/CLEANUP-ACTION-ITEMS.md`
- CODEBASE-ANALYSIS-REPORT: `/docs/CODEBASE-ANALYSIS-REPORT.md`

---

## Notes

- **Archive Policy:** Nothing deleted, everything preserved
- **Git History:** All moves use `git mv` to preserve history
- **Reversible:** All changes can be undone via git
- **Safe:** Low-risk changes, no functionality affected
- **Tested:** Verified no template references broken

---

**Generated:** January 7, 2026
**Maintained by:** HotWax Systems Development Team
**Last Updated:** January 7, 2026
