# HubSpot Project Reorganization Plan

## Overview
This document outlines the complete reorganization of the HubSpot CMS project to improve developer experience, maintainability, and code organization.

## Current Problems
- **Confusing naming**: "Nixon", "Hotwax_Systems_July2023" don't indicate purpose
- **Scattered modules**: No logical grouping by functionality
- **Mixed documentation**: Deployment logs, guides scattered at root
- **Duplicate modules**: Test/copy versions cluttering structure
- **Inconsistent naming**: "Custom modules", "Coded files" vs standard conventions

## Target Structure

```
design-manager/
├── themes/
│   ├── base-nixon/                    # Base theme (clear naming)
│   │   └── modules/
│   │       ├── content/               # Content display modules
│   │       ├── blog/                  # Blog functionality
│   │       ├── navigation/            # Headers, menus
│   │       ├── interactive/           # Dynamic components
│   │       └── forms/                 # Contact, forms
│   └── client-hotwax-2024/            # Client theme (year-based)
│       └── modules/
│           ├── content/               # Client content modules
│           ├── interactive/           # Client interactive modules
│           ├── seasonal/              # Special occasion modules
│           └── archive/               # Old/test modules
├── shared/
│   ├── modules/                       # Cross-theme modules
│   ├── templates/                     # Shared templates
│   ├── assets/                        # Shared CSS/JS/images
│   └── global-content/                # Headers/footers
├── archive/
│   └── legacy-themes/                 # Old themes
└── docs/
    ├── deployment/                    # All deployment docs
    ├── modules/                       # Module guides
    └── setup/                         # Development setup
```

## Benefits
1. **Predictable locations**: Developers know exactly where to find things
2. **Logical grouping**: Modules grouped by functionality
3. **Clear naming**: Names indicate purpose and recency
4. **Clean documentation**: All docs organized by category
5. **Archive system**: Old code preserved but out of the way

## Implementation Phases

### Phase 1: Documentation Structure ✅
- Create `docs/` directory with proper organization
- Move all scattered documentation files
- Create reorganization guides

### Phase 2: Module Categorization
- Analyze and categorize all modules by functionality
- Create category directories
- Document module purposes and dependencies

### Phase 3: Theme Restructuring
- Rename themes with clear, descriptive names
- Update all theme.json references
- Test HubSpot CLI compatibility

### Phase 4: Asset Organization
- Reorganize shared assets
- Update asset references
- Clean up duplicate files

### Phase 5: Testing & Validation
- Test all HubSpot CLI commands
- Verify theme inheritance works
- Update deployment procedures

## Safety Measures
- **Git commits** before each phase
- **HubSpot backups** before major changes
- **Rollback procedures** documented for each step
- **Testing checklist** for each phase

## Timeline
- **Phase 1**: 1 hour (documentation)
- **Phase 2**: 2-3 hours (module analysis)
- **Phase 3**: 2-4 hours (theme restructuring)
- **Phase 4**: 1-2 hours (asset cleanup)
- **Phase 5**: 1-2 hours (testing)

**Total estimated time**: 7-12 hours over 2-3 days

## Next Steps
1. Review and approve this plan
2. Create detailed Phase 1 implementation guide
3. Begin documentation reorganization
4. Proceed phase by phase with testing

---
*Created: January 1, 2026*
*Status: Planning Phase*
