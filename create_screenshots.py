#!/usr/bin/env python3
"""
Create comparison screenshots of the new Buffett page
Desktop (1280px) and mobile (375px) views
"""
import subprocess
import sys

def screenshot(url, output, width, height):
    """Take a screenshot using playwright CLI"""
    cmd = [
        'npx', '-y', 'playwright@1.48.2', 'screenshot',
        '--viewport-size', f'{width},{height}',
        url, output
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode == 0:
        print(f"✓ {output}")
    else:
        print(f"✗ {output}: {result.stderr}")
    return result.returncode == 0

# Desktop screenshots (1280 x 1024)
print("Creating desktop screenshots...")
screenshot('http://localhost:8777/warren-buffett/', 'screenshots/buffett-new-desktop-top.png', 1280, 1024)

# Mobile screenshots (375 x 812)
print("Creating mobile screenshots...")
screenshot('http://localhost:8777/warren-buffett/', 'screenshots/buffett-new-mobile-top.png', 375, 812)

print("\nDone! Screenshots saved to screenshots/")
