# HotWax Website Image Optimization Implementation

## 🎯 **Critical Issues Found**

### **Performance Impact Analysis**
- **Home Slider**: 1920x1560px images loading immediately (highest impact)
- **Portfolio Grid**: Multiple 400x300px images loading at once
- **Team Section**: 200x225px member photos loading simultaneously  
- **Blog Listings**: Featured images loading without optimization
- **Case Studies**: Inconsistent loading optimization

## 🚀 **Implementation Steps**

### **Phase 1: Core Infrastructure (COMPLETED)**
✅ Created `/js/lazy-loading.js` - Universal lazy loading script
✅ Created `/css/lazy-loading.css` - Loading animations and transitions
✅ Updated Portfolio module with lazy loading
✅ Updated Team module with lazy loading  
✅ Updated Blog Listings module with lazy loading

### **Phase 2: Critical Modules (NEXT)**

#### **1. Home Slider Module (URGENT)**
**Issue**: Large background images (1920x1560px) loading immediately

**Current Code**:
```hubl
<img src="{{ item.slider_image.src }}" alt="{{ item.slider_image.alt }}" 
     width="1920" height="1560" data-parallax="5" class="rev-slidebg">
```

**Optimized Code**:
```hubl
<!-- First slide loads immediately (above fold) -->
{% if loop.first %}
<img src="{{ resize_image_url(item.slider_image.src, 1920, 1080, high_quality=true) }}" 
     alt="{{ item.slider_image.alt }}" width="1920" height="1080" 
     data-parallax="5" class="rev-slidebg" loading="eager">
{% else %}
<!-- Other slides lazy load -->
<img data-src="{{ resize_image_url(item.slider_image.src, 1920, 1080) }}" 
     src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3C/svg%3E"
     alt="{{ item.slider_image.alt }}" width="1920" height="1080" 
     data-parallax="5" class="rev-slidebg" loading="lazy">
{% endif %}
```

#### **2. Case Studies Slider**
**Current**: Inconsistent loading optimization
**Fix**: Apply consistent lazy loading pattern

### **Phase 3: Advanced Optimizations**

#### **HubSpot Native Optimizations**
- Use `resize_image_url()` for automatic resizing
- Implement responsive images with different sizes
- Enable WebP format (automatic in HubSpot)

#### **Critical Image Preloading**
Add to theme header for hero images:
```html
<link rel="preload" as="image" href="{{ resize_image_url(hero_image, 1920, 1080) }}">
```

## 📋 **Deployment Commands**

### **1. Upload Optimized Files**
```bash
# Upload lazy loading assets
hs cms upload design-manager/Hotwax_Systems_July2023/js/lazy-loading.js design-manager/Hotwax_Systems_July2023/js/lazy-loading.js
hs cms upload design-manager/Hotwax_Systems_July2023/css/lazy-loading.css design-manager/Hotwax_Systems_July2023/css/lazy-loading.css

# Upload optimized modules
hs cms upload design-manager/Hotwax_Systems_July2023/modules/portfolio.module/ design-manager/Hotwax_Systems_July2023/modules/portfolio.module/
hs cms upload design-manager/Hotwax_Systems_July2023/modules/Team.module/ design-manager/Hotwax_Systems_July2023/modules/Team.module/
hs cms upload design-manager/Hotwax_Systems_July2023/modules/blog-listings.module/ design-manager/Hotwax_Systems_July2023/modules/blog-listings.module/
```

### **2. Watch Mode for Testing**
```bash
hs cms watch design-manager/Hotwax_Systems_July2023/ design-manager/Hotwax_Systems_July2023/
```

## 🧪 **Testing Checklist**

### **Before Deployment**
- [ ] Test portfolio grid loading
- [ ] Test team section loading  
- [ ] Test blog listings loading
- [ ] Verify Isotope still works with lazy loading
- [ ] Check mobile responsiveness

### **After Deployment**
- [ ] Test in HubSpot preview mode
- [ ] Check browser developer tools for loading times
- [ ] Verify images load when scrolling
- [ ] Test on mobile devices
- [ ] Check console for JavaScript errors

## 📊 **Expected Performance Improvements**

### **Before Optimization**
- Portfolio: 12+ images loading immediately
- Team: 8+ member photos loading at once
- Blog: All featured images loading simultaneously
- Home Slider: 3-5 large background images loading

### **After Optimization**
- Portfolio: Images load as user scrolls
- Team: Photos load when visible
- Blog: Featured images load on demand
- Home Slider: Only first slide loads immediately
- **Expected**: 60-80% reduction in initial page load time

## 🔧 **Remaining Modules to Optimize**

### **High Priority**
1. `home-slider.module` - Large background images
2. `case-studies-slider.module` - Slider images
3. `accelerator-hero.module` - Hero images

### **Medium Priority**  
4. `posts-slider-by-topic.module` - Blog post images
5. `post-by-topics.module` - Topic images
6. `advanced-banner.module` - Banner images

### **Low Priority**
7. `accelerator-features-carousel.module` - Feature images
8. `Icon-with-content.module` - Icon images

## 🚨 **Rollback Plan**

If issues occur:
```bash
# Stop watch process
# Restore original files
git restore design-manager/Hotwax_Systems_July2023/modules/portfolio.module/module.html
git restore design-manager/Hotwax_Systems_July2023/modules/Team.module/module.html
git restore design-manager/Hotwax_Systems_July2023/modules/blog-listings.module/module.html

# Re-upload to HubSpot
hs cms upload design-manager/Hotwax_Systems_July2023/modules/ design-manager/Hotwax_Systems_July2023/modules/
```

## 📈 **Monitoring**

### **Key Metrics to Track**
- Page load time (Google PageSpeed Insights)
- Largest Contentful Paint (LCP)
- First Input Delay (FID)  
- Cumulative Layout Shift (CLS)
- Image loading performance in browser dev tools

### **Tools for Testing**
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Browser Developer Tools (Network tab)
