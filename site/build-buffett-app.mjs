/**
 * Build the interactive Warren Buffett page with injected data
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildBuffettData } from "./buffett-data.mjs";

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(siteDir, "dist");

export function buildBuffettApp() {
  // Build data from repository
  const data = buildBuffettData();
  
  // Read HTML template (use full version)
  const template = fs.readFileSync(path.join(siteDir, "buffett-app-full.html"), "utf8");
  
  // Inject data
  const html = template.replace(
    "const DATA = __DATA_PLACEHOLDER__;",
    `const DATA = ${JSON.stringify(data, null, 0)};`
  );
  
  // Write output
  const outDir = path.join(dist, "warren-buffett");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  
  // Copy portrait
  const portraitSrc = path.join(siteDir, "..", "warren-buffett", "assets", "portraits", "warren-buffett-2015-selectusa-cropped.jpg");
  const portraitDest = path.join(outDir, "warren-buffett");
  fs.mkdirSync(path.join(portraitDest, "assets", "portraits"), { recursive: true });
  if (fs.existsSync(portraitSrc)) {
    fs.copyFileSync(portraitSrc, path.join(portraitDest, "assets", "portraits", "warren-buffett-2015-selectusa-cropped.jpg"));
  }
  
  console.log(`Built interactive Buffett page: ${data.stats.timeline} events, ${data.stats.investments} investments`);
  
  // Return stats for build.mjs assertions
  return {
    timeline: data.stats.timeline,
    investments: data.stats.investments,
    letters: data.stats.letters,
    people: data.stats.people,
    nodes: data.stats.nodes,
    edges: data.stats.edges,
    talks: data.stats.talks,
    lunches: data.stats.lunches
  };
}
