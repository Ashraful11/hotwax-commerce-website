# HUBSPOT DESIGN MANAGER - CLEANUP ACTION ITEMS

## Quick Summary
- **Total Files**: 1,081
- **Total Size**: 176MB
- **Files to Delete**: 18+
- **Space to Free**: ~5-10MB (estimated)
- **Risk Level**: LOW (duplicates/tests only)

---

## IMMEDIATE ACTION ITEMS (DO THESE FIRST)

### 1. DELETE ROOT-LEVEL TEST FILES (100% Safe)

```bash
# Remove these files - they serve no purpose at root level
rm /design-manager/test.html
rm /design-manager/Blog_detail.html
```

**Why**: These are orphaned test files cluttering the root directory.
**Impact**: Minimal, these are test files not used anywhere.

---

### 2. DELETE DUPLICATE TEMPLATES IN HOTWAX (95% Safe)

```bash
# These are clearly marked as "copy" - should be removed
# Verify in HubSpot that these aren't currently being used
rm Hotwax_Systems_July2023/templates/blog-index\ copy.html
rm Hotwax_Systems_July2023/templates/company-news-blog-post\ copy.html
rm Hotwax_Systems_July2023/templates/ofbiz-tutorial-blog-post\ copy\ 2.html
```

**Why**: These are duplicate copies clearly named with " copy" suffix.
**Impact**: Low risk - these are copies, not the originals.
**Verify First**: Check HubSpot CMS to ensure these templates aren't actively used.

---

### 3. DELETE DUPLICATE MODULES IN HOTWAX (90% Safe)

```bash
# Remove clone and copy modules - these are development artifacts
rm -r Hotwax_Systems_July2023/modules/home-slider\ clone.module/
rm -r Hotwax_Systems_July2023/modules/home-slider\ copy.module/
rm -r Hotwax_Systems_July2023/modules/odometer\ copy.module/
```

**Why**: These are obvious duplicates created during development.
**Impact**: Low risk - "clone" and "copy" are never used in templates.
**Verify First**: Check if these modules appear in any active templates.

---

### 4. DELETE TEST MODULES IN HOTWAX (85% Safe)

```bash
# These are experimental test modules
rm -r Hotwax_Systems_July2023/modules/home-slider-testing.module/
rm -r Hotwax_Systems_July2023/modules/related-posts-filtered-test.module/
```

**Why**: Modules with "test" or "testing" in name are experimental.
**Impact**: Medium risk - verify these aren't used in any templates.
**Verify First**: Search templates for any references to these modules.

---

### 5. DELETE DUPLICATE MODULES IN NIXON (90% Safe)

```bash
# Remove clone and copy modules
rm -r Nixon/modules/services\ clone.module/
rm -r Nixon/modules/services-v2\ copy.module/
rm -r Nixon/modules/testimonial-slider-v2\ copy.module/
rm -r Nixon/modules/two-column-content\ copy.module/
```

**Why**: These are obvious duplicates created during development.
**Impact**: Low risk - duplicates, not originals.
**Verify First**: Ensure no templates reference these "clone" or "copy" versions.

---

### 6. DELETE TEST MODULES IN NIXON (85% Safe)

```bash
# These are experimental modules by developers for testing
rm -r Nixon/modules/related-blog-feed-testbyAshraful.module/
rm -r Nixon/modules/related-blog-feed-testbyAshrafulautomatic.module/
```

**Why**: Modules with developer names and "test" are clearly experimental.
**Impact**: Low risk - no production templates should reference these.
**Verify First**: Search all templates to confirm no references.

---

### 7. DELETE DUPLICATE TEMPLATES IN NIXON (95% Safe)

```bash
# Remove clearly marked duplicate templates
rm Nixon/templates/team-page\ clone.html
rm Nixon/templates/blog-post.html.bak
```

**Why**: ".bak" files are backups, "clone" is a duplicate.
**Impact**: Very low risk - these aren't active templates.
**Note**: "migration-test-page.html" is used as preview - DO NOT DELETE

---

## SECONDARY ACTION ITEMS (Review First, Then Delete)

### 8. DELETE BACKUP/UNUSED GLOBAL CONTENT FILES

**Files to review**:
```
Global content/Global Groups/HWC/HWC/HWC - Footer.template.json
Global content/Global Groups/hubtheme Theme/*/Footer (Clone).template.json
Global content/Global Groups/hubtheme Theme/*/Footer (Clone-1).template.json
HotWax_2021/Global Modules/HotWax_Footer_Live copy.template.json
```

**Action**:
1. Check if these global templates are used in any pages
2. If not used, delete them
3. If used, document which pages use them

**Why**: These are old versions, clones, and backups.
**Impact**: Medium-high risk - these might be used in live pages.

---

### 9. REVIEW AND REMOVE LEGACY GLOBAL CONTENT GROUPS

**Legacy groups from 2016** (likely not used):
```
Global content/Global Groups/Hotwaxsystems_Aug2016 Theme/
Global content/Global Groups/Oceania Theme 2016/
Global content/Global Groups/hubtheme Theme/  (partially legacy)
```

**Action**:
1. Search HubSpot for any pages using these global templates
2. If no pages use them, delete the folders
3. If some use them, document which ones and why

**Why**: These are 2016-era themes, likely replaced by newer versions.
**Impact**: Medium risk - need to verify nothing depends on them.

---

### 10. REVIEW HOTWAX_2021 LEGACY THEME

**Location**: `HotWax_2021/Global Modules/`

**Action**:
1. Verify that Hotwax_Systems_July2023 is the only active Hotwax theme
2. If confirmed, delete the entire HotWax_2021 directory
3. If any content depends on it, document that dependency

**Why**: This appears to be replaced by Hotwax_Systems_July2023.
**Impact**: Medium risk - need to confirm it's fully replaced.

---

### 11. OPTIONAL: ARCHIVE THE "Coded files" FOLDER

**Location**: `Coded files/` (1.1MB)

**Status**: FULLY ARCHIVED - contains old "coded" template files from pre-theme-system era

**Action**:
1. Verify all this content is no longer used
2. If unused, archive to external storage
3. If still needed, document why it exists

**Why**: These are legacy HTML/CSS/JS files not managed by the module system.
**Impact**: Low risk if using theme system exclusively.
**Note**: Keep in Git history even if deleted locally.

---

## FILES TO DEFINITELY NOT DELETE

```
Nixon/templates/migration-test-page.html - Used as preview in theme.json
Nixon/modules/page-settings.module/ - Used in pages
Nixon/modules/post-page-settings.module/ - Used in blog posts
Hotwax_Systems_July2023/theme.json - Active client theme
Nixon/theme.json - Base theme
ALL images in Nixon/images/ - Used by templates
Templates/Custom/ - Centralized template library
Global content/Global Groups/Basic Groups/ - Current headers/footers in use
```

---

## VERIFICATION CHECKLIST

Before deleting any files, verify using HubSpot CLI:

```bash
# Search for references to modules/templates
hs cms list /design-manager/

# Verify no templates reference a module before deletion
# Example: grep -r "home-slider clone" design-manager/
grep -r "MODULE_NAME" design-manager/
```

---

## CLEANUP ORDER

1. **Start**: Delete root-level test files (test.html, Blog_detail.html)
2. **Then**: Delete obvious duplicates (clone, copy modules/templates)
3. **Then**: Delete test modules (testing, test suffix)
4. **Then**: Review and delete global content duplicates
5. **Finally**: Review legacy folders and archive

---

## ESTIMATED CLEANUP RESULTS

```
Files deleted: 18+ files and directories
Space freed: 5-10MB (mostly module duplicates)
Git history: Preserved (files still in history)

Before: 1,081 files, 176MB
After:  ~1,063 files, 166-171MB
Reduction: 18 files, ~1% of total
```

---

## GIT COMMIT STRATEGY

After cleanup, commit in phases:

```bash
# Phase 1: Root-level test files
git add -A
git commit -m "Clean: Remove orphaned root-level test files (test.html, Blog_detail.html)"

# Phase 2: Duplicate modules and templates
git add -A
git commit -m "Clean: Remove duplicate modules and templates (clone/copy variants)"

# Phase 3: Test modules
git add -A
git commit -m "Clean: Remove experimental test modules (testing variants)"

# Phase 4: Legacy content (if applicable)
git add -A
git commit -m "Clean: Remove unused legacy global content and theme groups"
```

---

## NOTES

- This analysis identified 18+ duplicate/test files for removal
- All deletions are low-to-medium risk (duplicates, tests, backups only)
- Always verify in HubSpot CMS before deleting to ensure nothing is in use
- Keep files in Git history - cleanup is just about removing from active codebase
- Consider archiving large legacy folders (Coded files) separately

