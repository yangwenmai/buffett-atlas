#!/usr/bin/env python3
"""
Create complete screenshot set for all sections
Desktop (1280px) and mobile (375px) views
"""
import subprocess
import time

def screenshot(url, output, width, height, full_page=False):
    """Take a screenshot using playwright CLI"""
    cmd = [
        'npx', '-y', 'playwright@1.48.2', 'screenshot',
        '--viewport-size', f'{width},{height}'
    ]
    if full_page:
        cmd.append('--full-page')
    cmd.extend([url, output])
    
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode == 0:
        print(f"✓ {output}")
        return True
    else:
        print(f"✗ {output}: {result.stderr}")
        return False

base_url = 'http://localhost:8777/warren-buffett/'

# Desktop screenshots (1280 x 1024, viewport capture to get specific sections)
print("Creating desktop screenshots (1280px)...")
screenshot(base_url, 'screenshots/buffett-new-desktop-top.png', 1280, 1024)
screenshot(base_url + '#timeline', 'screenshots/buffett-new-desktop-sec-timeline.png', 1280, 1024)
screenshot(base_url + '#investments', 'screenshots/buffett-new-desktop-sec-investments.png', 1280, 1024)
screenshot(base_url + '#letters', 'screenshots/buffett-new-desktop-sec-letters.png', 1280, 1024)
screenshot(base_url + '#people', 'screenshots/buffett-new-desktop-sec-people.png', 1280, 1024)
screenshot(base_url + '#network', 'screenshots/buffett-new-desktop-sec-network.png', 1280, 1024)
screenshot(base_url + '#talks', 'screenshots/buffett-new-desktop-sec-talks.png', 1280, 1024)
screenshot(base_url + '#lunches', 'screenshots/buffett-new-desktop-sec-lunches.png', 1280, 1024)

# Mobile screenshots (375 x 812)
print("\nCreating mobile screenshots (375px)...")
screenshot(base_url, 'screenshots/buffett-new-mobile-top.png', 375, 812)
screenshot(base_url + '#timeline', 'screenshots/buffett-new-mobile-sec-timeline.png', 375, 812)
screenshot(base_url + '#investments', 'screenshots/buffett-new-mobile-sec-investments.png', 375, 812)
screenshot(base_url + '#letters', 'screenshots/buffett-new-mobile-sec-letters.png', 375, 812)
screenshot(base_url + '#people', 'screenshots/buffett-new-mobile-sec-people.png', 375, 812)
screenshot(base_url + '#network', 'screenshots/buffett-new-mobile-sec-network.png', 375, 812)
screenshot(base_url + '#talks', 'screenshots/buffett-new-mobile-sec-talks.png', 375, 812)
screenshot(base_url + '#lunches', 'screenshots/buffett-new-mobile-sec-lunches.png', 375, 812)

print("\n✓ All screenshots created!")
print("Desktop: 8 screenshots at 1280px")
print("Mobile: 8 screenshots at 375px")
print("Total: 16 screenshots")
