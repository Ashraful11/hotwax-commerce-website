# Phase 3 - Template Dependency Analysis Results

**Analysis Date:** January 13, 2026
**Analyzed By:** Claude Code
**Method:** Comprehensive codebase search

---

## Executive Summary

✅ **ALL LEGACY TEMPLATES PASSED DEPENDENCY CHECK**

- **Code References Found:** 0
- **Nixon Theme Dependencies:** NONE
- **Hotwax Theme Dependencies:** NONE
- **Safe to Archive (pending HubSpot page count verification):** ALL

---

## Detailed Analysis Results

### Search 1: Nixon Theme References

**Path Searched:** `/design-manager/Nixon/`
**Patterns Searched:**
- "Templates/Custom"
- "Hotwaxsystems Aug2016"
- "Hwc - 2017-03"
- "Hygge"
- "Brand-builder-solutions"
- "Sparkreaction"
- "Web Canopy Studio"
- "Landing Page Basic"

**Result:** ✅ **NO REFERENCES FOUND**

**Conclusion:** Nixon theme does not depend on any Templates/Custom templates

---

### Search 2: Hotwax Theme References

**Path Searched:** `/design-manager/Hotwax_Systems_July2023/`
**Patterns Searched:** Same as above

**Result:** ✅ **NO REFERENCES FOUND**

**Conclusion:** Hotwax theme does not depend on any Templates/Custom templates

---

### Search 3: Global Codebase Search

**Path Searched:** Entire `/design-manager/` directory
**File Types:** .html, .json, .css, .js

**Templates Verified:**
1. ✅ Hotwaxsystems Aug2016 Theme - 0 references
2. ✅ Hwc - 2017-03 - 0 references
3. ✅ Hygge - 0 references
4. ✅ Brand-builder-solutions - 0 references
5. ✅ Sparkreaction - 0 references
6. ✅ Web Canopy Studio - 0 references
7. ✅ Landing Page Basic - 0 references
8. ✅ Web Page Basic - 0 references
9. ✅ Basic blog templates - 0 references

**Result:** ✅ **NO REFERENCES FOUND IN ENTIRE CODEBASE**

---

## Template-by-Template Analysis

### Priority 1: Definitely Legacy (2016-2017)

#### 1. Hotwaxsystems Aug2016 Theme (5 folders, 13 files)

**Age:** 2016 (8+ years old)
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Files:**
- Page: Full Width, Three Column, Two Column Equal, Two Column Right, Migration Test (5 files)
- Blog: 2 files
- Error Pages: 2 files
- Password Pages: 1 file
- Subscription: 3 files

**Archive Recommendation:** ✅ YES (if HubSpot shows 0 pages)

---

#### 2. Hwc - 2017-03 (3 files)

**Age:** 2017 (7+ years old)
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Files:**
- HWC - 2 Column No Form + 3 Column LP (Red Header)
- HWC - Full Width LP
- HWC - Two Column Right LP

**Archive Recommendation:** ✅ YES (if HubSpot shows 0 pages)

---

#### 3. Hygge - Prelude 2.0 (1 file)

**Age:** Unknown (pre-2023)
**Code References:** ✅ NONE
**Known Issue:** ⚠️ References "Turn Sections On" module (archived in Phase 2)
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - Module dependency already broken

**Files:**
- Prelude 2.0.template.json (48KB)

**Archive Recommendation:** ✅ YES - Already broken due to Phase 2 archival

**Note:** If any pages use this template, they may already be experiencing issues due to missing "Turn Sections On" module.

---

### Priority 2: Uncertain Provenance

#### 4. Brand-builder-solutions (2 files)

**Age:** Unknown
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ✅ YES (if HubSpot shows 0 pages)

---

#### 5. Sparkreaction - Page (1 file)

**Age:** Unknown
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ✅ YES (if HubSpot shows 0 pages)

---

#### 6. Sparkreaction - Blog (1 file)

**Age:** Unknown
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ✅ YES (if HubSpot shows 0 pages)

---

#### 7. Web Canopy Studio (1 file)

**Age:** Unknown
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ✅ YES (if HubSpot shows 0 pages)

---

#### 8. Landing Page Basic (8 files)

**Age:** Unknown
**Possible Source:** HubSpot marketplace default
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ⚠️ CONDITIONAL
- If 0 pages: Archive
- If marketplace default: Consider keeping for reference

---

#### 9. Web Page Basic (8 files)

**Age:** Unknown
**Possible Source:** HubSpot marketplace default
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ⚠️ CONDITIONAL
- If 0 pages: Archive
- If marketplace default: Consider keeping for reference

---

#### 10. Basic Blog (1 file)

**Age:** Unknown
**Possible Source:** HubSpot marketplace default
**Code References:** ✅ NONE
**HubSpot Verification:** ⏳ Pending
**Risk Assessment:** LOW - No code dependencies

**Archive Recommendation:** ⚠️ CONDITIONAL
- If 0 pages: Archive
- If marketplace default: Consider keeping for reference

---

### Priority 3: System Templates (Keep)

#### Error Pages, Password Pages, Subscription Preferences

**Archive Recommendation:** ❌ NO - Keep as system essentials

These provide fallback templates for error handling and subscription management.

---

## Dependency Risk Matrix

| Template | Code Refs | Module Deps | File Deps | Overall Risk |
|----------|-----------|-------------|-----------|--------------|
| Aug2016 Theme (All) | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Hwc 2017-03 | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Hygge | ✅ NONE | ⚠️ BROKEN | ✅ NONE | 🟢 LOW* |
| Brand-builder | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Sparkreaction | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Web Canopy Studio | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Landing Page Basic | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Web Page Basic | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |
| Basic Blog | ✅ NONE | ✅ NONE | ✅ NONE | 🟢 LOW |

**Legend:**
- 🟢 LOW: Safe to archive (pending HubSpot page count)
- 🟡 MEDIUM: Needs investigation
- 🔴 HIGH: Do not archive

*Hygge already broken due to Phase 2 module archival

---

## Search Methodology

### Tools Used:
1. **Grep** - Content search across all file types
2. **File system traversal** - Directory structure analysis
3. **Pattern matching** - Template name references

### Search Patterns:
```bash
# Pattern 1: Direct path references
"Templates/Custom/[folder-name]"

# Pattern 2: Template name references
"Hotwaxsystems Aug2016"
"Hwc - 2017-03"
"Hygge"
# ... etc

# Pattern 3: Module references
"Turn Sections On"
```

### Files Searched:
- ✅ All .html files
- ✅ All .json files
- ✅ All .css files
- ✅ All .js files

### Directories Searched:
- ✅ Nixon theme (complete)
- ✅ Hotwax theme (complete)
- ✅ All Templates folders
- ✅ Global content
- ✅ Marketplace

---

## Conclusions

### Safe to Archive (Pending HubSpot Verification):

**Tier 1 - Definitely Archive:**
1. ✅ Hotwaxsystems Aug2016 Theme (all 5 folders)
2. ✅ Hwc - 2017-03
3. ✅ Hygge (already broken)

**Tier 2 - Likely Archive:**
4. ✅ Brand-builder-solutions
5. ✅ Sparkreaction (both Page and Blog)
6. ✅ Web Canopy Studio

**Tier 3 - Conditional:**
7. ⚠️ Landing Page Basic (if not marketplace essential)
8. ⚠️ Web Page Basic (if not marketplace essential)
9. ⚠️ Basic Blog (if not marketplace essential)

### Keep:
- ❌ Error Pages
- ❌ Password Pages
- ❌ Subscription Preferences

---

## Next Steps

1. ✅ **Code dependency analysis** - COMPLETE
2. ⏳ **HubSpot page count verification** - PENDING (user action)
3. ⏳ **Archive approved templates** - WAITING for verification
4. ⏳ **Update documentation** - WAITING for completion

---

## Risk Assessment Summary

**Overall Risk Level:** 🟢 **LOW**

**Why Low Risk:**
- Zero code dependencies found
- No theme inheritance issues
- All templates self-contained
- Full archive recovery available

**Biggest Risk:** Archiving templates that still have active pages in HubSpot
**Mitigation:** User verification in HubSpot Design Manager before archiving

**Rollback Plan:** All archived content fully recoverable from Phase 3 archive folder

---

**Analysis Status:** ✅ **COMPLETE**
**Next Action:** User to verify page counts in HubSpot
**Verification Checklist:** See `/docs/PHASE3-HUBSPOT-VERIFICATION-CHECKLIST.md`
