
#!/usr/bin/env bash

set -euo pipefail

# =====================================================
# SARMS CODE SIGNING CONFIGURATION
# =====================================================

CERTIFICATE="certificates/srams-code-signing.pfx"

# =====================================================
# VALIDATE CERTIFICATE
# =====================================================

if [ ! -f "$CERTIFICATE" ]; then
  echo "ERROR: Code-signing certificate not found."
  echo "Expected: $CERTIFICATE"
  exit 1
fi

# =====================================================
# CERTIFICATE PASSWORD
# =====================================================

if [ -z "${WIN_CSC_KEY_PASSWORD:-}" ]; then
  read -r -s -p "Certificate password: " WIN_CSC_KEY_PASSWORD
  echo
  export WIN_CSC_KEY_PASSWORD
fi

export WIN_CSC_LINK="$CERTIFICATE"

# =====================================================
# BUILD COMMAND
# =====================================================

BUILD_TARGET="${1:-electron:win}"

echo ""
echo "=========================================="
echo " SARMS BUILD SYSTEM"
echo "=========================================="
echo "Certificate: $CERTIFICATE"
echo "Build target: $BUILD_TARGET"
echo "=========================================="
echo ""

case "$BUILD_TARGET" in
  electron:build)
    npm run electron:build
    ;;

  release)
    npm run release
    ;;

  electron:win)
    npm run electron:win
    ;;

  electron:mac)
    npm run electron:mac
    ;;

  electron:linux)
    npm run electron:linux
    ;;

  electron:all)
    npm run electron:all
    ;;

  *)
    echo "ERROR: Unknown build target: $BUILD_TARGET"
    echo ""
    echo "Available targets:"
    echo "  electron:build"
    echo "  release"
    echo "  electron:win"
    echo "  electron:mac"
    echo "  electron:linux"
    echo "  electron:all"
    exit 1
    ;;
esac

echo ""
echo "=========================================="
echo " SARMS BUILD COMPLETED SUCCESSFULLY"
echo "=========================================="
