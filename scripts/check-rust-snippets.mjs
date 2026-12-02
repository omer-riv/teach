#!/usr/bin/env node
// Checks every Rust snippet in the rust subject against the real compiler.
//
//   node scripts/check-rust-snippets.mjs
//
// A snippet is a <pre> with a data-expect attribute in subjects/rust/lessons/*.html:
//   data-expect="ok"     compiles and exits 0
//   data-expect="panic"  compiles and panics at runtime (exit code 101)
//   data-expect="E0382"  fails to compile with that error code
// Snippets must be complete programs. Needs rustc on PATH (cloud sessions have it);
// it is not part of the deploy build, which runs without a Rust toolchain.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lessonsDir = path.join(repoRoot, "subjects", "rust", "lessons");
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "rust-snippets-"));

function decodeHtml(text) {
    return text
        .replace(/<[^>]+>/g, "")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&");
}

/** Compiles and, if it compiles, runs one snippet. Returns "ok", "panic", an error code, or a description. */
function outcomeOf(code, name) {
    const source = path.join(workDir, `${name}.rs`);
    const binary = path.join(workDir, name);
    fs.writeFileSync(source, code);
    const compile = spawnSync("rustc", ["--edition", "2024", "-A", "warnings", "-o", binary, source], { encoding: "utf8" });
    if (compile.error) throw new Error(`could not run rustc: ${compile.error.message}`);
    if (compile.status !== 0) {
        const codes = [...compile.stderr.matchAll(/^error\[(E\d{4})\]/gm)].map((m) => m[1]);
        return codes.length > 0 ? codes.join(",") : `compile error without a code:\n${compile.stderr}`;
    }
    const run = spawnSync(binary, [], { encoding: "utf8", timeout: 10_000 });
    if (run.status === 0) return "ok";
    if (run.status === 101) return "panic";
    return `exit ${run.status}`;
}

let failures = 0;
let checked = 0;
for (const file of fs.readdirSync(lessonsDir).filter((f) => f.endsWith(".html")).sort()) {
    const html = fs.readFileSync(path.join(lessonsDir, file), "utf8");
    const snippets = [...html.matchAll(/<pre\b([^>]*)\bdata-expect="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g)];
    snippets.forEach((match, index) => {
        const expected = match[2];
        const code = decodeHtml(match[3]);
        const actual = outcomeOf(code, `${path.basename(file, ".html")}-${index}`);
        checked += 1;
        const passed = expected === "ok" || expected === "panic" ? actual === expected : actual.split(",").includes(expected);
        if (!passed) {
            failures += 1;
            console.error(`✗ ${file} snippet ${index + 1}: expected ${expected}, got ${actual}\n${code}\n`);
        }
    });
}
fs.rmSync(workDir, { recursive: true, force: true });
console.log(`${checked} snippet(s) checked, ${failures} mismatch(es).`);
process.exit(failures > 0 ? 1 : 0);
