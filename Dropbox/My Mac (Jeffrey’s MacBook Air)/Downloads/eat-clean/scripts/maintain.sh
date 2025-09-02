#!/bin/bash

# Maintenance script for the eat-clean project
# Runs typecheck, lint, expo doctor, and provides a summary

echo "🔧 Starting maintenance checks..."
echo "=================================="

# Initialize counters
passed=0
failed=0
total=3

# Function to run command and track results
run_check() {
    local name="$1"
    local command="$2"
    
    echo ""
    echo "📋 Running $name..."
    echo "Command: $command"
    echo "---"
    
    if eval "$command"; then
        echo "✅ $name: PASSED"
        ((passed++))
    else
        echo "❌ $name: FAILED"
        ((failed++))
    fi
}

# Run the checks
run_check "TypeScript type checking" "npm run typecheck"
run_check "ESLint code linting" "npm run lint"
run_check "Expo environment check" "npx expo doctor"

# Print summary
echo ""
echo "🏁 Maintenance Summary"
echo "=================================="
echo "Total checks: $total"
echo "Passed: $passed"
echo "Failed: $failed"

if [ $failed -eq 0 ]; then
    echo "🎉 All maintenance checks passed!"
    exit 0
else
    echo "⚠️  Some maintenance checks failed. Please review the output above."
    exit 1
fi
