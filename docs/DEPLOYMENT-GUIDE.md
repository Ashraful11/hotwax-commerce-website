# Deployment Guide - Refactored HubSpot Design Manager

**Date:** January 6, 2026
**Status:** Ready for deployment
**Risk Level:** LOW (all changes are renames/moves, no logic changed)

---

## 📋 PRE-DEPLOYMENT CHECKLIST

### ✅ Verification (Complete)
- [x] All modules reorganized into categories
- [x] All template paths updated to match new structure
- [x] README documentation created
- [x] Changes committed to git
- [x] Changes pushed to GitHub
- [x] Backup created (branch + tag)
- [x] No files deleted (all moved to _archive/)

### ⚠️ Before Uploading to HubSpot

- [ ] Review the changes in GitHub
- [ ] Verify you have HubSpot CLI authenticated (`hs auth`)
- [ ] Verify correct HubSpot account is active (`hs account`)
- [ ] Read this entire guide
- [ ] Have backup recovery plan ready

---

## 🚀 DEPLOYMENT STEPS

### **Step 1: Verify HubSpot CLI Setup**

```bash
# Check authentication
hs auth

# Verify correct account
hs account list

# Should show: hot-wax-systems [standard] (2265943)
```

### **Step 2: Upload Nixon Base Theme**

```bash
# Navigate to design-manager folder
cd /Users/ashraful/Developer/hubspot/design-manager

# Upload Nixon theme (this will take a few minutes)
hs cms upload Nixon/ Nixon/

# Watch for any errors in output
```

**Expected Output:**
```
[SUCCESS] Uploaded file from "Nixon/modules/1-core/page-settings.module/fields.json"...
[SUCCESS] Uploaded file from "Nixon/modules/3-hero-banners/banner.module/module.html"...
... (hundreds of files)
```

**⚠️ If you see errors:**
- Check error message carefully
- Verify module paths are correct
- Check file permissions
- Ensure no special characters in filenames

### **Step 3: Upload Hotwax Client Theme**

```bash
# Upload Hotwax theme
hs cms upload Hotwax_Systems_July2023/ Hotwax_Systems_July2023/

# Watch for any errors in output
```

### **Step 4: Verify Upload Success**

```bash
# List uploaded modules in Nixon
hs cms list Nixon/modules/

# Should show categorized folders: 1-core/, 2-layout/, etc.

# List uploaded modules in Hotwax
hs cms list Hotwax_Systems_July2023/modules/

# Should show: 1-custom/, README.md, etc.
```

---

## 🧪 TESTING IN HUBSPOT

### **Test 1: Nixon Theme Preview**

1. Go to: https://app.hubspot.com/theme-previewer/2265943/edit/Nixon
2. Click **Preview** on any template
3. Verify:
   - Page loads without errors
   - Modules appear correctly
   - No "module not found" errors

**What to look for:**
- ✅ All modules render
- ✅ No console errors
- ✅ Styling intact
- ✅ Module paths resolve correctly

### **Test 2: Hotwax Theme Preview**

1. Go to: https://app.hubspot.com/theme-previewer/2265943/edit/Hotwax_Systems_July2023
2. Click **Preview** on any template (especially blog templates)
3. Verify:
   - Blog pages load correctly
   - Custom modules appear
   - Engineering blogs template works

**What to look for:**
- ✅ Custom Hotwax modules render
- ✅ Inherited Nixon modules work
- ✅ Blog banner displays
- ✅ Related posts module works

### **Test 3: Live Page Verification**

1. Open a live page using Nixon theme
2. Open a live blog using Hotwax theme
3. Verify everything displays correctly
4. Check browser console for errors (F12)

---

## 🔍 TROUBLESHOOTING

### **Issue: "Module not found" Error**

**Symptoms:**
- Template shows error: "Module at path '../modules/X' not found"
- Blank spots where modules should appear

**Solution:**
1. Check the template's module path:
   ```bash
   grep "path=" path/to/template.html
   ```
2. Verify the module exists at that path:
   ```bash
   ls Nixon/modules/CATEGORY/MODULE.module
   ```
3. If path is wrong, fix the template and re-upload

**Common Path Mistakes:**
- ❌ `path="../modules/banner"` (old structure)
- ✅ `path="../modules/3-hero-banners/banner"` (new structure)

### **Issue: Template References Wrong Category**

**Solution:**
Use the update script to fix:
```bash
cd /Users/ashraful/Developer/hubspot/design-manager
./update-module-paths.sh
git add .
git commit -m "Fix: Update missed module paths"
hs cms upload Nixon/templates/ Nixon/templates/
```

### **Issue: Hotwax Can't Find Nixon Modules**

**Symptoms:**
- Hotwax template can't find inherited modules like `post-page-settings`

**Solution:**
Hotwax should reference Nixon modules as:
```html
path="../modules/1-core/post-page-settings"
```

HubSpot theme inheritance will resolve this to Nixon's location automatically.

---

## 🔄 ROLLBACK PROCEDURE

If something goes seriously wrong, you can rollback:

### **Option 1: Rollback Git Locally**

```bash
# Restore to pre-refactor state
git checkout backup/pre-refactor-20260106

# Re-upload old structure
hs cms upload Nixon/ Nixon/
hs cms upload Hotwax_Systems_July2023/ Hotwax_Systems_July2023/
```

### **Option 2: Rollback Specific Commit**

```bash
# Go back to after module organization (before path updates)
git checkout d6e6e0b

# Or go back to after archive creation
git checkout 4ddd149
```

### **Option 3: Rollback in HubSpot**

1. Go to Design Manager
2. Find the file/module
3. Use HubSpot's version history
4. Restore previous version

---

## ✅ POST-DEPLOYMENT CHECKLIST

After successful deployment:

- [ ] Nixon theme previews work
- [ ] Hotwax theme previews work
- [ ] Live pages display correctly
- [ ] Blog pages display correctly
- [ ] No console errors in browser
- [ ] Module paths resolve correctly
- [ ] Custom modules work
- [ ] Inherited modules work
- [ ] Forms submit correctly
- [ ] Images/assets load correctly

---

## 📊 DEPLOYMENT METRICS

**Files to Upload:**
- Nixon: ~800 files (modules, templates, assets)
- Hotwax: ~280 files (modules, templates, assets)
- Total: ~1,080 files

**Estimated Upload Time:**
- Nixon: 5-10 minutes (depending on connection)
- Hotwax: 2-3 minutes
- Total: 7-13 minutes

**Bandwidth:**
- Nixon: ~171MB
- Hotwax: ~3.4MB
- Total: ~174MB

---

## 🎯 SUCCESS CRITERIA

Deployment is successful when:

1. ✅ All files uploaded without errors
2. ✅ Theme previews work in HubSpot
3. ✅ Live pages display correctly
4. ✅ No module path errors
5. ✅ Console shows no errors
6. ✅ All modules render properly
7. ✅ Hotwax inherits Nixon modules correctly
8. ✅ Blog pages work correctly

---

## 📝 NOTES

### **What Changed:**
- ✅ Module folder structure (reorganized into categories)
- ✅ Template module paths (updated to match new structure)
- ✅ Documentation (added READMEs)

### **What DID NOT Change:**
- ❌ Module logic/code (no functionality changes)
- ❌ Module fields (no field changes)
- ❌ Module styling (no CSS changes)
- ❌ Template structure (only paths updated)
- ❌ Asset files (unchanged)

### **Safety:**
- All changes are reversible
- Git history preserved
- Multiple backups exist
- No functionality modified
- Only organizational changes

---

## 🆘 EMERGENCY CONTACTS

If deployment fails catastrophically:

1. **Stop immediately** - Don't make more changes
2. **Take screenshots** of errors
3. **Check git status**: `git status`
4. **Rollback if needed**: `git checkout backup/pre-refactor-20260106`
5. **Document the issue** for debugging

---

## 📞 SUPPORT RESOURCES

- **HubSpot CMS Docs:** https://developers.hubspot.com/docs/cms
- **HubSpot CLI Docs:** https://developers.hubspot.com/docs/cms/developer-reference/local-development-cli
- **GitHub Repo:** https://github.com/Ashraful11/HotWax_System_website
- **Backup Branch:** `backup/pre-refactor-20260106`
- **Backup Tag:** `pre-refactor-backup-20260106`

---

**Good luck with deployment! The refactoring was done carefully and should work smoothly.** 🚀
