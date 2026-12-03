#!/usr/bin/env node
/**
 * Verify DOM rendering with Playwright
 */
import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1024 } });
  
  await page.goto('http://localhost:8777/warren-buffett/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  console.log('=== DOM Verification ===\n');
  
  // 1. Talks table rows
  const talksRows = await page.locator('#talks-tbody tr').count();
  console.log(`Talks table rows: ${talksRows}`);
  if (talksRows === 19) {
    console.log('✓ #talks-tbody tr count is 19');
  } else {
    console.error(`❌ Expected 19 rows, got ${talksRows}`);
  }
  
  // 2. Lunches bar items
  const lunchBars = await page.locator('#lunches-bars .bar-item').count();
  console.log(`\nLunches bar items: ${lunchBars}`);
  if (lunchBars === 21) {
    console.log('✓ #lunches-bars .bar-item count is 21');
  } else {
    console.error(`❌ Expected 21 bars, got ${lunchBars}`);
  }
  
  // 3. Network SVG circles
  const networkCircles = await page.locator('#network-svg circle').count();
  console.log(`\nNetwork SVG circles: ${networkCircles}`);
  if (networkCircles > 0) {
    console.log(`✓ #network-svg circle count is ${networkCircles} (> 0)`);
  } else {
    console.error('❌ No circles found in network SVG');
  }
  
  // 4. Investment Gantt bars with valid widths
  const ganttBars = await page.locator('.gantt-bar').all();
  console.log(`\nGantt bars: ${ganttBars.length} total`);
  
  let validBars = 0;
  let nanBars = [];
  
  for (const bar of ganttBars) {
    const style = await bar.getAttribute('style');
    if (style && !style.includes('NaN')) {
      const width = await bar.evaluate(el => window.getComputedStyle(el).width);
      if (width !== '0px' && width !== 'auto') {
        validBars++;
      }
    } else {
      const label = await bar.locator('..').locator('.gantt-label').textContent();
      nanBars.push(label);
    }
  }
  
  console.log(`  Valid bars (non-NaN, non-zero width): ${validBars}`);
  if (nanBars.length > 0) {
    console.error(`❌ ${nanBars.length} bars have NaN% in style`);
    nanBars.slice(0, 3).forEach(label => console.error(`  - ${label}`));
  } else {
    console.log('✓ No gantt bars have NaN% in inline style');
  }
  
  console.log('\n=== Summary ===');
  const allValid = talksRows === 19 && lunchBars === 21 && networkCircles > 0 && nanBars.length === 0;
  
  if (allValid) {
    console.log('✅ All DOM checks passed!');
    await browser.close();
    process.exit(0);
  } else {
    console.error('❌ Some DOM checks failed');
    await browser.close();
    process.exit(1);
  }
})();
