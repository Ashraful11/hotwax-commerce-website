# Hotwax Systems Client Theme - Modules

This folder contains Hotwax-specific modules organized for the client theme.

## 📁 Folder Structure

### **1-custom/** (33+ modules)
All client-specific and customized modules:

#### Override Modules (Customized from Nixon)
These modules override the Nixon base versions with Hotwax-specific styling:
- `blog-banner.module` - Custom blog banner
- `blog-listings.module` - Custom blog listings
- `blog-pagination.module` - Custom pagination
- `portfolio.module` - Custom portfolio
- `related-posts-by-tags.module` - Custom related posts

#### Performance-Optimized Modules
Lightweight alternatives to heavy third-party libraries:
- `simple-hero-slider.module` - 2KB lightweight hero slider (vs 428KB RevSlider)
- `simple-logo-slider.module` - 1KB lightweight logo carousel

#### Hotwax-Exclusive Modules
Modules built specifically for Hotwax:
- `accelerator-*.module` - Product accelerator sections
- `advanced-banner.module` - Custom banner styles
- `case-studies-slider.module` - Case study carousel
- `erp-process.module` - ERP process visualizations
- `header_live_2025.module` - 2025 header design
- `meet-the-team.module` - Team showcases
- `member-details.module` - Team member profiles
- `odometer.module` - Animated statistics
- `sidebar-with-search.module` - Enhanced sidebar
- `tag-filter.module` - Content filtering
- `three-column-content.module` - Custom layouts

#### Special Effects
- `christmas-confetti.module` - Seasonal animations
- `confetti-celebration.module` - Celebration effects
- `santa-flying.module` - Holiday animations

## 🎯 Usage in Templates

When referencing Hotwax modules in Hotwax templates:

```html
{% module "blog_banner" path="../modules/1-custom/blog-banner", label="Blog Banner" %}
{% module "related_posts" path="../modules/1-custom/related-posts-by-tags", label="Related Posts" %}
```

When referencing Nixon base modules in Hotwax templates:

```html
{% module "post_settings" path="../modules/1-core/post-page-settings", label="Post Settings" %}
```

HubSpot's theme inheritance will automatically resolve Nixon paths.

## 🔄 Theme Inheritance

This theme **extends Nixon**:
- Inherits 60+ modules from Nixon base theme
- Overrides 5 modules with custom versions
- Adds 40+ exclusive Hotwax-only modules

## 📊 Performance Optimizations

Several modules were created to replace heavy third-party libraries:

| Old Library | Size | New Module | Size | Savings |
|-------------|------|------------|------|---------|
| RevSlider | 428KB | simple-hero-slider | 2KB | 426KB (99.5%) |
| Logo Carousel Plugin | ~50KB | simple-logo-slider | 1KB | 49KB (98%) |

## ⚠️ Important Notes

- These modules are **Hotwax-specific** - not shared with other clients
- Override modules take precedence over Nixon base versions
- Custom modules won't be available to other client themes
- Test in HubSpot preview before publishing

## 📚 Recent Updates

- **Jan 2026**: Module reorganization into categorized folders
- **Jan 2026**: Engineering blogs template with filtered related posts
- **Dec 2025**: Performance optimization (simple sliders)
- **Nov 2025**: Blog page optimizations

## 🔗 Related Documentation

- Nixon Base Theme: `../../Nixon/modules/README.md`
- HubSpot Modules: https://developers.hubspot.com/docs/cms/building-blocks/modules
