#!/usr/bin/env node
// Stop hook: run lint and build before the agent is allowed to finish.
// On failure, exit 2 so Claude sees the errors and keeps working.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let payload = {};
try {
  payload = JSON.parse(raw || '{}');
} catch {
  /* ignore */
}

// Avoid an endless loop: if we already sent Claude back once, let it stop.
if (payload.stop_hook_active) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
if (!existsSync(path.join(projectDir, 'node_modules'))) {
  console.error(
    '[verify-on-stop] node_modules missing; run `npm install` to enable lint/build checks.',
  );
  process.exit(0);
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
for (const script of ['lint', 'build']) {
  const result = spawnSync(npm, ['run', script, '--silent'], {
    cwd: projectDir,
    encoding: 'utf8',
    shell: process.platform === 'win32',
  });
  if (result.status !== 0) {
    const output = `${result.stdout || ''}${result.stderr || ''}`.trim().slice(-4000);
    console.error(`npm run ${script} failed. Fix these problems before finishing:\n${output}`);
    process.exit(2);
  }
}
process.exit(0);
