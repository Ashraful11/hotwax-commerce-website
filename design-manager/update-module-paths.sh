#!/bin/bash

# Script to update module paths in templates after reorganization
# Updates paths from ../modules/X to ../modules/CATEGORY/X

echo "🔧 Updating module paths in templates..."

# Core modules (1-core)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/page-settings|path="../modules/1-core/page-settings|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/post-page-settings|path="../modules/1-core/post-page-settings|g' {} \;

# Layout modules (2-layout)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/header|path="../modules/2-layout/header|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/footer|path="../modules/2-layout/footer|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/menu|path="../modules/2-layout/menu|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/breadcrumb|path="../modules/2-layout/breadcrumb|g' {} \;

# Hero/Banner modules (3-hero-banners)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/banner"|path="../modules/3-hero-banners/banner"|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/banner-with-form|path="../modules/3-hero-banners/banner-with-form|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-banner|path="../modules/3-hero-banners/blog-banner|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/home-banner|path="../modules/3-hero-banners/home-banner|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/hero-section-with-counter|path="../modules/3-hero-banners/hero-section-with-counter|g' {} \;

# Content modules (4-content)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/accordion|path="../modules/4-content/accordion|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/bookmark-links|path="../modules/4-content/bookmark-links|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/bottom-pane|path="../modules/4-content/bottom-pane|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/clients|path="../modules/4-content/clients|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/contact-details|path="../modules/4-content/contact-details|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/contact-with-icon-cards|path="../modules/4-content/contact-with-icon-cards|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/icon-with-content|path="../modules/4-content/icon-with-content|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/introduction-section|path="../modules/4-content/introduction-section|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/item-highlights|path="../modules/4-content/item-highlights|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/logo-slider|path="../modules/4-content/logo-slider|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/multi-items-slider|path="../modules/4-content/multi-items-slider|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/news-and-updates-section|path="../modules/4-content/news-and-updates-section|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/pagination|path="../modules/4-content/pagination|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/partners-and-clients|path="../modules/4-content/partners-and-clients|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/pricing|path="../modules/4-content/pricing|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/progress-bar|path="../modules/4-content/progress-bar|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/services"|path="../modules/4-content/services"|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/services-v2|path="../modules/4-content/services-v2|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/services-v3|path="../modules/4-content/services-v3|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/share-icons|path="../modules/4-content/share-icons|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/simple-banner|path="../modules/4-content/simple-banner|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/social-icons|path="../modules/4-content/social-icons|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/step-by-step|path="../modules/4-content/step-by-step|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/team-section|path="../modules/4-content/team-section|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/team-slider|path="../modules/4-content/team-slider|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/three-column-content|path="../modules/4-content/three-column-content|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/two-column-content|path="../modules/4-content/two-column-content|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/jobs|path="../modules/4-content/jobs|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/listing-sidebar|path="../modules/4-content/listing-sidebar|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/map-with-content|path="../modules/4-content/map-with-content|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/our-process|path="../modules/4-content/our-process|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/portfolio-filter|path="../modules/4-content/portfolio-filter|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/portfolio-filter-v2|path="../modules/4-content/portfolio-filter-v2|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/tabs|path="../modules/4-content/tabs|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/tabpane|path="../modules/4-content/tabpane|g' {} \;

# Blog modules (5-blog)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-listings"|path="../modules/5-blog/blog-listings"|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-listings-v2|path="../modules/5-blog/blog-listings-v2|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-pagination|path="../modules/5-blog/blog-pagination|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-topics|path="../modules/5-blog/blog-topics|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/post-sidebar|path="../modules/5-blog/post-sidebar|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/latest-blog-feed|path="../modules/5-blog/latest-blog-feed|g' {} \;

# Forms/CTA modules (6-forms-cta)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/advanced-button|path="../modules/6-forms-cta/advanced-button|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/customizable-button|path="../modules/6-forms-cta/customizable-button|g' {} \;

# Media modules (7-media)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/gallery|path="../modules/7-media/gallery|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/advanced-video|path="../modules/7-media/advanced-video|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/image-comparison|path="../modules/7-media/image-comparison|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/image-mapping|path="../modules/7-media/image-mapping|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/image-with-content|path="../modules/7-media/image-with-content|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/portfolio"|path="../modules/7-media/portfolio"|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/testimonial-slider"|path="../modules/7-media/testimonial-slider"|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/testimonial-slider-v2|path="../modules/7-media/testimonial-slider-v2|g' {} \;

# Interactive modules (8-interactive)
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/counter|path="../modules/8-interactive/counter|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/filter|path="../modules/8-interactive/filter|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/google-map|path="../modules/8-interactive/google-map|g' {} \;
find . -name "*.html" -type f -exec sed -i '' 's|path="../modules/search-results|path="../modules/8-interactive/search-results|g' {} \;

# Hotwax custom modules (1-custom) - these reference from Hotwax templates
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-banner|path="../modules/1-custom/blog-banner|g' {} \;
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-listings|path="../modules/1-custom/blog-listings|g' {} \;
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/blog-pagination|path="../modules/1-custom/blog-pagination|g' {} \;
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/portfolio|path="../modules/1-custom/portfolio|g' {} \;
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/related-posts-by-tags|path="../modules/1-custom/related-posts-by-tags|g' {} \;
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/sidebar-with-search|path="../modules/1-custom/sidebar-with-search|g' {} \;
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/advanced-banner|path="../modules/1-custom/advanced-banner|g' {} \;

# But post-page-settings is in Nixon 1-core, so Hotwax inherits it
find Hotwax_Systems_July2023/templates -name "*.html" -type f -exec sed -i '' 's|path="../modules/post-page-settings|path="../../Nixon/modules/1-core/post-page-settings|g' {} \;

echo "✅ Module paths updated successfully!"
