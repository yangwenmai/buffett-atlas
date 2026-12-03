/**
 * Build data JSON for the interactive Warren Buffett page from repository markdown.
 * This script reads from warren-buffett/parts and outputs a JSON file.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontMatter, parseTimeline } from "./markdown.mjs";

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(siteDir, "..");

function read(rel) {
  return fs.readFileSync(path.join(repoRoot, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(repoRoot, rel));
}

function listMd(relDir) {
  const abs = path.join(repoRoot, relDir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .sort()
    .map((name) => path.posix.join(relDir, name));
}

/**
 * Build timeline data from timeline.md
 */
function buildTimelineData() {
  const rel = "warren-buffett/parts/timeline/timeline.md";
  const raw = read(rel);
  const parsed = parseTimeline(parseFrontMatter(raw).body.replace(/^#[ \t]+[^\n]*\n+/, ""));
  
  return {
    count: parsed.events.length,
    events: parsed.events.map((event, index) => ({
      id: index + 1,
      date: event.date,
      year: event.year,
      title: event.fields.zhTitle || event.date,
      titleEn: event.fields.enTitle || event.fields.zhTitle || event.date,
      note: event.fields.zhNote || "",
      noteEn: event.fields.enNote || "",
      source: event.fields.source || "",
      extra: event.fields.extra || []
    }))
  };
}

/**
 * Build investments data from parts/investments/companies/*.md
 * Parse dates from "## 持有时长" section in body
 */
function buildInvestmentsData() {
  const files = listMd("warren-buffett/parts/investments/companies");
  const investments = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const slug = path.posix.basename(file, ".md");
    const h1 = (parsed.body.match(/^#\s+(.+)$/m) || [])[1] || slug;
    
    // Extract holding duration section after "## 持有时长" heading
    const holdSection = raw.match(/#+\s*持有时长[\s\S]*?(?=\n##|$)/);
    const holdText = holdSection ? holdSection[0] : "";
    
    let startYear = null;
    let endYear = null;
    let status = parsed.data.status || "情况不明";
    
    // Find all 4-digit years in the holding section
    const years = [...holdText.matchAll(/(\d{4})/g)].map(m => parseInt(m[1], 10));
    
    if (years.length > 0) {
      startYear = Math.min(...years);
      
      if (holdText.includes("至今") || status === "持有中") {
        endYear = 2026;
        status = "持有中";
      } else if (years.length > 1) {
        endYear = Math.max(...years);
        if (status !== "持有中") status = "已退出";
      } else {
        // Single year mentioned, infer from status
        if (status === "持有中") {
          endYear = 2026;
        } else {
          endYear = startYear + 10; // conservative guess for unclear cases
        }
      }
    }
    
    return {
      id: slug,
      name: parsed.data.name_zh || h1,
      nameEn: parsed.data.name_en || h1,
      status,
      statusEn: status === "持有中" ? "Held" : status === "已退出" ? "Exited" : "Unclear",
      startYear,
      endYear,
      body: parsed.body
    };
  });

  return {
    count: investments.length,
    investments: investments.filter(inv => inv.startYear && inv.endYear).sort((a, b) => a.startYear - b.startYear)
  };
}

/**
 * Build letters data from parts/letters/years/*.md
 */
function buildLettersData() {
  const files = listMd("warren-buffett/parts/letters/years");
  const letters = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const year = parseInt(path.posix.basename(file, ".md"), 10);
    
    return {
      year,
      hasNote: parsed.body.trim().length > 100,
      pdfUrl: parsed.data.pdf_url || "",
      quotes: extractQuotes(parsed.body)
    };
  });

  return {
    count: letters.length,
    letters
  };
}

function extractQuotes(body) {
  const quotes = [];
  const lines = body.split("\n");
  let currentQuote = null;
  
  for (const line of lines) {
    if (line.startsWith("> ")) {
      if (!currentQuote) {
        currentQuote = { en: "", zh: "" };
      }
      currentQuote.en += line.slice(2) + " ";
    } else if (line.startsWith("译文：")) {
      if (currentQuote) {
        currentQuote.zh = line.slice(3);
        quotes.push(currentQuote);
        currentQuote = null;
      }
    }
  }
  
  return quotes.slice(0, 3); // Max 3 quotes per letter
}

/**
 * Build people data from parts/people/profiles/*.md
 * Group people by role type (inferred from role field with explicit mappings)
 */
function buildPeopleData() {
  const files = listMd("warren-buffett/parts/people/profiles");
  
  // Explicit group mappings by slug
  const groupMap = {
    "benjamin-graham": 0,
    "charlie-munger": 0,
    "walter-schloss": 0,
    "bill-ruane": 0,
    
    "greg-abel": 1,
    "ajit-jain": 1,
    "ted-weschler": 1,
    "todd-combs": 1,
    "lou-simpson": 1,
    
    "thomas-murphy": 2,
    "katharine-graham": 2,
    "don-keough": 2,
    "rose-blumkin": 2,
    
    "susan-t-buffett": 3,
    "howard-g-buffett": 3,
    "bill-gates": 3,
    "carol-loomis": 3,
    "walter-scott-jr": 3,
    "joe-rosenfield": 3,
    "david-s-gottesman": 3
  };
  
  const people = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const slug = path.posix.basename(file, ".md");
    const h1 = (parsed.body.match(/^#\s+(.+)$/m) || [])[1] || slug;
    
    const role = parsed.data.role || "";
    
    // Use explicit mapping first, then infer from role keywords
    let group = groupMap[slug];
    if (group === undefined) {
      group = 3; // default: friends/family
      if (role.includes("老师") || role.includes("合伙人") && !role.includes("首席")) group = 0;
      else if (role.includes("副主席") || role.includes("首席") || role.includes("经理") || role.includes("投资")) group = 1;
      else if (role.includes("企业家") || role.includes("创始") || role.includes("CEO") && slug !== "greg-abel") group = 2;
    }
    
    return {
      id: slug,
      name: parsed.data.name_zh || h1,
      nameEn: parsed.data.name_en || h1,
      group,
      groupName: ["老师与合伙人", "经营与投资团队", "合作过的企业家", "朋友与家人"][group],
      relation: role,
      relationEn: role,
      body: parsed.body
    };
  });

  return {
    count: people.length,
    people: people.sort((a, b) => a.group - b.group || a.name.localeCompare(b.name))
  };
}

/**
 * Build network data from parts/network/network.json
 */
function buildNetworkData() {
  const raw = read("warren-buffett/parts/network/network.json");
  const data = JSON.parse(raw);
  
  return {
    nodes: data.nodes || [],
    edges: data.edges || [],
    meta: data.meta || {}
  };
}

/**
 * Build talks data from parts/talks/events/*.md
 * Note: Repository has 19 markdown files. The grok.bot version shows 46 entries.
 * This discrepancy is documented in the PR. Using repository as source of truth.
 * Data is in markdown list format, not front matter.
 */
function buildTalksData() {
  const files = listMd("warren-buffett/parts/talks/events");
  const talks = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const slug = path.posix.basename(file, ".md");
    const h1 = (parsed.body.match(/^#\s+(.+)$/m) || [])[1] || slug;
    
    // Parse structured data from markdown lists
    const dateMatch = raw.match(/日期[^：]*：([^\n]+)/);
    const date = dateMatch ? dateMatch[1].trim() : slug.slice(0, 10);
    
    const venueMatch = raw.match(/场合[^：]*：([^\n]+)/);
    const venue = venueMatch ? venueMatch[1].trim() : "";
    
    const typeMatch = raw.match(/类型[^：]*：([^\n]+)/);
    const type = typeMatch ? typeMatch[1].trim() : "其他";
    
    return {
      id: slug,
      date,
      title: h1,
      venue,
      type,
      typeEn: type === "股东大会" ? "Annual Meeting" : type === "访谈" ? "Interview" : "Other",
      body: parsed.body
    };
  });

  return {
    count: talks.length,
    talks: talks.sort((a, b) => b.date.localeCompare(a.date)),
    note: "Repository contains 19 markdown files. Grok.bot version displays 46 entries. Using repository as source of truth."
  };
}

/**
 * Build lunches data from parts/lunches/auctions/*.md
 * Data is in markdown list format, not front matter
 * Note: 2026-seat-at-the-table is excluded (separate event, not part of the original 21-dinner series)
 */
function buildLunchesData() {
  const files = listMd("warren-buffett/parts/lunches/auctions");
  const lunches = files
    .filter(file => !file.includes("2026-seat-at-the-table")) // Exclude 2026 separate event
    .map((file) => {
      const raw = read(file);
      const parsed = parseFrontMatter(raw);
      const filename = path.posix.basename(file, ".md");
      
      // Extract year from filename
      const yearMatch = filename.match(/^(\d{4})/);
      const year = yearMatch ? parseInt(yearMatch[1], 10) : 0;
      
      // Parse amount from markdown list (e.g., "- 得标价（美元）：4,567,888")
      const amountMatch = raw.match(/得标价[^：]*：[^\d]*([\d,]+)/);
      const amount = amountMatch ? parseInt(amountMatch[1].replace(/,/g, ""), 10) : 0;
      
      // Parse winner from markdown list
      const winnerMatch = raw.match(/得主[^：]*：([^\n]+)/);
      const winner = winnerMatch ? winnerMatch[1].trim() : "";
      
      return {
        year,
        amount,
        winner,
        body: parsed.body
      };
    });

  return {
    count: lunches.length,
    lunches: lunches.filter(l => l.year > 0 && l.amount > 0),
    total: lunches.reduce((sum, l) => sum + l.amount, 0)
  };
}

/**
 * Main build function
 */
export function buildBuffettData() {
  const timeline = buildTimelineData();
  const investments = buildInvestmentsData();
  const letters = buildLettersData();
  const people = buildPeopleData();
  const network = buildNetworkData();
  const talks = buildTalksData();
  const lunches = buildLunchesData();

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      repository: "yangwenmai/people-atlas",
      person: "warren-buffett"
    },
    stats: {
      age: 96,
      timeline: timeline.count,
      investments: investments.count,
      letters: letters.count,
      people: people.count,
      nodes: network.nodes.length,
      edges: network.edges.length,
      talks: talks.count,
      lunches: lunches.count
    },
    timeline,
    investments,
    letters,
    people,
    network,
    talks,
    lunches
  };
}
