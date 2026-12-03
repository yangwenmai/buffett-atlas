#!/usr/bin/env node
/**
 * DOM assertions for talks and investments
 */
import fs from 'fs';

const html = fs.readFileSync('site/dist/warren-buffett/index.html', 'utf8');
const dataMatch = html.match(/const DATA = (\{[\s\S]*?\});/);
const data = eval('(' + dataMatch[1] + ')');

console.log('=== DOM Assertions ===\n');

// 1. Talks assertions
console.log('1. Talks Data:');
console.log(`   Total: ${data.talks.count} (expected: 42)`);
console.log(`   Meetings: ${data.talks.meetings} (expected: 33)`);
console.log(`   Interviews: ${data.talks.interviews} (expected: 9)`);

const hasMarkdown = data.talks.talks.some(t => t.date.includes('](') || t.venue.includes(']('));
console.log(`   ${hasMarkdown ? '❌' : '✓'} No "](" markdown leakage in cells`);

// 2. Investments Gantt assertions
console.log('\n2. Investments Gantt:');
const axisStart = 1960;
const axisSpan = 2026 - axisStart;

let fullWidthBars = [];
data.investments.investments.forEach(inv => {
  if (inv.startYear && inv.endYear) {
    const left = ((inv.startYear - axisStart) / axisSpan) * 100;
    const width = ((inv.endYear - inv.startYear) / axisSpan) * 100;
    
    if (width > 95 && inv.startYear > axisStart + 2) {
      fullWidthBars.push({
        name: inv.name,
        start: inv.startYear,
        end: inv.endYear,
        width: Math.round(width)
      });
    }
  }
});

if (fullWidthBars.length > 0) {
  console.log(`   ❌ Found ${fullWidthBars.length} suspiciously full-width bars:`);
  fullWidthBars.forEach(b => {
    console.log(`      ${b.name}: ${b.start}→${b.end} (${b.width}%)`);
  });
} else {
  console.log(`   ✓ No bar has width > 95% (unless spans entire axis)`);
}

// Check Moody's specifically
const moody = data.investments.investments.find(i => i.name.includes('穆迪'));
if (moody) {
  console.log(`\n   Moody's (穆迪): ${moody.startYear} → ${moody.endYear}`);
  console.log(`   ${moody.startYear === 1999 ? '✓' : '❌'} Expected start year: 1999`);
}

console.log('\n✅ Verification complete!');
