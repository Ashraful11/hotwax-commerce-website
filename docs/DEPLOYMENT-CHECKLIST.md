# Deployment Checklist - HubSpot Refactoring Changes

**Date Created:** January 9, 2026
**Refactoring Commits:** `b1154f0`, `3b31bb3`, `8c48f07`
**Rollback Point:** `8b6f940` (pre-refactoring)
**Risk Level:** LOW (2-3%)

---

## 📋 Pre-Deployment Checklist

### 1. Environment Verification

- [ ] Confirm HubSpot CLI is authenticated and connected
  ```bash
  hs account
  ```

- [ ] Verify you're working with correct HubSpot portal
  ```bash
  hs account info
  ```

- [ ] Check current git status
  ```bash
  git status
  git log --oneline -5
  ```

### 2. Code Review

- [ ] Review all commits since rollback point
  ```bash
  git log 8b6f940..HEAD --oneline
  git diff 8b6f940..HEAD --stat
  ```

- [ ] Verify no unexpected changes in diff
  ```bash
  git diff 8b6f940..HEAD
  ```

- [ ] Confirm all 4 uncommitted files are intentional
  ```bash
  git status
  ```

### 3. Backup Current State

- [ ] Note current commit hash for easy rollback
  ```bash
  git rev-parse HEAD > .last-deployment-commit
  ```

- [ ] Fetch current HubSpot files as backup (optional)
  ```bash
  hs cms fetch design-manager design-manager-backup-$(date +%Y%m%d)
  ```

- [ ] Document backup location: `____________________`

---

## 🧪 Testing Phase

### Test Environment (If Available)

**If you have a HubSpot sandbox/test portal:**

- [ ] Upload to test environment first
  ```bash
  hs cms upload design-manager design-manager --account=TEST_ACCOUNT
  ```

- [ ] Complete all tests below in test environment
- [ ] Only proceed to production after test success

### Critical Tests - Renamed Modules

**Test the 3 renamed modules are working:**

#### Test 1: Team Module
- [ ] Navigate to any page using "team" module
- [ ] Verify module displays correctly
- [ ] Check HubSpot page editor loads module settings
- [ ] **Pages to check:**
  - Team page
  - About page
  - Any custom pages with team sections

#### Test 2: Icon-with-Content Module
- [ ] Navigate to any page using "icon-with-content" module
- [ ] Verify icons and content display correctly
- [ ] Check HubSpot page editor loads module settings
- [ ] **Pages to check:**
  - Homepage
  - Service pages
  - Feature pages

#### Test 3: Header-Live-2025 Module
- [ ] Navigate to any page using "header-live-2025" module
- [ ] Verify header displays correctly
- [ ] Check HubSpot page editor loads module settings
- [ ] **Pages to check:**
  - Any pages with 2025 live header

**If any renamed module fails:**
- [ ] Note the specific page/template
- [ ] Check template references using HubSpot design manager
- [ ] Update references from old name to new name

### New Module Tests

#### Test 4: Related Engineering Blogs Module (New)
- [ ] Open HubSpot design manager
- [ ] Verify "related-engineering-blogs" module appears
- [ ] Try adding it to a test page
- [ ] Verify it doesn't throw errors (may show no content if no data)

### Advanced Customization Field Tests

**Test the 30 modules with new advanced_customization field:**

- [ ] Pick 3 sample modules from the list below
- [ ] Open each in HubSpot page editor
- [ ] Verify module settings load without errors
- [ ] Check for new "Advanced Customization" section (should be empty/default)
- [ ] Verify existing module content still displays correctly

**Sample modules to test (pick any 3):**
- accelerator-cta
- blog-banner
- home-slider
- portfolio
- post-by-topics
- tag-filter

### Blog Functionality Tests

**Test uncommitted blog changes:**

- [ ] Navigate to engineering blogs page
- [ ] Verify blog listings display correctly
- [ ] Check related posts section
- [ ] Verify no console errors in browser developer tools

### CSS & Macro Tests

- [ ] Verify utilities CSS doesn't break existing styles
  - Check 2-3 random pages for layout issues
  - Verify responsive behavior (mobile/tablet/desktop)

- [ ] Verify blog macros file doesn't cause errors
  - Navigate to blog post pages
  - Check browser console for errors

### JavaScript Tests

- [ ] Test interactive elements still work:
  - [ ] Sliders/carousels
  - [ ] Accordions
  - [ ] Form submissions
  - [ ] Navigation menus
  - [ ] Search functionality
  - [ ] Filters (portfolio, blog)

### Archived Files Tests

**Verify nothing breaks from archived files:**

- [ ] Check browser console on 5+ pages for missing file errors
- [ ] Look for 404 errors in Network tab
- [ ] Verify no "isotope.pkgd.min.js" errors (duplicate was archived)
- [ ] Verify no "revslider.js" errors (duplicate was archived)

**If you see missing file errors:**
- [ ] Note which file is missing
- [ ] Check if it's in the archive folder
- [ ] Restore from: `design-manager/_archive/_phase1-refactoring-jan2026/`

---

## 🚀 Deployment Process

### Option A: Deploy Everything (Recommended for First Time)

**Step 1: Commit Uncommitted Changes (if desired)**

- [ ] Review uncommitted blog changes
  ```bash
  git diff
  ```

- [ ] Commit if approved
  ```bash
  git add design-manager/Hotwax_Systems_July2023/modules/1-custom/fields.json
  git add design-manager/Hotwax_Systems_July2023/templates/HotWax-blog-post.html
  git add design-manager/Hotwax_Systems_July2023/templates/engineering-blogs.html
  git add design-manager/Nixon/modules/4-content/related-posts-by-tags.module/module.html
  git commit -m "feat: Add related engineering blogs module"
  ```

**Step 2: Upload to HubSpot**

- [ ] Upload entire design-manager folder
  ```bash
  hs cms upload design-manager design-manager
  ```

- [ ] Monitor upload progress
- [ ] Note any upload errors: `____________________`

**Step 3: Verify Upload Completion**

- [ ] Check HubSpot Design Manager UI
- [ ] Verify file count matches local count
- [ ] Check last modified dates updated

### Option B: Selective Deployment (If Cautious)

**Deploy in stages:**

**Stage 1: Safe Changes Only (New Files)**
- [ ] Upload new utility CSS
  ```bash
  hs cms upload design-manager/Nixon/css/utilities design-manager/Nixon/css/utilities
  ```

- [ ] Upload new blog macros
  ```bash
  hs cms upload design-manager/Nixon/macros design-manager/Nixon/macros
  ```

- [ ] Test: No impact expected (files not used yet)

**Stage 2: Module Field Updates**
- [ ] Upload HotWax modules with new fields
  ```bash
  hs cms upload design-manager/Hotwax_Systems_July2023/modules design-manager/Hotwax_Systems_July2023/modules
  ```

- [ ] Test: Verify modules still work in page editor

**Stage 3: Renamed Modules**
- [ ] Upload renamed module folders individually
  ```bash
  hs cms upload design-manager/Hotwax_Systems_July2023/modules/1-custom/team.module design-manager/Hotwax_Systems_July2023/modules/1-custom/team.module
  hs cms upload design-manager/Hotwax_Systems_July2023/modules/1-custom/icon-with-content.module design-manager/Hotwax_Systems_July2023/modules/1-custom/icon-with-content.module
  hs cms upload design-manager/Hotwax_Systems_July2023/modules/1-custom/header-live-2025.module design-manager/Hotwax_Systems_July2023/modules/1-custom/header-live-2025.module
  ```

- [ ] Delete old module folders in HubSpot UI (if they still exist)
- [ ] Test: Verify pages using these modules still work

**Stage 4: Templates & Remaining Changes**
- [ ] Upload template changes
  ```bash
  hs cms upload design-manager/Hotwax_Systems_July2023/templates design-manager/Hotwax_Systems_July2023/templates
  ```

- [ ] Upload Nixon module updates
  ```bash
  hs cms upload design-manager/Nixon/modules design-manager/Nixon/modules
  ```

---

## 🔍 Post-Deployment Verification

### Immediate Checks (Within 5 Minutes)

- [ ] **Homepage Test**
  - Open homepage in browser
  - Verify layout looks correct
  - Check browser console for errors
  - Test mobile view
  - Test desktop view

- [ ] **Blog Pages Test**
  - Open blog index page
  - Open 2-3 individual blog posts
  - Verify layouts correct
  - Check related posts section
  - Test pagination

- [ ] **Key Landing Pages Test**
  - Services page
  - About/Team page
  - Contact page
  - Portfolio page (if applicable)
  - Any high-traffic pages

- [ ] **HubSpot Page Editor Test**
  - Open 3-5 pages in HubSpot editor
  - Verify modules load in sidebar
  - Try editing module content
  - Verify no error messages
  - Test adding renamed modules to page

### Browser Testing (Within 15 Minutes)

- [ ] **Chrome/Edge** (Desktop)
  - Test 5+ key pages
  - Check console for errors

- [ ] **Firefox** (Desktop)
  - Test 2-3 key pages
  - Check console for errors

- [ ] **Safari** (Desktop - if Mac available)
  - Test 2-3 key pages
  - Check console for errors

- [ ] **Mobile Safari** (or responsive mode)
  - Test 3+ key pages
  - Verify responsive layouts

- [ ] **Mobile Chrome** (or responsive mode)
  - Test 3+ key pages
  - Verify responsive layouts

### Functional Testing (Within 30 Minutes)

- [ ] **Forms**
  - Test 2-3 forms submission
  - Verify submissions reach HubSpot

- [ ] **Search**
  - Test site search functionality
  - Verify results display

- [ ] **Filters**
  - Test blog topic filters
  - Test portfolio filters
  - Verify results update correctly

- [ ] **Navigation**
  - Test main navigation menu
  - Test footer links
  - Test mobile menu

- [ ] **Interactive Elements**
  - Test sliders/carousels
  - Test accordions
  - Test tabs
  - Test lightboxes/modals

### Performance Checks

- [ ] Run PageSpeed Insights on 2-3 key pages
  - Homepage: `____________________`
  - Blog page: `____________________`
  - Landing page: `____________________`

- [ ] Verify no significant performance degradation
- [ ] Check for new console warnings/errors

---

## 📊 Monitoring Period (24-48 Hours)

### Hour 1-2: Active Monitoring

- [ ] Monitor HubSpot analytics for traffic drops
- [ ] Check error rates in browser console
- [ ] Review user feedback channels (if any)
- [ ] Test 2-3 pages every 30 minutes

### Hour 2-8: Regular Checks

- [ ] Check analytics every 2 hours
- [ ] Review any support tickets
- [ ] Test random pages periodically

### Hour 8-24: Periodic Checks

- [ ] Check analytics 2-3 times
- [ ] Review any issues reported
- [ ] Test pages once more before end of day

### Day 2: Final Verification

- [ ] Review 24-hour analytics
- [ ] Check for any patterns of issues
- [ ] Verify all functionality stable
- [ ] Document any issues found: `____________________`

---

## 🚨 Issue Response Plan

### If Minor Issues Found (1-2 broken elements)

**Step 1: Identify Scope**
- [ ] Which page(s) affected?
- [ ] Which module(s) affected?
- [ ] How many users impacted?

**Step 2: Quick Fix Attempt**
- [ ] Check if it's a module reference issue
- [ ] Update template references if needed
- [ ] If archived file needed, restore from:
  ```bash
  cp design-manager/_archive/_phase1-refactoring-jan2026/path/to/file design-manager/path/to/destination
  hs cms upload design-manager/path/to/destination design-manager/path/to/destination
  ```

**Step 3: Verify Fix**
- [ ] Test affected page(s)
- [ ] Monitor for 1 hour
- [ ] Document fix applied

### If Major Issues Found (Site-wide problems)

**Immediate Rollback Procedure:**

**Step 1: Rollback Git**
- [ ] Rollback local code to pre-refactoring
  ```bash
  git reset --hard 8b6f940
  ```

**Step 2: Deploy Old Version**
- [ ] Upload old version to HubSpot
  ```bash
  hs cms upload design-manager design-manager
  ```

**Step 3: Verify Restoration**
- [ ] Test key pages
- [ ] Verify issues resolved
- [ ] Monitor for 30 minutes

**Step 4: Post-Mortem**
- [ ] Document what went wrong
- [ ] Identify root cause
- [ ] Plan corrective action
- [ ] Determine if refactoring needs adjustment

---

## ✅ Deployment Success Criteria

Mark deployment as **SUCCESSFUL** when:

- [ ] All critical pages loading correctly
- [ ] All renamed modules functioning
- [ ] No increase in error rates
- [ ] No drop in analytics traffic
- [ ] No user complaints/issues
- [ ] 24 hours passed without incidents
- [ ] All functionality tests passed
- [ ] Performance metrics stable or improved

---

## 📝 Deployment Log

**Deployment Date:** `____________________`
**Deployed By:** `____________________`
**Deployment Start Time:** `____________________`
**Deployment End Time:** `____________________`
**Deployment Method Used:** ☐ Option A (Full)  ☐ Option B (Staged)

### Issues Encountered:

1. `____________________`
2. `____________________`
3. `____________________`

### Resolutions Applied:

1. `____________________`
2. `____________________`
3. `____________________`

### Final Status: ☐ SUCCESS  ☐ PARTIAL  ☐ ROLLED BACK

### Notes:

```
____________________
____________________
____________________
```

---

## 📞 Emergency Contacts

**HubSpot Support:** https://help.hubspot.com/
**Internal Team Contact:** `____________________`
**Developer Contact:** `____________________`

---

## 🔗 Related Documentation

- [Phase 1 Refactoring Summary](./PHASE1-REFACTORING-SUMMARY.md)
- [Phase 2 Refactoring Summary](./PHASE2-REFACTORING-SUMMARY.md)
- [Phase 3 CSS Analysis](./PHASE3-CSS-ANALYSIS.md)
- [All Phases Complete Summary](./ALL-PHASES-COMPLETE.md)
- [Archive Recovery Guide](../design-manager/_archive/_phase1-refactoring-jan2026/README.md)

---

## 💡 Tips for Smooth Deployment

1. **Deploy during low-traffic hours** (typically late night or early morning)
2. **Have a second person available** to help monitor if possible
3. **Keep browser dev tools open** to catch errors quickly
4. **Use incognito/private mode** for testing to avoid cache issues
5. **Test on actual devices** if possible, not just responsive mode
6. **Document everything** - notes help with future deployments
7. **Don't panic** - rollback is quick and safe if needed
8. **Clear HubSpot cache** if changes don't appear immediately

---

**Created:** January 9, 2026
**Last Updated:** January 9, 2026
**Version:** 1.0
**Status:** Ready for Use ✅
