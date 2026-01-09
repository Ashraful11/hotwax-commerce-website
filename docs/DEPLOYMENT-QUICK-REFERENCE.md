# 🚀 Quick Deployment Reference Card

**Rollback Point:** `8b6f940`
**Risk Level:** LOW (2-3%)

---

## Pre-Flight (5 min)

```bash
# 1. Verify environment
hs account info

# 2. Save rollback point
git rev-parse HEAD > .last-deployment-commit
echo "Current: $(cat .last-deployment-commit)"
echo "Rollback: 8b6f940"

# 3. Check status
git status
git log --oneline -5
```

---

## Deploy (10 min)

```bash
# Option 1: Full Deploy (Recommended)
hs cms upload design-manager design-manager

# Option 2: Staged Deploy (if cautious)
# Stage 1: New files (safe)
hs cms upload design-manager/Nixon/css/utilities design-manager/Nixon/css/utilities
hs cms upload design-manager/Nixon/macros design-manager/Nixon/macros

# Stage 2: Module updates
hs cms upload design-manager/Hotwax_Systems_July2023/modules design-manager/Hotwax_Systems_July2023/modules

# Stage 3: Renamed modules
hs cms upload design-manager/Hotwax_Systems_July2023/modules/1-custom/team.module design-manager/Hotwax_Systems_July2023/modules/1-custom/team.module
hs cms upload design-manager/Hotwax_Systems_July2023/modules/1-custom/icon-with-content.module design-manager/Hotwax_Systems_July2023/modules/1-custom/icon-with-content.module
hs cms upload design-manager/Hotwax_Systems_July2023/modules/1-custom/header-live-2025.module design-manager/Hotwax_Systems_July2023/modules/1-custom/header-live-2025.module
```

---

## Test Priority (15 min)

### Must Test (Critical)
1. ✅ **Homepage** - Check layout + console errors
2. ✅ **Blog page** - Check listings + related posts
3. ✅ **Team page** - Test renamed "team" module
4. ✅ **Page with icons** - Test renamed "icon-with-content" module

### Should Test
5. ✅ Services page
6. ✅ Contact page
7. ✅ Mobile view (any 3 pages)

### Quick Checks
- Browser console on all pages (no red errors)
- Forms submission (test 1-2 forms)
- Navigation menu (desktop + mobile)

---

## Monitor (24 hrs)

**Hour 1:** Check every 15 min
**Hour 2-8:** Check every 2 hours
**Hour 8-24:** Check 2-3 times
**Day 2:** Final review

### What to Monitor
- HubSpot analytics (traffic drops?)
- Browser console errors
- Support tickets
- User feedback

---

## 🚨 Emergency Rollback

```bash
# If major issues found:
git reset --hard 8b6f940
hs cms upload design-manager design-manager
# Test homepage + blog page
# Monitor for 30 minutes
```

---

## Common Issues & Quick Fixes

### Issue: Module not found
**Fix:** Check template reference, update from old name to new name

### Issue: Missing JS file error
**Fix:** Restore from archive
```bash
cp design-manager/_archive/_phase1-refactoring-jan2026/[path] design-manager/[path]
hs cms upload design-manager/[path] design-manager/[path]
```

### Issue: Module settings won't load
**Fix:** Re-upload specific module folder
```bash
hs cms upload design-manager/path/to/module design-manager/path/to/module
```

---

## Success Checklist

- [ ] All pages loading (no 404s)
- [ ] No console errors
- [ ] Renamed modules working
- [ ] Analytics stable
- [ ] No user complaints
- [ ] 24 hours passed

**When all checked:** Deployment SUCCESS ✅

---

**Full Checklist:** [DEPLOYMENT-CHECKLIST.md](./DEPLOYMENT-CHECKLIST.md)
**Created:** January 9, 2026
