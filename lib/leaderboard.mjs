// Builds docs/leaderboard.json from the `score --json` files that docs/scores/rows.json lists, so no number on the page is typed by hand.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCORE_SCHEMA, estimateText } from './score.mjs';
import { BENCH, SLUG } from './name.mjs';

const DOCS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs');
export const LEADERBOARD_SCHEMA = `${SLUG}-leaderboard/1`;

const interval = (e) => ({ estimate: e.estimate, low: e.low, high: e.high, units: e.units, text: estimateText(e) });

/** One ranked row from a score file's text; refused unless every gate passed and both numbers exist. */
export function rankedRow(row, text) {
  const s = JSON.parse(text);
  if (s.schema !== SCORE_SCHEMA) throw new Error(`${row.score}: schema ${s.schema}, expected ${SCORE_SCHEMA}`);
  if (!s.gates || Object.values(s.gates).some((pass) => !pass)) throw new Error(`${row.score}: a gate failed, so the run is not ranked`);
  if (!s.H1 || !s.learn || !s.memory) throw new Error(`${row.score}: needs H1, learn and the memory manifest's name`);
  return {
    label: row.label, memory: s.memory.name, version: s.memory.version, learns: interval(s.learn), vsBuiltIn: interval(s.H1), status: row.status,
    score: row.score,
  };
}

/** The leaderboard from rows.json's entries; a row with no score file is an open slot, shown with its status only. */
export function buildLeaderboard(rows, readScore) {
  return {
    schema: LEADERBOARD_SCHEMA, bench: BENCH,
    rows: rows.map((row) => (row.score ? rankedRow(row, readScore(row.score)) : { label: row.label, memory: row.label, version: null, learns: null, vsBuiltIn: null, status: row.status })),
  };
}

/** leaderboard.json's text for the docs folder. */
export function leaderboardJson(docs = DOCS) {
  const rows = JSON.parse(fs.readFileSync(path.join(docs, 'scores', 'rows.json'), 'utf8'));
  const board = buildLeaderboard(rows, (rel) => fs.readFileSync(path.join(docs, 'scores', rel), 'utf8'));
  return `${JSON.stringify(board, null, 2)}\n`;
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// An interval wholly below zero is a lower failure share, so it shows as better.
const tone = (e) => (e.high < 0 ? 'num lower' : e.low > 0 ? 'num higher' : 'num');
const cell = (e) => (e ? `<td class="${tone(e)}">${esc(e.text)}</td>` : '<td class="num"></td>');
const TBODY = /(<tbody id="rows">)[\s\S]*?(<\/tbody>)/;

/** docs/index.html with the board's rows as plain HTML, since search and answer-engine bots run no script. */
export function withRows(html, board) {
  if (!TBODY.test(html)) throw new Error('docs/index.html has no <tbody id="rows">');
  const rows = board.rows.map((r) => `<tr${r.learns ? '' : ' class="open"'}><td>${esc(r.memory)}</td><td>${esc(r.version)}</td>${cell(r.learns)}${cell(r.vsBuiltIn)}<td>${esc(r.status)}</td></tr>`);
  return html.replace(TBODY, (_, open, close) => `${open}${rows.join('')}${close}`);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const json = leaderboardJson();
  const out = path.join(DOCS, 'leaderboard.json');
  fs.writeFileSync(out, json);
  const page = path.join(DOCS, 'index.html');
  fs.writeFileSync(page, withRows(fs.readFileSync(page, 'utf8'), JSON.parse(json)));
  console.log(`wrote ${out} and ${page}`);
}
