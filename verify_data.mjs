#!/usr/bin/env node
/**
 * Verify built data integrity
 */
import fs from 'fs';

const html = fs.readFileSync('site/dist/warren-buffett/index.html', 'utf8');
const dataMatch = html.match(/const DATA = (\{[\s\S]*?\});/);

if (!dataMatch) {
  console.error('❌ DATA not found in HTML');
  process.exit(1);
}

const data = eval('(' + dataMatch[1] + ')');

console.log('=== Data Verification ===\n');

// 1. Investments
console.log(`Investments: ${data.investments.investments.length} total`);
const invalidInv = data.investments.investments.filter(inv => 
  !inv.startYear || !inv.endYear || !isFinite(inv.startYear) || !isFinite(inv.endYear)
);
if (invalidInv.length > 0) {
  console.error(`❌ ${invalidInv.length} investments with invalid years:`);
  invalidInv.forEach(inv => console.error(`  - ${inv.name}: start=${inv.startYear}, end=${inv.endYear}`));
} else {
  console.log(`✓ All investments have numeric startYear/endYear`);
  console.log(`  Range: ${Math.min(...data.investments.investments.map(i => i.startYear))}-${Math.max(...data.investments.investments.map(i => i.endYear))}`);
}

// 2. Lunches
console.log(`\nLunches: ${data.lunches.lunches.length} dinners`);
const invalidLunches = data.lunches.lunches.filter(l => !l.amount || l.amount <= 0);
if (invalidLunches.length > 0) {
  console.error(`❌ ${invalidLunches.length} lunches with invalid amounts:`);
  invalidLunches.forEach(l => console.error(`  - ${l.year}: $${l.amount}`));
} else {
  console.log(`✓ All lunches have amount > 0`);
  console.log(`  Total: $${data.lunches.total.toLocaleString()}`);
}

// 3. Talks
console.log(`\nTalks: ${data.talks.talks.length} events`);
if (data.talks.talks.length !== 19) {
  console.error(`❌ Expected 19 talks, got ${data.talks.talks.length}`);
} else {
  console.log(`✓ talks.length === 19`);
  console.log(`  First: ${data.talks.talks[0].date} - ${data.talks.talks[0].venue}`);
}

// 4. Network
console.log(`\nNetwork: ${data.network.nodes.length} nodes, ${data.network.edges.length} edges`);
const invalidEdges = data.network.edges.filter(e => !e.from || !e.to);
if (invalidEdges.length > 0) {
  console.error(`❌ ${invalidEdges.length} edges missing from/to`);
} else {
  console.log(`✓ All edges have from/to fields`);
}

console.log('\n=== Summary ===');
const allValid = invalidInv.length === 0 && 
                 invalidLunches.length === 0 && 
                 data.talks.talks.length === 19 &&
                 invalidEdges.length === 0;

if (allValid) {
  console.log('✅ All data checks passed!');
  process.exit(0);
} else {
  console.error('❌ Some data checks failed');
  process.exit(1);
}
