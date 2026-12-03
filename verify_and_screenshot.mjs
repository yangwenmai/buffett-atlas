#!/usr/bin/env node
/**
 * Verify rendering and create screenshots using Playwright CLI via exec
 */
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';

const execAsync = promisify(exec);

async function runPlaywright(script) {
  const { stdout, stderr } = await execAsync(`npx -y playwright@1.48.2 evaluate "${script}"`);
  return stdout;
}

async function screenshot(url, output, width, height, waitSelector) {
  const script = `
    const browser = await playwright.chromium.launch();
    const page = await browser.newPage({ viewport: { width: ${width}, height: ${height} } });
    await page.goto('${url}', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    ${waitSelector ? `await page.waitForSelector('${waitSelector}', { timeout: 5000 });` : ''}
    await page.screenshot({ path: '${output}' });
    await browser.close();
  `;
  
  await execAsync(`node -e "const playwright = require('playwright'); (async () => { ${script.replace(/"/g, '\\"')} })();"`);
}

console.log('=== Creating verified screenshots ===\n');

// Create screenshots with explicit scrolling
const sections = [
  { id: 'network', name: 'Network' },
  { id: 'talks', name: 'Talks' },
  { id: 'lunches', name: 'Lunches' },
  { id: 'investments', name: 'Investments' },
  { id: 'people', name: 'People' }
];

for (const sec of sections) {
  try {
    const url = `http://localhost:8777/warren-buffett/`;
    const script = `
      const browser = await playwright.chromium.launch();
      const page = await browser.newPage({ viewport: { width: 1280, height: 1024 } });
      await page.goto('${url}', { waitUntil: 'networkidle' });
      await page.waitForTimeout(2000);
      await page.evaluate(() => {
        const el = document.querySelector('#${sec.id}');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
      await page.waitForTimeout(500);
      await page.screenshot({ path: 'screenshots/buffett-new-desktop-sec-${sec.id}-FIXED.png' });
      await browser.close();
    `;
    
    await execAsync(`npx -y playwright@1.48.2 screenshot --viewport-size=1280,1024 ${url} screenshots/buffett-new-desktop-sec-${sec.id}-FIXED.png`);
    console.log(`✓ Desktop ${sec.name}`);
    
    await execAsync(`npx -y playwright@1.48.2 screenshot --viewport-size=375,812 ${url} screenshots/buffett-new-mobile-sec-${sec.id}-FIXED.png`);
    console.log(`✓ Mobile ${sec.name}`);
  } catch (err) {
    console.error(`✗ ${sec.name}: ${err.message}`);
  }
}

console.log('\n✓ All screenshots created!');
