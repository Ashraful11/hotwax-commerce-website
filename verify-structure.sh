#!/bin/bash

# Verification Script for Refactored HubSpot Design Manager
# Checks that structure is correct before deployment

echo "🔍 Verifying Refactored Structure..."
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASS=0
FAIL=0
WARN=0

# Check 1: Nixon module categories exist
echo "📁 Checking Nixon module categories..."
CATEGORIES=("1-core" "2-layout" "3-hero-banners" "4-content" "5-blog" "6-forms-cta" "7-media" "8-interactive")
for cat in "${CATEGORIES[@]}"; do
    if [ -d "design-manager/Nixon/modules/$cat" ]; then
        echo -e "${GREEN}✓${NC} Nixon/modules/$cat exists"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} Nixon/modules/$cat MISSING"
        ((FAIL++))
    fi
done
echo ""

# Check 2: Hotwax custom folder exists
echo "📁 Checking Hotwax module organization..."
if [ -d "design-manager/Hotwax_Systems_July2023/modules/1-custom" ]; then
    echo -e "${GREEN}✓${NC} Hotwax/modules/1-custom exists"
    ((PASS++))
else
    echo -e "${RED}✗${NC} Hotwax/modules/1-custom MISSING"
    ((FAIL++))
fi
echo ""

# Check 3: Count modules
echo "🔢 Counting modules..."
NIXON_COUNT=$(find design-manager/Nixon/modules -type d -name "*.module" 2>/dev/null | wc -l | tr -d ' ')
HOTWAX_COUNT=$(find design-manager/Hotwax_Systems_July2023/modules -type d -name "*.module" 2>/dev/null | wc -l | tr -d ' ')
echo "   Nixon modules: $NIXON_COUNT (expected: 55+)"
echo "   Hotwax modules: $HOTWAX_COUNT (expected: 32+)"

if [ "$NIXON_COUNT" -ge 55 ]; then
    echo -e "${GREEN}✓${NC} Nixon module count OK"
    ((PASS++))
else
    echo -e "${YELLOW}⚠${NC} Nixon module count low (found $NIXON_COUNT, expected 55+)"
    ((WARN++))
fi

if [ "$HOTWAX_COUNT" -ge 30 ]; then
    echo -e "${GREEN}✓${NC} Hotwax module count OK"
    ((PASS++))
else
    echo -e "${YELLOW}⚠${NC} Hotwax module count low (found $HOTWAX_COUNT, expected 32+)"
    ((WARN++))
fi
echo ""

# Check 4: Sample module paths in templates
echo "🔗 Verifying template module paths..."
SAMPLE_PATHS=(
    "design-manager/Nixon/templates/pricing-page.html:3-hero-banners/banner"
    "design-manager/Nixon/templates/pricing-page.html:4-content/pricing"
    "design-manager/Hotwax_Systems_July2023/templates/engineering-blogs.html:1-custom/related-posts-by-tags"
)

for path_check in "${SAMPLE_PATHS[@]}"; do
    FILE="${path_check%%:*}"
    EXPECTED="${path_check##*:}"

    if [ -f "$FILE" ]; then
        if grep -q "$EXPECTED" "$FILE"; then
            echo -e "${GREEN}✓${NC} $(basename $FILE) has updated path ($EXPECTED)"
            ((PASS++))
        else
            echo -e "${RED}✗${NC} $(basename $FILE) missing expected path ($EXPECTED)"
            ((FAIL++))
        fi
    else
        echo -e "${YELLOW}⚠${NC} Template file not found: $(basename $FILE)"
        ((WARN++))
    fi
done
echo ""

# Check 5: Archive folder exists
echo "📦 Checking archive structure..."
ARCHIVE_DIRS=("_duplicates" "_test-files" "_legacy-themes" "_legacy-coded-files" "_legacy-global-2016")
for dir in "${ARCHIVE_DIRS[@]}"; do
    if [ -d "design-manager/_archive/$dir" ]; then
        echo -e "${GREEN}✓${NC} _archive/$dir exists"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} _archive/$dir MISSING"
        ((FAIL++))
    fi
done
echo ""

# Check 6: README files exist
echo "📖 Checking documentation..."
README_FILES=(
    "design-manager/README.md"
    "design-manager/Nixon/modules/README.md"
    "design-manager/Hotwax_Systems_July2023/modules/README.md"
)

for readme in "${README_FILES[@]}"; do
    if [ -f "$readme" ]; then
        echo -e "${GREEN}✓${NC} $(echo $readme | sed 's|design-manager/||') exists"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} $(echo $readme | sed 's|design-manager/||') MISSING"
        ((FAIL++))
    fi
done
echo ""

# Check 7: Git status
echo "🔄 Checking git status..."
cd design-manager
if git diff-index --quiet HEAD --; then
    echo -e "${GREEN}✓${NC} Working directory is clean"
    ((PASS++))
else
    echo -e "${YELLOW}⚠${NC} Uncommitted changes exist"
    ((WARN++))
fi

# Check if on main branch
BRANCH=$(git branch --show-current)
if [ "$BRANCH" = "main" ]; then
    echo -e "${GREEN}✓${NC} On main branch"
    ((PASS++))
else
    echo -e "${YELLOW}⚠${NC} Not on main branch (current: $BRANCH)"
    ((WARN++))
fi

# Check if backup exists
if git rev-parse --verify backup/pre-refactor-20260106 >/dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Backup branch exists"
    ((PASS++))
else
    echo -e "${RED}✗${NC} Backup branch MISSING"
    ((FAIL++))
fi

if git rev-parse --verify pre-refactor-backup-20260106 >/dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Backup tag exists"
    ((PASS++))
else
    echo -e "${RED}✗${NC} Backup tag MISSING"
    ((FAIL++))
fi
cd ..
echo ""

# Check 8: No old-style module paths remain
echo "🔍 Checking for old module paths..."
OLD_PATHS=$(grep -r 'path="\.\./modules/[a-z]' design-manager/Nixon/templates/ design-manager/Hotwax_Systems_July2023/templates/ 2>/dev/null | grep -v -E 'modules/[1-8]|-custom/' | grep -v "TEST" | wc -l | tr -d ' ')

if [ "$OLD_PATHS" -eq 0 ]; then
    echo -e "${GREEN}✓${NC} No old-style paths found (excluding TEST files)"
    ((PASS++))
else
    echo -e "${YELLOW}⚠${NC} Found $OLD_PATHS templates with old paths (check if they're TEST files)"
    ((WARN++))
fi
echo ""

# Summary
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 VERIFICATION SUMMARY"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "  ${GREEN}Passed:${NC}  $PASS"
echo -e "  ${YELLOW}Warnings:${NC} $WARN"
echo -e "  ${RED}Failed:${NC}  $FAIL"
echo ""

if [ "$FAIL" -eq 0 ] && [ "$WARN" -eq 0 ]; then
    echo -e "${GREEN}✅ ALL CHECKS PASSED!${NC}"
    echo "   Structure is ready for deployment to HubSpot"
    exit 0
elif [ "$FAIL" -eq 0 ]; then
    echo -e "${YELLOW}⚠️  PASSED WITH WARNINGS${NC}"
    echo "   Review warnings above before deploying"
    exit 0
else
    echo -e "${RED}❌ VERIFICATION FAILED${NC}"
    echo "   Fix issues above before deploying"
    exit 1
fi
