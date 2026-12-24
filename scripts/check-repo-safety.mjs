import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
const files = execFileSync('git', ['ls-files', '-z'], {encoding:'utf8'}).split('\0').filter(Boolean);
const forbidden = files.filter(file => {
  const name = file.split('/').pop();
  return (name === '.env' || name.startsWith('.env.')) && name !== '.env.example'
    || /firebase-adminsdk.*\.json$/i.test(name);
});
if (forbidden.length) {
  console.error('Unsafe tracked environment/credential files:', forbidden.join(', '));
  process.exit(1);
}
const template = readFileSync('.env.example', 'utf8');
if (template.split(/\r?\n/).some(line => /^\s*(?:.*(?:KEY|TOKEN|PASSWORD|SECRET|URI))\s*=\s*\S/i.test(line))) {
  console.error('Environment template contains a non-empty credential field.'); process.exit(1);
}
if (existsSync('dist')) {
  // Synthetic sentinels from CI, never real credentials.
  const sentinel = 'YOJANA_TEST_SENTINEL_SHOULD_NOT_BE_BUNDLED';
  const hasSentinel = dir => readdirSync(dir).some(file => {
    const full = dir + '/' + file;
    return statSync(full).isDirectory() ? hasSentinel(full) : readFileSync(full).includes(Buffer.from(sentinel));
  });
  if (hasSentinel('dist')) {
    console.error('Synthetic credential sentinel leaked into the build.'); process.exit(1);
  }
}
console.log('Tracked environment safety checks passed.');
