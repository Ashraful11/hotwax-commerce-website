# Nixon Base Theme - Modules

This folder contains all base theme modules organized by category for better developer experience.

## 📁 Folder Structure

### **1-core/** (2 modules)
Core settings modules used across all pages:
- `page-settings.module` - Page-level configuration
- `post-page-settings.module` - Blog post configuration

### **2-layout/** (Layout modules)
Site structure components:
- `header.module` - Site header
- `footer.module` - Site footer
- `menu.module` - Navigation menu
- `breadcrumb.module` - Breadcrumb navigation

### **3-hero-banners/** (5 modules)
Hero sections and banner modules:
- `banner.module` - Standard banner
- `banner-with-form.module` - Banner with form integration
- `blog-banner.module` - Blog-specific banner
- `home-banner.module` - Homepage hero banner
- `hero-section-with-counter.module` - Hero with counters

### **4-content/** (31 modules)
Content section modules:
- Accordions, tabs, panels
- Service showcases
- Team sections
- Client logos
- Pricing tables
- Step-by-step guides
- And more...

### **5-blog/** (6 modules)
Blog-specific modules:
- `blog-listings.module` - Blog post listings
- `blog-listings-v2.module` - Alternative blog layout
- `blog-pagination.module` - Pagination controls
- `blog-topics.module` - Topic filters
- `post-sidebar.module` - Blog sidebar
- `latest-blog-feed.module` - Recent posts

### **6-forms-cta/** (2 modules)
Forms and call-to-action modules:
- `advanced-button.module` - Customizable buttons
- `customizable-button.module` - Button variants

### **7-media/** (9 modules)
Media and gallery modules:
- `gallery.module` - Image galleries
- `advanced-video.module` - Video player
- `image-comparison.module` - Before/after images
- `image-mapping.module` - Interactive images
- `image-with-content.module` - Image + text combos
- `portfolio.module` - Portfolio displays
- `testimonial-slider.module` - Testimonial carousel
- `testimonial-slider-v2.module` - Alternative testimonial layout
- `video-banner.module` - Video backgrounds

### **8-interactive/** (Interactive modules)
Special effects and interactive elements:
- `counter.module` - Animated counters
- `filter.module` - Content filtering
- `google-map.module` - Map integration
- `search-results.module` - Search functionality

## 🎯 Usage in Templates

When referencing modules in templates, use the categorized paths:

```html
{% module "banner" path="../modules/3-hero-banners/banner", label="Banner" %}
{% module "services" path="../modules/4-content/services", label="Services" %}
{% module "blog_listings" path="../modules/5-blog/blog-listings", label="Blog Listings" %}
```

## 🔄 Theme Inheritance

Nixon is the **base theme**. Client themes (like Hotwax_Systems_July2023) automatically inherit all these modules through HubSpot's theme inheritance system.

Client themes can:
- Use Nixon modules as-is
- Override Nixon modules with custom versions
- Add their own exclusive modules

## ⚠️ Important Notes

- This is a **base theme** - changes here affect ALL client themes
- Test thoroughly before modifying core modules
- Module paths must match folder structure exactly
- Each module contains: `fields.json`, `meta.json`, `module.html`, `module.css`, `module.js`

## 📚 Documentation

For HubSpot module documentation, visit:
https://developers.hubspot.com/docs/cms/building-blocks/modules
