#!/bin/bash

# This script helps identify components that need "use client" directive
# Run: chmod +x check-components.sh && ./check-components.sh

echo "🔍 Checking for components that may need 'use client' directive..."
echo ""

# Find all .tsx files in components and src/components
find components src/components -name "*.tsx" -type f 2>/dev/null | while read file; do
  # Check if file contains hooks or event handlers
  if grep -q "useState\|useEffect\|useRef\|onClick\|onChange\|onSubmit" "$file"; then
    # Check if it already has "use client"
    if ! grep -q "\"use client\"" "$file"; then
      echo "❌ Missing 'use client': $file"
      echo "   Contains: $(grep -o "useState\|useEffect\|useRef\|onClick\|onChange" "$file" | head -1)"
      echo ""
    fi
  fi
done

echo ""
echo "🔍 Checking for React Router imports..."
echo ""

# Find files with React Router imports
find app components src -name "*.tsx" -type f 2>/dev/null | while read file; do
  if grep -q "from ['\"]react-router-dom['\"]" "$file"; then
    echo "⚠️  Has React Router: $file"
    echo "   Replace with: import Link from 'next/link'"
    echo ""
  fi
done

echo ""
echo "✅ Check complete!"
echo ""
echo "Next steps:"
echo "1. Add \"use client\"; to files marked with ❌"
echo "2. Replace React Router imports with Next.js Link"
echo "3. Update <Link to=\"\"> to <Link href=\"\">"
