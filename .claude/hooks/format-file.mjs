#!/usr/bin/env node
// PostToolUse hook: run Prettier on the file the agent just wrote or edited.
// Reads the hook payload from stdin; never blocks the agent (always exits 0).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const FORMATTABLE = new Set(['.html', '.css', '.js', '.mjs', '.json', '.md']);

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

try {
  const payload = JSON.parse(raw || '{}');
  const filePath = payload?.tool_input?.file_path;
  if (!filePath || !existsSync(filePath)) process.exit(0);
  if (!FORMATTABLE.has(path.extname(filePath).toLowerCase())) process.exit(0);

  const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const prettier = path.join(projectDir, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
  if (!existsSync(prettier)) process.exit(0); // deps not installed yet

  execFileSync(process.execPath, [prettier, '--write', '--log-level', 'warn', filePath], {
    cwd: projectDir,
    stdio: 'inherit',
  });
} catch (err) {
  console.error(`[format-file] skipped: ${err.message}`);
}
process.exit(0);
