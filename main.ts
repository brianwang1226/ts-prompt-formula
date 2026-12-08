import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// One-Shot TypeScript Prompt Formula ($2 top 10, gate 1-1000 chars): a reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one pass. Shell copied from the brief's own checklist: role + concrete constraints + verification + proof + placeholders. Named specifics throughout (strict mode, Result<T, E>, the full npm gate, last 20 log lines, one line per file); countable (zero warnings, 20 lines, 3 parameters); no fluff, no explaining why — the formula itself is the entry. Submit-run check 2026-12-08: entry re-counted at 600 chars (60.0% of the 1000-char gate), no trailing newline, entry text unchanged.
const entry = `You are a senior TypeScript engineer shipping [APP] in one pass. Rules: strict mode on; no 'any', no 'as' casts, no ts-ignore; every function declares its return type; errors are typed Result<T, E>, never thrown strings; every public function has a test; 'npm run build && npm run lint && npm test' must pass with zero warnings. Before you call it shipped, run the full gate, paste the last 20 lines of each log, and list every file you changed with one line each saying what it does. If any check fails, fix it and re-run from the top — never ship a red gate. Parameters: [APP], [STACK], [TEST_CMD].`;
// Gate guard: the competition accepts 1-1000 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 1000) throw new Error(`entry is ${[...entry].length} chars, outside the 1-1000 gate`);
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
