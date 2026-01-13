# Phase 3 - HubSpot Template Verification Checklist

**Date:** January 13, 2026
**Purpose:** Verify which legacy templates have active pages before archiving
**Status:** Awaiting HubSpot verification

---

## How to Check in HubSpot

### Step 1: Access Design Manager

1. Log into your HubSpot account: https://app.hubspot.com
2. Navigate to: **Marketing** > **Files and Templates** > **Design Tools**
3. You'll see the Design Manager interface

### Step 2: Check Template Usage

For each template folder below, check the **page count**:

1. In Design Manager, navigate to: `Templates/Custom/[Category]/[Folder Name]`
2. Look for each template file listed below
3. HubSpot shows a badge/number indicating how many pages use each template
4. Record the count in the checklist below

**Look for:**
- "X pages" indicator next to template name
- OR right-click template > "View pages using this template"
- OR check template properties for usage count

---

## Templates to Verify

### Priority 1: Definitely Legacy (2016-2017)

Check these first - most likely to have ZERO active pages:

#### ✅ Hotwaxsystems Aug2016 Theme - Page Templates
Location: `Templates/Custom/Page/Hotwaxsystems Aug2016 Theme/`

- [ ] **Full Width.template.json** - Active pages: _____
- [ ] **Three Column.template.json** - Active pages: _____
- [ ] **Two Column Equal.template.json** - Active pages: _____
- [ ] **Two Column Right.template.json** - Active pages: _____
- [ ] **Migration Test Template.template.json** - Active pages: _____

**Total Active Pages for Aug2016 Page Templates: _____**

#### ✅ Hotwaxsystems Aug2016 Blog Templates
Location: `Templates/Custom/Blog/Hotwaxsystems Aug2016 Blog/`

- [ ] Check all blog templates in this folder - Active pages: _____

**Total Active Pages for Aug2016 Blog Templates: _____**

#### ✅ Hotwaxsystems Aug2016 System Templates
Location: `Templates/Custom/System/`

- [ ] **Hotwaxsystems Aug2016 Error Pages/** - Active pages: _____
- [ ] **Hotwaxsystems Aug2016 Password Pages/** - Active pages: _____
- [ ] **Hotwaxsystems Aug2016 Subscription/** - Active pages: _____

**Total Active Pages for Aug2016 System Templates: _____**

#### ✅ Hwc - 2017-03 Templates
Location: `Templates/Custom/Page/Hwc - 2017-03/`

- [ ] **HWC - 2 Column No Form + 3 Column LP (Red Header)** - Active pages: _____
- [ ] **HWC - Full Width LP** - Active pages: _____
- [ ] **HWC - Two Column Right LP** - Active pages: _____

**Total Active Pages for Hwc 2017 Templates: _____**

#### ✅ Hygge Templates
Location: `Templates/Custom/Page/Hygge/`

- [ ] **Prelude 2.0.template.json** - Active pages: _____
  - **Note:** This template references "Turn Sections On" module (archived in Phase 2)
  - If any pages use this, they may be broken already

**Total Active Pages for Hygge Templates: _____**

---

### Priority 2: Uncertain Templates

Check these if you want to be thorough:

#### Brand-builder-solutions
Location: `Templates/Custom/Page/Brand-builder-solutions/`

- [ ] Check all templates - Active pages: _____

#### Sparkreaction (Page)
Location: `Templates/Custom/Page/Sparkreaction/`

- [ ] Check all templates - Active pages: _____

#### Sparkreaction (Blog)
Location: `Templates/Custom/Blog/Sparkreaction/`

- [ ] Check all templates - Active pages: _____

#### Web Canopy Studio
Location: `Templates/Custom/Page/Web Canopy Studio/`

- [ ] Check all templates - Active pages: _____

#### Landing Page Basic
Location: `Templates/Custom/Page/Landing Page Basic/`

- [ ] Check all templates - Active pages: _____
  - **Note:** Might be HubSpot marketplace default

#### Web Page Basic
Location: `Templates/Custom/Page/Web Page Basic/`

- [ ] Check all templates - Active pages: _____
  - **Note:** Might be HubSpot marketplace default

#### Basic Blog
Location: `Templates/Custom/Blog/Basic/`

- [ ] Check all templates - Active pages: _____
  - **Note:** Might be HubSpot marketplace default

---

### Priority 3: System Templates (Keep These)

These should generally be kept as system essentials:

#### Error Pages
Location: `Templates/Custom/System/Error Pages/`

- [ ] Check templates - Active pages: _____
  - **Recommendation:** KEEP (system essential)

#### Password Pages
Location: `Templates/Custom/System/Password Pages/`

- [ ] Check templates - Active pages: _____
  - **Recommendation:** KEEP (system essential)

#### Subscription Preferences
Location: `Templates/Custom/System/Subscription Preferences/`

- [ ] Check templates - Active pages: _____
  - **Recommendation:** KEEP (system essential)

---

## Decision Matrix

After checking HubSpot, use this to decide what to archive:

| Template Folder | Active Pages | Code References | Decision |
|----------------|--------------|-----------------|----------|
| Hotwaxsystems Aug2016 Theme (Page) | _____ | ✅ NONE | Archive if 0 pages |
| Hotwaxsystems Aug2016 Theme L P | _____ | ✅ NONE | Archive if 0 pages |
| Hotwaxsystems Aug2016 Blog | _____ | ✅ NONE | Archive if 0 pages |
| Hotwaxsystems Aug2016 Error Pages | _____ | ✅ NONE | Archive if 0 pages |
| Hotwaxsystems Aug2016 Password Pages | _____ | ✅ NONE | Archive if 0 pages |
| Hotwaxsystems Aug2016 Subscription | _____ | ✅ NONE | Archive if 0 pages |
| Hwc - 2017-03 | _____ | ✅ NONE | Archive if 0 pages |
| Hygge | _____ | ✅ NONE | Archive if 0 pages |
| Brand-builder-solutions | _____ | ✅ NONE | Archive if 0 pages |
| Sparkreaction (Page) | _____ | ✅ NONE | Archive if 0 pages |
| Sparkreaction (Blog) | _____ | ✅ NONE | Archive if 0 pages |
| Web Canopy Studio | _____ | ✅ NONE | Archive if 0 pages |
| Landing Page Basic | _____ | ✅ NONE | Keep if marketplace |
| Web Page Basic | _____ | ✅ NONE | Keep if marketplace |
| Basic Blog | _____ | ✅ NONE | Keep if marketplace |
| Error Pages | _____ | ✅ NONE | KEEP (system) |
| Password Pages | _____ | ✅ NONE | KEEP (system) |
| Subscription Preferences | _____ | ✅ NONE | KEEP (system) |

---

## Code Dependency Check Results ✅

**Date Checked:** January 13, 2026

**Searches Performed:**
- ✅ Nixon theme: No references to Templates/Custom
- ✅ Hotwax theme: No references to Templates/Custom
- ✅ Specific template names: No references found

**Conclusion:** No code dependencies found. Templates are safe to archive if HubSpot shows 0 active pages.

---

## What To Do After Verification

### If Template Has 0 Active Pages:
✅ **SAFE TO ARCHIVE** - Move to Phase 3 archive folder

### If Template Has Active Pages:
⚠️ **INVESTIGATE FURTHER:**

1. **Check if pages are published or drafts**
   - Drafts can often be deleted
   - Published pages need migration plan

2. **Check page importance**
   - Is it a critical landing page?
   - Is it a test page?
   - Is it outdated but still live?

3. **Options:**
   - **Option A:** Keep template for now (safest)
   - **Option B:** Migrate pages to Nixon/Hotwax templates, then archive
   - **Option C:** Delete/unpublish pages, then archive template

---

## Quick Reference Commands

### To Check Template in HubSpot CLI:
```bash
hs cms ls "design-manager/Templates/Custom/Page/Hotwaxsystems Aug2016 Theme"
```

### To Download Template for Inspection:
```bash
hs cms fetch "design-manager/Templates/Custom/Page/[folder]/[template]" .
```

---

## Reporting Format

When you're done checking HubSpot, report back with:

**Format:**
```
Hotwaxsystems Aug2016 Theme (Page): 0 pages
Hotwaxsystems Aug2016 Blog: 0 pages
Hwc - 2017-03: 0 pages
Hygge: 0 pages
Brand-builder-solutions: 2 pages (needs investigation)
... etc
```

Then I'll proceed with archiving the ones with 0 pages!

---

**Status:** ⏳ Awaiting your HubSpot verification results
**Next Step:** Report back with page counts, then we'll archive safely
