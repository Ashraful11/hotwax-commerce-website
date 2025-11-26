# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **HubSpot CMS Design Manager** repository containing themes, templates, modules, and assets for managing HubSpot-powered websites. The project follows a modular, theme-based architecture with multiple client themes.

## Critical Guidelines

**⚠️ IMPORTANT: Never delete anything from the HubSpot Design Manager files and never push anything without confirming 2 times**

This is a production repository with live client assets. Exercise extreme caution with all modifications.

## Architecture

### Theme Hierarchy

The codebase uses a **theme inheritance model**:

- **Nixon** (Base Theme) - `/design-manager/Nixon/`
  - Comprehensive replatforming boilerplate with 67 modules
  - Contains: 17 CSS files, 12 JS files, 238 images, fonts
  - Serves as the foundation for client themes

- **Hotwax_Systems_July2023** (Active Client Theme) - `/design-manager/Hotwax_Systems_July2023/`
  - Extends Nixon base theme (`"extends": "Nixon"` in theme.json)
  - Contains client-specific customizations
  - Primary working theme for current client

### Module Structure

Modules are self-contained reusable components with this structure:
```
module-name.module/
├── meta.json          # Module metadata (ID, label, content types)
├── fields.json        # Configurable fields with types and defaults
├── module.html        # Template markup
├── module.css         # Component styling
├── module.js          # Component interactivity
└── _locales/          # Multi-language support (20+ languages)
```

### Template Organization

Templates are organized by type in `/design-manager/Templates/Custom/`:
- **Page Templates**: Full Width, Two Column, Three Column, Landing Pages
- **Blog Templates**: Blog Index, Blog Post layouts
- **Email Templates**: Ecommerce, Subscription templates
- **System Templates**: Error pages (404, 500), Password pages

### Global Content

Reusable headers and footers located in `/design-manager/Global content/`:
- Organized by theme (e.g., Nixon Global Header/Footer)
- Shared across multiple themes for consistency

## HubSpot CLI Commands

This project uses the HubSpot CLI (`hs`) for development and deployment.

### Essential Commands

**Upload files to HubSpot:**
```bash
hs cms upload [src] [dest]
```

**Watch for changes and auto-upload:**
```bash
hs cms watch [src] [dest]
```

**Fetch files from HubSpot:**
```bash
hs cms fetch <src> [dest]
```

**List remote CMS contents:**
```bash
hs cms list [path]
# or
hs cms ls [path]
```

**Delete from CMS (use with caution):**
```bash
hs cms delete <path>
```

### Authentication

**Authenticate with HubSpot account:**
```bash
hs auth
```

**Initialize config and auth:**
```bash
hs init
```

**Manage accounts:**
```bash
hs account
```

### Module and Theme Commands

**Module operations:**
```bash
hs cms module [subcommand]
```

**Theme operations:**
```bash
hs cms theme [subcommand]
```

**Convert JavaScript fields to JSON:**
```bash
hs cms convert-fields
```

### Opening HubSpot in Browser

```bash
hs open [shortcut]
```

## Key Configuration Files

### theme.json
Defines theme properties:
- `label`: Theme display name
- `extends`: Parent theme (for inheritance)
- `preview_path`: Preview template path
- `responsive_breakpoints`: Mobile breakpoints (max-width: 767px)
- `enable_domain_stylesheets`: Domain-specific styles
- `is_available_for_new_content`: Content creation availability

### fields.json
Defines module field schemas:
- Field types: text, boolean, choice, group, number, etc.
- Default values and validation rules
- Visibility conditions and dependencies
- Help text and labels

### meta.json
Module metadata:
- Module ID and content types
- Icon and label
- Host template types
- Availability settings

## Development Workflow

1. **Making Changes:**
   - Edit files locally in the appropriate theme directory
   - Use `hs cms watch` to automatically sync changes during development
   - Test in HubSpot preview mode before publishing

2. **Working with Modules:**
   - Modules are located in `[theme]/modules/` directories
   - Each module is a .module directory with required files
   - Edit fields.json to modify configurable properties
   - Edit module.html for markup changes
   - Edit module.css for styling

3. **Working with Templates:**
   - Templates combine modules and global content
   - Located in `/design-manager/Templates/Custom/`
   - Reference modules using HubSpot template syntax

4. **Asset Management:**
   - Images: Store in theme-specific `images/` directories
   - CSS: Place in `css/` directories (coded files or theme-specific)
   - JS: Place in `js/` directories
   - Fonts: Store in `fonts/` directories

## File Statistics

- Total Files: 1,243
- HTML Templates: 188
- JavaScript Files: 123
- CSS Files: 150
- JSON Configuration: 463
- Multi-language Support: 20+ locales

## Technology Stack

- **CMS**: HubSpot CMS
- **Templating**: HubSpot template language (HubL)
- **Styling**: CSS with responsive breakpoints
- **Scripting**: JavaScript
- **Configuration**: JSON
- **CLI Tool**: HubSpot CLI (hs)

## Notes

- This repository does not use traditional build tools (webpack, npm scripts)
- All compilation and optimization is handled by HubSpot CMS
- Changes are deployed via HubSpot CLI commands
- The repository is not initialized as a git repository
