#!/usr/bin/env python3
"""
Create screenshots with proper wait for JS rendering
"""
import subprocess
import time

def screenshot_with_wait(url, output, width, height, wait_ms=3000):
    """Take screenshot with explicit wait for rendering"""
    script = f"""
        const {{ chromium }} = require('playwright');
        
        (async () => {{
          const browser = await chromium.launch();
          const page = await browser.newPage({{
            viewport: {{ width: {width}, height: {height} }}
          }});
          
          await page.goto('{url}', {{ waitUntil: 'networkidle' }});
          await page.waitForTimeout({wait_ms});
          
          // Scroll to section if hash present
          if (page.url().includes('#')) {{
            await page.evaluate(() => {{
              const hash = window.location.hash;
              const el = document.querySelector(hash);
              if (el) el.scrollIntoView({{ behavior: 'instant' }});
            }});
            await page.waitForTimeout(500);
          }}
          
          await page.screenshot({{ path: '{output}' }});
          await browser.close();
        }})();
    """
    
    result = subprocess.run(['node', '-e', script], capture_output=True, text=True, cwd='/agent/repos/people-atlas')
    if result.returncode == 0:
        print(f"✓ {output}")
        return True
    else:
        print(f"✗ {output}: {result.stderr}")
        return False

base_url = 'http://localhost:8777/warren-buffett/'

print("Creating screenshots with 3s wait for JS rendering...")
print("\nDesktop 1280px:")
screenshot_with_wait(base_url + '#network', 'screenshots/buffett-new-desktop-sec-network-FIXED.png', 1280, 1024)
screenshot_with_wait(base_url + '#talks', 'screenshots/buffett-new-desktop-sec-talks-FIXED.png', 1280, 1024)
screenshot_with_wait(base_url + '#lunches', 'screenshots/buffett-new-desktop-sec-lunches-FIXED.png', 1280, 1024)
screenshot_with_wait(base_url + '#investments', 'screenshots/buffett-new-desktop-sec-investments-FIXED.png', 1280, 1024)
screenshot_with_wait(base_url + '#people', 'screenshots/buffett-new-desktop-sec-people-FIXED.png', 1280, 1024)

print("\nMobile 375px:")
screenshot_with_wait(base_url + '#network', 'screenshots/buffett-new-mobile-sec-network-FIXED.png', 375, 812)
screenshot_with_wait(base_url + '#talks', 'screenshots/buffett-new-mobile-sec-talks-FIXED.png', 375, 812)
screenshot_with_wait(base_url + '#lunches', 'screenshots/buffett-new-mobile-sec-lunches-FIXED.png', 375, 812)
screenshot_with_wait(base_url + '#investments', 'screenshots/buffett-new-mobile-sec-investments-FIXED.png', 375, 812)
screenshot_with_wait(base_url + '#people', 'screenshots/buffett-new-mobile-sec-people-FIXED.png', 375, 812)

print("\n✓ All screenshots created with proper wait!")
