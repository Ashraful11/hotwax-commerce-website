# Testing Guide: Related Posts with Date Filtering

## 📋 Overview

This guide will help you safely test the new **Related Posts Filtered** module that filters out old blog posts (pre-2020) from appearing in the related blogs section.

---

## 🎯 What We're Testing

**Problem:** Related blogs section shows very old posts (from 2015 and earlier)

**Solution:** Custom module that filters posts by publication date

**Default Setting:** Only show posts published in 2020 or later

---

## ⚠️ SAFETY FIRST: Testing Workflow

### ❌ DO NOT:
- Upload directly to production
- Test on live blog posts
- Skip sandbox testing

### ✅ DO:
- Test on sandbox/dev account first
- Use the TEST template
- Enable debug mode
- Verify thoroughly before production

---

## 📦 Files Created

```
design-manager/Hotwax_Systems_July2023/
├── modules/
│   └── related-posts-filtered-test.module/
│       ├── fields.json          ← Module configuration fields
│       ├── module.html          ← Template with filtering logic
│       ├── module.css           ← Styling
│       ├── module.js            ← JavaScript (empty for now)
│       ├── meta.json            ← Module metadata
│       └── README.md            ← Module documentation
├── templates/
│   └── blog-post-TEST-filtered-related.html  ← TEST template
└── TESTING-GUIDE-RELATED-POSTS.md  ← This file
```

---

## 🚀 Step-by-Step Testing Process

### Step 1: Upload to Sandbox (5 minutes)

```bash
# Navigate to your project directory
cd /Users/ashraful/Developer/hubspot

# Upload module to SANDBOX only
hs cms upload design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered-test.module \
  /modules/related-posts-filtered-test.module \
  --account=sandbox

# Upload test template to SANDBOX
hs cms upload design-manager/Hotwax_Systems_July2023/templates/blog-post-TEST-filtered-related.html \
  /templates/blog-post-TEST-filtered-related.html \
  --account=sandbox
```

**Expected Output:**
```
✓ Uploaded: /modules/related-posts-filtered-test.module/fields.json
✓ Uploaded: /modules/related-posts-filtered-test.module/module.html
✓ Uploaded: /modules/related-posts-filtered-test.module/module.css
✓ Uploaded: /modules/related-posts-filtered-test.module/module.js
✓ Uploaded: /modules/related-posts-filtered-test.module/meta.json
✓ Uploaded: /templates/blog-post-TEST-filtered-related.html
```

---

### Step 2: Apply Test Template to a Blog Post (3 minutes)

1. **Log into HubSpot Sandbox**
   - Go to: Marketing > Website > Blog

2. **Choose a Test Blog Post**
   - Pick a recent blog post (2023-2024)
   - Click "Edit"

3. **Change Template**
   - Settings tab > Advanced options
   - Template: Change to "Blog Post TEST - Filtered Related Posts"
   - Save

4. **Preview the Post**
   - Click "Preview"
   - Opens in new tab

---

### Step 3: Enable Debug Mode (1 minute)

Add `?debug=true` to the preview URL:

```
Before: https://sandbox.hubspot.com/blog/post-title?hs_preview=true
After:  https://sandbox.hubspot.com/blog/post-title?hs_preview=true&debug=true
```

**What You'll See:**

```
┌─────────────────────────────────────────┐
│ 🔍 DEBUG INFO                           │
├─────────────────────────────────────────┤
│ Current Post: Why Manufacturers Move... │
│ Current Post Year: 2024                 │
│ Current Topics: MES, Cloud, Manufacturing│
├─────────────────────────────────────────┤
│ Filter Settings:                        │
│ • Date Filter Enabled: True             │
│ • Minimum Year: 2020                    │
│ • Matching Strategy: topics             │
│ • Target Count: 3                       │
├─────────────────────────────────────────┤
│ Results:                                │
│ • Posts Fetched: 15                     │
│ • Posts After Filtering: 3              │
├─────────────────────────────────────────┤
│ Filtered Posts:                         │
│ 1. Cloud ERP Benefits (Year: 2023)     │
│ 2. MES Best Practices (Year: 2021)     │
│ 3. Manufacturing Trends (Year: 2022)   │
└─────────────────────────────────────────┘
```

---

### Step 4: Test Scenarios (15-20 minutes)

#### Test Case 1: Recent Post with Topic Matches

**Setup:**
- Blog post from 2023-2024
- Has common topics (e.g., "ERP", "Cloud")

**Expected Result:**
- ✅ Shows 3 related posts
- ✅ All posts are from 2020 or later
- ✅ Posts share similar topics

**How to Verify:**
```
1. Check debug info
2. Verify "Posts After Filtering" = 3
3. Check each post year >= 2020
4. Confirm topics overlap
```

---

#### Test Case 2: Old Post (Pre-2020)

**Setup:**
- Find or create a test post from 2015-2019
- Apply TEST template

**Expected Result:**
- ✅ Related posts section still shows 3 posts
- ✅ All related posts are from 2020+
- ✅ Does NOT show other old posts

**How to Verify:**
```
1. Enable debug mode
2. Check "Current Post Year: 2015"
3. Verify all Filtered Posts have Year >= 2020
```

---

#### Test Case 3: Unique Topics (Fallback Test)

**Setup:**
- Blog post with unique/rare topics
- No other posts share topics

**Expected Result:**
- ✅ Falls back to recent posts
- ✅ Shows 3 recent posts (all 2020+)

**How to Verify:**
```
1. Debug shows few "Posts Fetched" with matching topics
2. Fallback activates
3. Shows recent posts instead
```

---

#### Test Case 4: Adjust Minimum Year

**Setup:**
- Edit module settings
- Change min_year to 2015, then 2022

**Expected Result:**
- ✅ With 2015: More posts available (includes 2015-2019)
- ✅ With 2022: Fewer posts (only 2022+)

**How to Verify:**
```
1. Edit page > Edit module settings
2. Change "Minimum Year" field
3. Preview and check debug info
4. Verify filtering changes accordingly
```

---

#### Test Case 5: Disable Date Filter

**Setup:**
- Edit module settings
- Uncheck "Enable Date Filter"

**Expected Result:**
- ✅ Shows posts from all years
- ✅ May include pre-2020 posts

**How to Verify:**
```
1. Uncheck "Enable Date Filter"
2. Preview
3. Debug shows "Date Filter Enabled: False"
4. Older posts may appear
```

---

### Step 5: Visual & Functional Testing (10 minutes)

#### Desktop Testing (1920x1080)
```
✅ Posts display in 3-column grid
✅ Images load correctly
✅ Hover effects work
✅ Links are clickable
✅ Read More buttons work
✅ No layout breaks
```

#### Tablet Testing (768px)
```
✅ Posts display in 2-column grid
✅ Responsive layout works
✅ Images scale properly
✅ Text remains readable
```

#### Mobile Testing (375px)
```
✅ Posts stack in single column
✅ Touch targets are adequate
✅ No horizontal scroll
✅ All content visible
```

---

### Step 6: Performance Check (5 minutes)

1. **Open Browser DevTools**
   - Press F12
   - Go to Network tab
   - Reload page

2. **Check Metrics:**
   ```
   ✅ Page loads in < 3 seconds
   ✅ No JavaScript errors in Console
   ✅ No 404 errors for images/assets
   ✅ Module renders without delay
   ```

3. **Check Multiple Posts:**
   - Test on 3-5 different blog posts
   - Verify consistency

---

## 📊 Test Results Checklist

Before proceeding to production, verify:

### Functionality
- [ ] Date filter works correctly
- [ ] Shows 3 related posts
- [ ] All posts are from 2020+ (with default settings)
- [ ] Fallback to recent posts works
- [ ] No duplicate posts
- [ ] Current post excluded from results
- [ ] Debug mode shows correct information

### Display
- [ ] Featured images display correctly
- [ ] Titles are clickable
- [ ] Descriptions are truncated properly
- [ ] Author names display
- [ ] Dates display correctly
- [ ] Read More buttons work
- [ ] Hover effects work

### Responsive
- [ ] Desktop (3 columns) ✓
- [ ] Tablet (2 columns) ✓
- [ ] Mobile (1 column) ✓
- [ ] No layout breaks at any size

### Performance
- [ ] No console errors
- [ ] Page load < 3 seconds
- [ ] No broken images
- [ ] Smooth scrolling

### Edge Cases
- [ ] Works with posts that have no topics
- [ ] Works when no related posts found
- [ ] Works with very old posts (2010-2015)
- [ ] Works with brand new posts
- [ ] Works when date filter disabled

---

## 🐛 Troubleshooting

### Issue: Module not appearing in HubSpot

**Solution:**
```bash
# Verify upload was successful
hs cms list /modules/

# Re-upload if needed
hs cms upload design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered-test.module \
  /modules/related-posts-filtered-test.module \
  --account=sandbox
```

### Issue: No posts showing

**Debug Steps:**
```
1. Enable ?debug=true
2. Check "Posts Fetched" count
3. Check "Posts After Filtering" count
4. If Fetched = 0: No posts in blog at all
5. If After Filtering = 0: All posts older than min_year
```

**Solutions:**
- Lower min_year (e.g., 2015)
- Enable fallback_to_recent
- Check if blog has enough posts

### Issue: Old posts still showing

**Debug Steps:**
```
1. Check debug info
2. Verify "Date Filter Enabled: true"
3. Check "Minimum Year" value
4. Check each post's year in debug
```

**Solutions:**
- Verify module settings saved
- Clear browser cache
- Check if min_year is set correctly

### Issue: Styling looks wrong

**Solutions:**
```
1. Clear browser cache (Ctrl+Shift+R)
2. Check if module.css uploaded
3. Verify no CSS conflicts with parent theme
4. Check browser console for CSS errors
```

---

## ✅ Approval Before Production

Get approval from:

1. **Technical Review:**
   - [ ] Code reviewed
   - [ ] All tests passed
   - [ ] No console errors
   - [ ] Performance acceptable

2. **Content Review:**
   - [ ] Correct posts showing
   - [ ] Appropriate date filtering
   - [ ] Fallback working correctly

3. **Design Review:**
   - [ ] Matches brand guidelines
   - [ ] Responsive on all devices
   - [ ] Hover states work

4. **Stakeholder Approval:**
   - [ ] Marketing team approval
   - [ ] Client approval (if applicable)

---

## 🚀 Deploy to Production

**ONLY after all tests pass and approvals received:**

### Option A: Deploy Module & Update Existing Template

```bash
# 1. Rename module (remove -test suffix)
mv design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered-test.module \
   design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered.module

# 2. Update references in module files
# Edit meta.json: Change label to "Related Posts Filtered"

# 3. Upload to production
hs cms upload design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered.module \
  /modules/related-posts-filtered.module \
  --account=production

# 4. Update HotWax-blog-post.html template
# Add the module at the end (before closing tags)

# 5. Upload updated template
hs cms upload design-manager/Hotwax_Systems_July2023/templates/HotWax-blog-post.html \
  /templates/HotWax-blog-post.html \
  --account=production
```

### Option B: Replace Existing Related Posts Module

```bash
# Backup existing module first
hs cms fetch /modules/related-blog-feed.module \
  design-manager/BACKUP/modules/related-blog-feed.module \
  --account=production

# Deploy new module as replacement
# Update all templates that use the old module
```

---

## 📝 Post-Deployment Verification

After deploying to production:

1. **Immediate Checks (5 minutes):**
   ```
   [ ] Visit 3-5 live blog posts
   [ ] Verify related posts showing
   [ ] Verify all posts are recent (2020+)
   [ ] Check responsive on mobile
   [ ] No console errors
   ```

2. **Monitor (24 hours):**
   ```
   [ ] Check Google Analytics for bounce rate
   [ ] Monitor page load times
   [ ] Check for user feedback
   [ ] Review HubSpot error logs
   ```

3. **Rollback Plan:**
   ```bash
   # If issues occur, restore backup
   hs cms upload design-manager/BACKUP/modules/related-blog-feed.module \
     /modules/related-blog-feed.module \
     --account=production
   ```

---

## 📚 Additional Resources

- **Module Documentation:** `modules/related-posts-filtered-test.module/README.md`
- **HubSpot Docs:** https://developers.hubspot.com/docs/cms/building-blocks/modules
- **Git Commit:** After successful deployment, commit changes:
  ```bash
  git add .
  git commit -m "Add date-filtered related posts module"
  git tag -a v1.1.0 -m "Related posts with date filtering"
  git push origin main --tags
  ```

---

## ✨ Success Criteria

The test is successful when:

1. ✅ All related posts are from 2020 or later (default setting)
2. ✅ No old posts (pre-2020) appear
3. ✅ Module shows 3 relevant posts
4. ✅ Fallback works when no matches found
5. ✅ No errors in console
6. ✅ Page loads quickly
7. ✅ Works on all devices
8. ✅ Stakeholders approve

---

**Good luck with testing! 🚀**

If you encounter any issues, refer to the troubleshooting section or check the module's README.md for detailed documentation.
