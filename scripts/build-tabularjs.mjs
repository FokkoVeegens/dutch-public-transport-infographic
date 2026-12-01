import { cp, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const modules = path.join(root, 'node_modules');
const tabular = path.join(modules, 'tabularjs');
const { version } = JSON.parse(await readFile(path.join(tabular, 'package.json'), 'utf8'));
const patch = path.join(root, 'patches', `tabularjs+${version}.patch`);
const temporary = await mkdtemp(path.join(modules, '.tabularjs-vendor-'));

try {
  await cp(path.join(tabular, 'src'), path.join(temporary, 'src'), { recursive: true });
  const applied = spawnSync('git', [
    'apply', '--whitespace=nowarn', `--directory=${path.relative(root, temporary)}`, patch,
  ], { cwd: root, encoding: 'utf8' });
  if (applied.error) throw applied.error;
  if (applied.status !== 0) throw new Error(`Could not apply ${path.basename(patch)}:\n${applied.stderr}`);

  const result = await build({
    absWorkingDir: root,
    entryPoints: [path.join(temporary, 'src', 'index.js')],
    outfile: path.join(root, 'site', 'vendor', 'tabularjs.esm.js'),
    bundle: true,
    format: 'esm',
    platform: 'browser',
    nodePaths: [modules],
    alias: { jszip: path.join(modules, 'jszip', 'dist', 'jszip.js') },
    external: ['fs', 'iconv-lite', 'chardet'],
    legalComments: 'inline',
    banner: { js: `/*! TabularJS ${version}, locally patched. See tabularjs.LICENSE.txt. */` },
    write: false,
  });

  const notices = [];
  const seen = new Set();
  async function collectLicense(name) {
    if (seen.has(name)) return;
    seen.add(name);
    const dir = path.join(modules, ...name.split('/'));
    const manifest = JSON.parse(await readFile(path.join(dir, 'package.json'), 'utf8'));
    const files = await readdir(dir);
    const license = files.find((file) => /^licen[cs]e(?:\..*)?$/i.test(file));
    let text;
    if (license) {
      text = await readFile(path.join(dir, license), 'utf8');
    } else {
      const readme = await readFile(path.join(dir, 'README.md'), 'utf8');
      const start = readme.search(/^## License\s*$/im);
      if (start < 0) throw new Error(`License notice not found for ${name}`);
      text = readme.slice(start);
    }
    notices.push(`--- ${name}@${manifest.version} ---\n\n${text.trim()}`);
    for (const dependency of Object.keys(manifest.dependencies ?? {}).sort()) await collectLicense(dependency);
  }
  await collectLicense('tabularjs');

  const stagedPath = path.relative(root, temporary).replaceAll('\\', '/');
  const bundle = result.outputFiles[0].text.replaceAll(stagedPath, 'node_modules/tabularjs');
  await writeFile(path.join(root, 'site', 'vendor', 'tabularjs.esm.js'), bundle);
  await writeFile(path.join(root, 'site', 'vendor', 'tabularjs.LICENSE.txt'), `${notices.join('\n\n')}\n`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
