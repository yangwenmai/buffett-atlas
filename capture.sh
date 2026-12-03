#!/bin/bash
# Simple screenshot capture using Playwright

mkdir -p /agent/repos/people-atlas/screenshots

# Desktop screenshots (1280x1024)
npx -y playwright@1.48.2 screenshot \
  --viewport-size=1280,1024 \
  --full-page \
  http://localhost:8777/warren-buffett/ \
  /agent/repos/people-atlas/screenshots/buffett-new-desktop-full.png

# Mobile screenshot (375x812)
npx -y playwright@1.48.2 screenshot \
  --viewport-size=375,812 \
  --full-page \
  http://localhost:8777/warren-buffett/ \
  /agent/repos/people-atlas/screenshots/buffett-new-mobile-full.png

echo "Screenshots saved"
ls -lh /agent/repos/people-atlas/screenshots/
