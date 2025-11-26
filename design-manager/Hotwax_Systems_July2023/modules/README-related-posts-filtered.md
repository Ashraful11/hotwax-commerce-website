# Related Posts Filtered - Test Module

## Overview
This is a **TEST MODULE** for displaying related blog posts with advanced date filtering capabilities.

**Key Feature:** Filters out old blog posts (e.g., posts from 2015 and earlier), showing only posts published after a specified year (default: 2020).

## Features

### ✅ Date Filtering
- Filter posts by minimum publication year
- Default: Only show posts from 2020 onwards
- Configurable via module settings
- Can be enabled/disabled

### ✅ Multiple Matching Strategies
1. **By Topics/Tags** (Recommended) - Shows posts with similar topics
2. **Recent Posts** - Shows latest posts
3. **Same Author** - Shows posts by the same author

### ✅ Fallback Strategy
- If no topic matches found, automatically falls back to recent posts
- Ensures related content is always displayed

### ✅ Highly Configurable
- Number of posts to display
- Show/hide: featured image, title, description, author, date, topics, read more button
- Adjustable description length
- Column layout (1-4 columns)
- Container width options

## How It Works

### Date Filtering Logic

```
1. Fetch 5x posts (to account for filtering)
   Example: If you want 3 posts, fetch 15

2. Filter by publication date
   IF enable_date_filter = true
   THEN only keep posts where year >= min_year

3. Exclude current post

4. Limit to desired count

5. If not enough posts found & fallback enabled
   THEN fetch recent posts and apply same filters
```

### Example

**Configuration:**
- Minimum Year: 2020
- Post Count: 3
- Matching: By Topics

**Current Post:**
- Title: "Why Manufacturers Move to Cloud MES"
- Topics: ["MES", "Cloud", "Manufacturing"]
- Published: 2024

**Available Posts:**
1. "Cloud ERP Benefits" - Topics: ["ERP", "Cloud"] - Published: 2023 ✅
2. "MES Implementation Guide" - Topics: ["MES"] - Published: 2021 ✅
3. "Legacy MES Systems" - Topics: ["MES"] - Published: 2015 ❌ (Filtered out)
4. "Manufacturing Trends" - Topics: ["Manufacturing"] - Published: 2022 ✅
5. "Warehouse Management" - Topics: ["Warehouse"] - Published: 2024 (fallback)

**Result:** Shows posts 1, 2, 4 (all after 2020, with matching topics)

## Installation

### Step 1: Upload to HubSpot Sandbox

```bash
# Upload ONLY to sandbox first (IMPORTANT!)
hs cms upload design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered-test.module \
  /modules/related-posts-filtered-test.module \
  --account=sandbox
```

### Step 2: Test in Blog Post Template

Add to your blog post template (test version):

```jinja2
<div class="related-blog-section">
  {% module "related_posts_test"
    path="../modules/related-posts-filtered-test",
    label="Related Posts (TEST)",
    date_filter_section={
      "enable_date_filter": true,
      "min_year": 2020
    },
    post_count=3,
    matching_strategy="topics",
    fallback_to_recent=true,
    posts_display_settings={
      "show_featured_image": true,
      "show_title": true,
      "show_description": true,
      "description_length": 150,
      "show_author": true,
      "show_date": true,
      "show_topics": false,
      "show_read_more": true,
      "read_more_text": "Read More"
    },
    layout_settings={
      "column_layout": "col-md-4",
      "container_width": "tw"
    }
  %}
</div>
```

### Step 3: Enable Debug Mode

To see what's happening behind the scenes, add `?debug=true` to the URL:

```
https://your-sandbox.hubspot.com/blog-post-url?debug=true
```

This will show:
- Current post details
- Filter settings applied
- Number of posts fetched vs filtered
- List of posts that passed the filter

### Step 4: Test Scenarios

Test these scenarios on sandbox:

1. **Old Blog Post (pre-2020):**
   - Open a blog post from 2015
   - Verify related posts are all from 2020+

2. **Recent Blog Post:**
   - Open a blog post from 2023
   - Verify related posts work normally

3. **Different Minimum Years:**
   - Change min_year to 2015, 2018, 2022
   - Verify filtering adjusts accordingly

4. **Disable Filter:**
   - Set enable_date_filter to false
   - Verify all posts show (including old ones)

5. **No Matches:**
   - Test with a post that has unique topics
   - Verify fallback to recent posts works

### Step 5: Deploy to Production

**ONLY after thorough testing on sandbox:**

```bash
# Upload to production
hs cms upload design-manager/Hotwax_Systems_July2023/modules/related-posts-filtered-test.module \
  /modules/related-posts-filtered-test.module \
  --account=production
```

## Configuration Reference

### Date Filter Settings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `enable_date_filter` | Boolean | true | Turn date filtering on/off |
| `min_year` | Number | 2020 | Minimum publication year |

### Display Settings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `show_featured_image` | Boolean | true | Display featured image |
| `show_title` | Boolean | true | Display post title |
| `show_description` | Boolean | true | Display post excerpt |
| `description_length` | Number | 150 | Characters in excerpt |
| `show_author` | Boolean | true | Display author name |
| `show_date` | Boolean | true | Display publish date |
| `show_topics` | Boolean | false | Display topic tags |
| `show_read_more` | Boolean | true | Display read more button |
| `read_more_text` | Text | "Read More" | Button text |

### Layout Settings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `column_layout` | Choice | col-md-4 | Grid columns (1-4) |
| `container_width` | Choice | tw | Container width |

### Matching Strategy

| Option | Description |
|--------|-------------|
| `topics` | Match by shared topics/tags (recommended) |
| `recent` | Show recent posts only |
| `same_author` | Show posts by same author |

## Troubleshooting

### Problem: No posts showing

**Possible causes:**
1. All related posts are older than min_year
2. Fallback disabled and no topic matches
3. Not enough published posts in blog

**Solutions:**
- Lower min_year (e.g., 2015)
- Enable fallback_to_recent
- Check if posts have topics assigned

### Problem: Old posts still showing

**Possible causes:**
1. Date filter disabled
2. min_year set too low

**Solutions:**
- Verify enable_date_filter = true
- Check min_year value
- Use debug mode to see filtering

### Problem: Same posts on every page

**Possible causes:**
1. Using "recent" matching strategy
2. Not enough posts with varied topics

**Solutions:**
- Switch to "topics" matching strategy
- Ensure posts have proper topic tagging

## Next Steps

1. **Test thoroughly on sandbox**
2. **Get stakeholder approval**
3. **Rename module** (remove "-test" suffix)
4. **Update blog post template**
5. **Deploy to production**
6. **Monitor performance**

## Support

If you encounter issues:
1. Enable debug mode (?debug=true)
2. Check browser console for errors
3. Verify module configuration
4. Test on different blog posts

---

**Created:** 2024
**Status:** TEST - Do not use in production yet
**Author:** HotWax Systems Development Team
