# Backup & Recovery Guide

**Created:** 2026-01-06
**Purpose:** Backup before major refactor and code reorganization

## Backup Locations

### 1. Git Branch Backup
- **Branch Name:** `backup/pre-refactor-20260106`
- **Location:** GitHub Remote
- **Commit:** cb54fd2 (Add engineering-blogs.html template and remove old blog templates)
- **URL:** https://github.com/Ashraful11/HotWax_System_website/tree/backup/pre-refactor-20260106

### 2. Git Tag Backup
- **Tag Name:** `pre-refactor-backup-20260106`
- **Location:** GitHub Remote
- **Commit:** cb54fd2
- **Purpose:** Permanent reference point for pre-refactor state

## Recovery Instructions

### Option 1: Restore from Backup Branch (Recommended for Full Recovery)

If you need to completely revert all refactor changes:

```bash
# Switch to the backup branch
git checkout backup/pre-refactor-20260106

# Create a new branch from backup to continue work
git checkout -b restore-from-backup

# Or force main to match the backup (CAUTION: This will lose all changes)
git checkout main
git reset --hard backup/pre-refactor-20260106
git push origin main --force
```

### Option 2: Restore from Tag

```bash
# View tag information
git show pre-refactor-backup-20260106

# Checkout code at tag
git checkout pre-refactor-backup-20260106

# Create new branch from tag
git checkout -b restore-from-tag pre-refactor-backup-20260106
```

### Option 3: Cherry-pick Specific Files

If you only need to restore specific files:

```bash
# Restore a specific file from backup branch
git checkout backup/pre-refactor-20260106 -- path/to/file

# Restore a specific file from tag
git checkout pre-refactor-backup-20260106 -- path/to/file
```

### Option 4: Compare Changes

To see what changed during refactor:

```bash
# Compare current main with backup
git diff backup/pre-refactor-20260106 main

# Compare specific file
git diff backup/pre-refactor-20260106 main -- path/to/file

# View file history
git log backup/pre-refactor-20260106..main -- path/to/file
```

## Verification Commands

```bash
# Verify backup branch exists on remote
git ls-remote --heads origin backup/pre-refactor-20260106

# Verify tag exists on remote
git ls-remote --tags origin pre-refactor-backup-20260106

# List all backups
git branch -a | grep backup
git tag -l | grep backup
```

## HubSpot CMS Backup

**Note:** The backup only covers local files. HubSpot CMS may have additional changes.

To backup HubSpot CMS content:

```bash
# Fetch current state from HubSpot
hs cms fetch Hotwax_Systems_July2023 design-manager/Hotwax_Systems_July2023-backup

# Download entire theme
hs cms fetch --theme Hotwax_Systems_July2023
```

## Emergency Recovery Steps

If something goes wrong during refactor:

1. **Don't Panic** - All code is safely backed up
2. **Stop Making Changes** - Don't commit anything
3. **Assess the Damage** - Use `git status` and `git diff`
4. **Choose Recovery Method** - See options above
5. **Test After Recovery** - Verify everything works

## Safety Checklist Before Refactor

- ✅ Clean working directory (no uncommitted changes)
- ✅ Backup branch created: `backup/pre-refactor-20260106`
- ✅ Backup tag created: `pre-refactor-backup-20260106`
- ✅ Backups pushed to GitHub remote
- ✅ Current commit: cb54fd2
- ✅ Recovery instructions documented

## Contact & Support

- Repository: https://github.com/Ashraful11/HotWax_System_website
- Backup Branch: https://github.com/Ashraful11/HotWax_System_website/tree/backup/pre-refactor-20260106

---

**IMPORTANT:** Keep this file for reference during and after the refactor process.
