/**
 * Take screenshots of the interactive Buffett page
 */
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
const screenshots = path.join(__dirname, '..', 'screenshots');

fs.mkdirSync(screenshots, { recursive: true });

async function takeScreenshots() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1024 } });
  
  const url = 'http://localhost:8777/warren-buffett/';
  await page.goto(url, { waitUntil: 'networkidle' });
  
  // Desktop screenshots
  console.log('Taking desktop screenshots...');
  
  // Hero/top
  await page.screenshot({ path: path.join(screenshots, 'buffett-new-desktop-top.png'), fullPage: false });
  
  // Timeline
  await page.evaluate(() => document.getElementById('timeline').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshots, 'buffett-new-desktop-timeline.png'), clip: { x: 0, y: 0, width: 1280, height: 900 } });
  
  // Investments
  await page.evaluate(() => document.getElementById('investments').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshots, 'buffett-new-desktop-investments.png'), clip: { x: 0, y: 0, width: 1280, height: 900 } });
  
  // People
  await page.evaluate(() => document.getElementById('people').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshots, 'buffett-new-desktop-people.png'), clip: { x: 0, y: 0, width: 1280, height: 900 } });
  
  // Lunches
  await page.evaluate(() => document.getElementById('lunches').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshots, 'buffett-new-desktop-lunches.png'), clip: { x: 0, y: 0, width: 1280, height: 900 } });
  
  // Mobile screenshots
  console.log('Taking mobile screenshots...');
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(screenshots, 'buffett-new-mobile-top.png'), fullPage: false });
  
  await browser.close();
  console.log('Screenshots saved to', screenshots);
}

takeScreenshots().catch(console.error);
