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
 */
function buildInvestmentsData() {
  const files = listMd("warren-buffett/parts/investments/companies");
  const investments = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const slug = path.posix.basename(file, ".md");
    const h1 = (parsed.body.match(/^#\s+(.+)$/m) || [])[1] || slug;
    
    return {
      id: slug,
      name: parsed.data.name_zh || h1,
      nameEn: parsed.data.name_en || h1,
      status: parsed.data.status || "",
      startYear: parsed.data.start_year ? parseInt(parsed.data.start_year, 10) : null,
      endYear: parsed.data.end_year ? parseInt(parsed.data.end_year, 10) : null,
      category: parsed.data.category || "",
      body: parsed.body
    };
  });

  return {
    count: investments.length,
    investments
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
 */
function buildPeopleData() {
  const files = listMd("warren-buffett/parts/people/profiles");
  const people = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const slug = path.posix.basename(file, ".md");
    const h1 = (parsed.body.match(/^#\s+(.+)$/m) || [])[1] || slug;
    
    return {
      id: slug,
      name: parsed.data.name_zh || h1,
      nameEn: parsed.data.name_en || h1,
      group: parsed.data.group || 0,
      relation: parsed.data.relation || "",
      relationEn: parsed.data.relation_en || "",
      body: parsed.body
    };
  });

  return {
    count: people.length,
    people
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
 */
function buildTalksData() {
  const files = listMd("warren-buffett/parts/talks/events");
  const talks = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const slug = path.posix.basename(file, ".md");
    const h1 = (parsed.body.match(/^#\s+(.+)$/m) || [])[1] || slug;
    
    return {
      id: slug,
      date: parsed.data.date || "",
      title: h1,
      titleEn: parsed.data.title_en || h1,
      type: parsed.data.type || "其他",
      typeEn: parsed.data.type === "股东大会" ? "Annual Meeting" : parsed.data.type === "访谈" ? "Interview" : "Other",
      videoUrl: parsed.data.video_url || "",
      body: parsed.body
    };
  });

  return {
    count: talks.length,
    talks,
    // Document the count difference vs grok.bot version (46 entries)
    note: "Repository contains 19 markdown files. Grok.bot version displays 46 entries. Using repository as source of truth."
  };
}

/**
 * Build lunches data from parts/lunches/auctions/*.md
 */
function buildLunchesData() {
  const files = listMd("warren-buffett/parts/lunches/auctions");
  const lunches = files.map((file) => {
    const raw = read(file);
    const parsed = parseFrontMatter(raw);
    const year = parseInt(path.posix.basename(file, ".md"), 10);
    
    return {
      year,
      amount: parsed.data.amount ? parseInt(parsed.data.amount.replace(/[^0-9]/g, ""), 10) : 0,
      winner: parsed.data.winner || "",
      winnerEn: parsed.data.winner_en || "",
      use: parsed.data.use || "",
      body: parsed.body
    };
  });

  return {
    count: lunches.length,
    lunches,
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
