#!/bin/bash

echo "========================================"
echo "  BakePro Prerequisites Test"
echo "========================================"
echo ""

echo "[1] Testing Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "   ✅ Node.js is installed: $NODE_VERSION"
    
    # Check if version is 16 or higher
    NODE_MAJOR=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_MAJOR" -lt 16 ]; then
        echo "   ⚠️  Warning: Node.js version should be v16 or higher"
        echo "   📥 Download latest from: https://nodejs.org"
    fi
else
    echo "   ❌ Node.js is NOT installed"
    echo "   📥 Download from: https://nodejs.org"
fi
echo ""

echo "[2] Testing npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "   ✅ npm is installed: $NPM_VERSION"
else
    echo "   ❌ npm is NOT installed"
    echo "   💡 npm comes with Node.js, try reinstalling Node.js"
fi
echo ""

echo "[3] Testing Git (optional)..."
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo "   ✅ Git is installed: $GIT_VERSION"
else
    echo "   ⚠️  Git is NOT installed (optional but recommended)"
    echo "   📥 Download from: https://git-scm.com"
    echo "   💡 Or install via: brew install git (Mac) or sudo apt-get install git (Linux)"
fi
echo ""

echo "[4] Testing VS Code (optional)..."
if command -v code &> /dev/null; then
    VSCODE_VERSION=$(code --version | head -n1)
    echo "   ✅ VS Code is installed: v$VSCODE_VERSION"
else
    echo "   ⚠️  VS Code is NOT installed (optional but recommended)"
    echo "   📥 Download from: https://code.visualstudio.com"
fi
echo ""

echo "========================================"
echo "  Test Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Install any missing prerequisites"
echo "2. Run this test again to verify"
echo "3. Proceed with: npm run install-all"
echo ""


