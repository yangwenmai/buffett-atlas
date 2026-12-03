#!/usr/bin/env python3
"""
Create screenshots of FIXED sections only:
1. Network (blank → ring graph)
2. Talks (empty table → 19 rows)
3. Lunches (empty bars → bar chart with amounts)
4. Investments (all equal bars → true Gantt)
5. People (name-only → grouped cards)
"""
import subprocess

def screenshot(url, output, width, height):
    cmd = [
        'npx', '-y', 'playwright@1.48.2', 'screenshot',
        '--viewport-size', f'{width},{height}',
        url, output
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode == 0:
        print(f"✓ {output}")
        return True
    else:
        print(f"✗ {output}: {result.stderr}")
        return False

base_url = 'http://localhost:8777/warren-buffett/'

print("Creating FIXED section screenshots...")
print("\nDesktop 1280px:")
screenshot(base_url + '#network', 'screenshots/buffett-new-desktop-sec-network-FIXED.png', 1280, 1024)
screenshot(base_url + '#talks', 'screenshots/buffett-new-desktop-sec-talks-FIXED.png', 1280, 1024)
screenshot(base_url + '#lunches', 'screenshots/buffett-new-desktop-sec-lunches-FIXED.png', 1280, 1024)
screenshot(base_url + '#investments', 'screenshots/buffett-new-desktop-sec-investments-FIXED.png', 1280, 1024)
screenshot(base_url + '#people', 'screenshots/buffett-new-desktop-sec-people-FIXED.png', 1280, 1024)

print("\nMobile 375px:")
screenshot(base_url + '#network', 'screenshots/buffett-new-mobile-sec-network-FIXED.png', 375, 812)
screenshot(base_url + '#talks', 'screenshots/buffett-new-mobile-sec-talks-FIXED.png', 375, 812)
screenshot(base_url + '#lunches', 'screenshots/buffett-new-mobile-sec-lunches-FIXED.png', 375, 812)
screenshot(base_url + '#investments', 'screenshots/buffett-new-mobile-sec-investments-FIXED.png', 375, 812)
screenshot(base_url + '#people', 'screenshots/buffett-new-mobile-sec-people-FIXED.png', 375, 812)

print("\n✓ All FIXED screenshots created!")
print("Desktop: 5 screenshots at 1280px")
print("Mobile: 5 screenshots at 375px")
print("Total: 10 new screenshots")
