# Phase 2: Module Categorization Plan

## Objective
Analyze all modules and create a logical categorization system for better organization and discoverability.

## Module Analysis Strategy

### 1. Nixon Base Theme Modules (67 modules)
**Categories to create:**
- `content/` - Static content display modules
- `blog/` - Blog-related functionality
- `navigation/` - Headers, menus, breadcrumbs
- `interactive/` - Dynamic components with JavaScript
- `forms/` - Contact forms, lead generation
- `layout/` - Page structure, grids, containers

### 2. Hotwax Client Theme Modules (43 modules)
**Categories to create:**
- `content/` - Client-specific content modules
- `interactive/` - Client interactive components
- `seasonal/` - Holiday/special occasion modules
- `archive/` - Test, duplicate, or deprecated modules

## Module Categorization Rules

### Content Modules
**Purpose**: Display static or semi-static content
**Examples**: banner, image-with-content, services, team
**Characteristics**: Minimal JavaScript, primarily HTML/CSS

### Blog Modules
**Purpose**: Blog functionality and content display
**Examples**: blog-listings, blog-banner, related-posts
**Characteristics**: Content queries, pagination, filtering

### Navigation Modules
**Purpose**: Site navigation and wayfinding
**Examples**: header, breadcrumb, menu
**Characteristics**: Navigation logic, active states

### Interactive Modules
**Purpose**: Dynamic behavior, animations, user interaction
**Examples**: accordion, counter, slider, carousel
**Characteristics**: Significant JavaScript, event handlers

### Forms Modules
**Purpose**: User input, lead generation, contact
**Examples**: contact-form, newsletter-signup
**Characteristics**: Form validation, submission handling

### Seasonal Modules
**Purpose**: Holiday or time-specific content
**Examples**: christmas-confetti, santa-flying
**Characteristics**: Temporary use, special occasions

### Archive Modules
**Purpose**: Old, duplicate, or test modules
**Examples**: home-slider-copy, home-slider-testing
**Characteristics**: Not in active use, kept for reference

## Implementation Strategy

### Step 1: Module Inventory
Create comprehensive list of all modules with:
- Current location
- Purpose/functionality
- Dependencies
- Usage status (active/deprecated/test)

### Step 2: Category Assignment
Assign each module to appropriate category based on:
- Primary function
- JavaScript complexity
- Content type
- Usage pattern

### Step 3: Directory Creation
Create category directories within theme module folders:
```
themes/base-nixon/modules/
├── content/
├── blog/
├── navigation/
├── interactive/
└── forms/

themes/client-hotwax-2024/modules/
├── content/
├── interactive/
├── seasonal/
└── archive/
```

### Step 4: Module Migration
Move modules to appropriate categories while maintaining:
- HubSpot CLI compatibility
- Theme inheritance
- Module references

## Safety Measures
- **Backup before moving**: `hs cms fetch` entire project
- **Git commits**: After each category migration
- **Testing**: Verify modules work after moving
- **Documentation**: Update module locations

## Expected Benefits
1. **Faster development**: Know exactly where to find module types
2. **Better maintenance**: Related modules grouped together
3. **Easier onboarding**: New developers understand structure
4. **Cleaner codebase**: Archive old/test modules

## Time Estimate
- **Module inventory**: 2 hours
- **Category creation**: 30 minutes
- **Module migration**: 2-3 hours
- **Testing**: 1 hour

**Total: 5.5-6.5 hours**

---
*Phase 2 of 5 in HubSpot Project Reorganization*
