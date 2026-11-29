// SPDX-License-Identifier: Apache-2.0
// Read-only package consistency check. It never regenerates or fixes a file; it checks the
// published state against package-policy.json and against rules kept independent of the
// generator (scripts/regenerate.mjs). It checks package consistency, not publisher identity.
import {readdir, readFile, lstat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve, relative} from 'node:path';
import assert from 'node:assert/strict';
import {strictParse} from '../spec/reference/verification.mjs';
import {checkSvg} from './svg-profile.mjs';
/** @import {DocumentationSource, FileRights, PackageJson, PackageLock, PackageManifest, PackagePolicy, SyntheticBundleSummary} from './package-types.d.mts' */

const root = fileURLToPath(new URL('../', import.meta.url));
// Enforce the declared stable Node minimum before accepting any package verification.
/** @type {PackageJson} */
const runtimePackage = /** @type {PackageJson} */ (strictParse(await readFile(resolve(root, 'package.json'))));
assert.match(runtimePackage.engines.node, /^>=\d+\.\d+\.\d+$/, 'supported Node engine declaration');
assert.match(process.versions.node, /^\d+\.\d+\.\d+$/, 'stable Node version required');
const minimumNode = runtimePackage.engines.node.slice(2).split('.').map(Number);
const actualNode = process.versions.node.split('.').map(Number);
let supportedNode = true;
for (let index = 0; index < 3; index++) {
  if (actualNode[index] !== minimumNode[index]) {
    supportedNode = actualNode[index] > minimumNode[index];
    break;
  }
}
assert(supportedNode, `Node.js ${runtimePackage.engines.node} required; received ${process.versions.node}`);

/** @param {object} value @param {string} fields */
const exact = (value, fields) => assert.deepEqual(Object.keys(value).sort(), fields.split(',').sort());
/** @param {Uint8Array} bytes */
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

// Official licence texts: constants independent of the editable policy.
const APACHE_2_0_SHA256 = 'cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30';
const CC_BY_4_0_SHA256 = '9e5f1b3c610b9c2da5c313bf81d577a7d1acec686bdb0384edefa6df0f90cd94';
const SPDX_EXPRESSION = 'Apache-2.0 AND CC-BY-4.0';
// The schemas and attestation recipes of the edition named by docs/source.json publicSpecRepositoryPath
// (commit d57ee3b). Later editions keep these bytes; a change requires reviewing that locator.
const SCHEMA_EDITION = {
  'spec/context-pack.schema.json': '8960237a8d8c310b436ed6137c39357ba2eafa2cc677ef52da1e19a3f44769a5',
  'spec/context-pack-manifest.schema.json': 'e82dfd8b12932e6a19795b0283d924fd3d57ae9c8cda79bcbd115afd692cc289',
  'spec/intent-registry.schema.json': 'bd91e71cbdcd6f73955db25ea907a2e4574809169ef3932a939c7a0bff254eb6',
  'spec/runtime-snapshot.schema.json': '2ada744dd64df36fac0ec4cdcf26784331d21e926a119917bb37be4a316f14e0',
  'spec/attestation-recipes.json': 'f878d67aa77a470cd7bbce0a32ee8c8e8a1d3318fd76dc0a217a1604c4ed94a1',
};
const REQUIRED_PATHS = [
  'package-policy.json',
  'rights.json',
  'package-manifest.json',
  'scripts/check-package.mjs',
  'scripts/regenerate.mjs',
  'LICENSE',
  'LICENSES/CC-BY-4.0.txt',
  'NOTICE.md',
  'package-lock.json',
  '.gitignore',
];

/** @param {string} [dir] @returns {Promise<string[]>} */
async function walk(dir = '') {
  /** @type {string[]} */
  const out = [];
  for (const entry of await readdir(resolve(root, dir), {withFileTypes: true})) {
    // Only the root .git directory and locally installed development dependencies are outside the package.
    if (!dir && (entry.name === '.git' || entry.name === 'node_modules')) continue;
    const name = [dir, entry.name].filter(Boolean).join('/');
    const stat = await lstat(resolve(root, name));
    assert(!stat.isSymbolicLink(), 'symlink forbidden: ' + name);
    if (stat.isDirectory()) out.push(...(await walk(name)));
    else {
      assert(stat.isFile(), 'non-file: ' + name);
      out.push(name);
    }
  }
  return out;
}

/**
 * Strict profile parse of a published JSON file, typed with the shape that the assertions below check.
 * @template T
 * @param {Uint8Array} raw
 * @returns {T}
 */
const parse = raw => /** @type {T} */ (strictParse(raw));

/** @type {PackagePolicy} */
const policy = parse(await readFile(resolve(root, 'package-policy.json')));
exact(policy, 'schema,inventory,licences,declarationDigests,defaultSource,selfAndManifest,spdx');
assert.equal(policy.schema, 'runtime-public-package-policy/1');
exact(policy.licences, 'reserved,licenceTexts,codePrefixes,codeFiles,markdown,default');
const expected = [...policy.inventory].sort();
assert.equal(new Set(expected).size, expected.length, 'duplicate inventory entry');
for (const path of REQUIRED_PATHS) assert(expected.includes(path), 'required path missing from policy: ' + path);
assert.deepEqual((await walk()).sort(), expected, 'unexpected or missing file');

// Independent licence evaluator; it must agree with rights.json for every file.
const licences = policy.licences;
/** @param {string} path */
const licenceFor = path =>
  licences.reserved.includes(path)
    ? 'All rights reserved'
    : Object.hasOwn(licences.licenceTexts, path)
      ? licences.licenceTexts[path]
      : path.endsWith('.md')
        ? licences.markdown
        : licences.codePrefixes.some(prefix => path.startsWith(prefix)) || licences.codeFiles.includes(path)
          ? 'Apache-2.0'
          : licences.default;
assert.deepEqual(licences.codePrefixes, ['spec/', 'scripts/', '.github/', 'test/']);
assert.equal(licences.markdown, 'CC-BY-4.0');
assert.equal(licences.default, 'CC-BY-4.0');
// Identity visuals reserved by the owner (2026-10-13), pinned here and not only in the editable policy.
assert.deepEqual(licences.reserved, ['assets/banner.svg', 'assets/social.svg', 'assets/social.png']);
assert.deepEqual(Object.entries(licences.licenceTexts), [['LICENSES/CC-BY-4.0.txt', 'CC-BY-4.0']]);
for (const path of licences.reserved) assert(expected.includes(path), 'reserved path outside the inventory: ' + path);

/** @type {PackageManifest} */
const manifest = parse(await readFile(resolve(root, 'package-manifest.json')));
exact(manifest, 'schema,documentVersion,fictionalContextRoot,publicEvidencePublicationId,files');
assert.equal(manifest.schema, 'runtime-public-package/0.2.0-proposed');
const REFERENCE_EDITION = '0.3.1-proposed';
assert.equal(manifest.documentVersion, REFERENCE_EDITION, 'edition: manifest');
assert.equal(runtimePackage.version, REFERENCE_EDITION, 'edition: package');
assert.deepEqual(
  manifest.files.map(item => item.path).sort(),
  expected.filter(path => path !== 'package-manifest.json'),
);
/** @type {Map<string, Buffer>} */
const bytes = new Map();
/** @param {string} path */
const file = path => {
  const raw = bytes.get(path);
  assert(raw, 'not listed in package-manifest.json: ' + path);
  return raw;
};
for (const item of manifest.files) {
  exact(item, 'path,sha256,bytes');
  assert(expected.includes(item.path));
  assert.equal(relative(root, resolve(root, item.path)).replaceAll('\\', '/'), item.path);
  const raw = await readFile(resolve(root, item.path));
  bytes.set(item.path, raw);
  assert.equal(raw.length, item.bytes, 'length:' + item.path);
  assert.equal(hash(raw), item.sha256, 'digest:' + item.path);
  if (item.path.endsWith('.json')) strictParse(raw);
  if (item.path.endsWith('.svg')) assert.deepEqual(checkSvg(raw), [], 'SVG outside the closed profile: ' + item.path);
}

/** @type {FileRights} */
const rights = parse(file('rights.json'));
exact(rights, 'schema,repositoryWideLicense,files,selfAndManifest');
assert.equal(rights.schema, 'runtime-file-rights/1');
assert.equal(rights.repositoryWideLicense, null);
assert.deepEqual(
  rights.files.map(row => row.path).sort(),
  expected.filter(path => !['rights.json', 'package-manifest.json'].includes(path)),
);
for (const row of rights.files) {
  exact(row, 'path,source,license,sha256');
  assert.equal(row.sha256, hash(file(row.path)));
  assert.equal(row.license, licenceFor(row.path), 'licence: ' + row.path);
}
assert.equal(rights.selfAndManifest, policy.selfAndManifest);
assert.equal(licenceFor('rights.json'), 'Apache-2.0');
assert.equal(licenceFor('package-manifest.json'), 'Apache-2.0');
assert.equal(licenceFor('package-policy.json'), 'Apache-2.0');
assert.equal(
  rights.selfAndManifest,
  'rights.json and package-manifest.json are project metadata under ' + licenceFor('rights.json'),
);

// Declarations: official texts are pinned here; reviewed declarations are pinned in the policy.
assert.deepEqual(file('LICENSE'), file('spec/LICENSE'));
assert.equal(hash(file('LICENSE')), APACHE_2_0_SHA256, 'official Apache-2.0 text, verbatim');
assert.equal(
  hash(file('LICENSES/CC-BY-4.0.txt')),
  CC_BY_4_0_SHA256,
  'official CC BY 4.0 legal code, trailing blank line trimmed',
);
assert.equal(policy.declarationDigests.LICENSE, APACHE_2_0_SHA256);
assert.equal(policy.declarationDigests['LICENSES/CC-BY-4.0.txt'], CC_BY_4_0_SHA256);
for (const [path, digest] of Object.entries(policy.declarationDigests))
  assert.equal(hash(file(path)), digest, path + ' differs from the reviewed policy digest');
for (const path of ['NOTICE.md', 'CITATION.cff'])
  assert(Object.hasOwn(policy.declarationDigests, path), path + ' must be pinned by the policy');
assert.equal(policy.spdx, SPDX_EXPRESSION);
assert.equal(/** @type {PackageJson} */ (parse(file('package.json'))).license, SPDX_EXPRESSION);
{
  // The demo and the verifier run without third-party code; development tools are exact, locked and never run on install.
  /** @type {PackageJson} */
  const pkg = parse(file('package.json'));
  /** @type {PackageLock} */
  const lock = parse(file('package-lock.json'));
  assert(!Object.hasOwn(pkg, 'dependencies'), 'no runtime dependency');
  for (const name of [
    'preinstall',
    'install',
    'postinstall',
    'prepare',
    'prepublish',
    'prepublishOnly',
    'prepack',
    'postpack',
  ])
    assert(!Object.hasOwn(pkg.scripts, name), 'no lifecycle script: ' + name);
  for (const [name, version] of Object.entries(pkg.devDependencies))
    assert.match(version, /^\d+\.\d+\.\d+$/, 'exact development dependency: ' + name);
  assert.deepEqual([lock.name, lock.version, lock.lockfileVersion], [pkg.name, pkg.version, 3]);
  assert.equal(lock.packages[''].version, pkg.version, 'edition: lockfile root package');
  assert.deepEqual(lock.packages[''].devDependencies, pkg.devDependencies);
  assert(!Object.hasOwn(lock.packages[''], 'dependencies'), 'no runtime dependency in the lockfile');
  for (const [path, entry] of Object.entries(lock.packages)) {
    if (!path) continue;
    assert.equal(entry.dev, true, 'development only: ' + path);
    assert(
      entry.resolved?.startsWith('https://registry.npmjs.org/') &&
        /^sha512-[A-Za-z0-9+/]+=*$/.test(entry.integrity ?? ''),
      'locked registry source: ' + path,
    );
  }
  assert.equal(
    file('.gitignore').toString(),
    '/node_modules/\n',
    'only locally installed development dependencies are ignored',
  );
}
assert(
  !/^\s*["']?license["']?\s*:/m.test(file('CITATION.cff').toString()),
  'CFF lists alternative licences; the split is declared in NOTICE.md',
);
// The checker runs without installed dependencies. Only the two reviewed CFF
// blocks may introduce nested publication identities. Everything left over
// must match the historical root profile below.
const citationText = file('CITATION.cff').toString();
const repository = 'https://github.com/GautierDorval/governed-context-runtime';
const authorOrcid = 'https://orcid.org/0009-0000-2056-3271';
/** @param {number} indent */
const authorLines = indent =>
  ['- family-names: Dorval', '  given-names: Gautier', '  orcid: ' + authorOrcid].map(
    line => ' '.repeat(indent) + line,
  );
const reviewedArchive = [
  'preferred-citation:',
  '  type: software',
  '  title: "Governed Context Runtime: Reference runtime, contracts and context pack verification"',
  '  authors:',
  ...authorLines(4),
  '  version: 0.3.1-proposed+snapshot.a5ee6b3',
  '  date-released: 2026-11-29',
  '  doi: 10.5281/zenodo.24659373',
  '  commit: a5ee6b34f7015dbac98787ce6a8194900b34e3c6',
  '  repository-code: ' + repository,
  '  url: https://zenodo.org/records/24659373',
  '',
].join('\n');
const reviewedBook = [
  'references:',
  '  - type: book',
  '    title: "Interpretive governance of AI systems: Reconstruction fidelity, control architectures and preliminary empirical studies"',
  '    authors:',
  ...authorLines(6),
  '    year: 2026',
  '    version: 1.0.0',
  '    doi: 10.5281/zenodo.24422492',
  '    url: https://doi.org/10.5281/zenodo.24422492',
  '',
].join('\n');
let softwareCitation = citationText;
for (const block of [reviewedArchive, reviewedBook]) {
  assert(softwareCitation.includes('\n' + block), 'citation: reviewed ' + block.split(':')[0]);
  softwareCitation = softwareCitation.replace('\n' + block, '\n');
}
// Preserve the reviewed historical release date; a Git tag alone is not an immutability guarantee.
// This is an edition-specific CFF profile, not a general YAML/date validator.
const citationDates = [...softwareCitation.matchAll(/^[^\S\r\n]*["']?date-released["']?[^\S\r\n]*:[^\r\n]*/gm)];
assert.equal(citationDates.length, 1, 'edition: exactly one release date');
assert.equal(citationDates[0][0], 'date-released: 2026-11-06', 'edition: reviewed release date');
{
  const notice = file('NOTICE.md').toString();
  for (const path of licences.reserved) assert(notice.includes(path), 'reserved visual missing from NOTICE: ' + path);
}

/** @type {DocumentationSource} */
const docs = parse(file('docs/source.json'));
assert.equal(docs.documentVersion, REFERENCE_EDITION, 'edition: documentation source');
// This is the repository CFF profile, not a general YAML or CFF validator.
const citationVersions = [...softwareCitation.matchAll(/^[^\S\r\n]*["']?version["']?[^\S\r\n]*:[^\r\n]*/gm)];
assert.equal(citationVersions.length, 1, 'edition: exactly one plain CFF version');
assert.equal(citationVersions[0][0], 'version: ' + REFERENCE_EDITION, 'edition: CFF');
// Bind current citation prose without constraining historical records or the rest of the wording.
/** @param {string} text */
const editionMentions = text => text.match(/\bv?\d+\.\d+\.\d+-proposed\b/g) ?? [];
const citationMessages = [...softwareCitation.matchAll(/^[^\S\r\n]*["']?message["']?[^\S\r\n]*:[^\r\n]*/gm)];
assert.equal(citationMessages.length, 1, 'edition: exactly one citation message');
assert.deepEqual(editionMentions(citationMessages[0][0]), ['v' + REFERENCE_EDITION], 'edition: citation message');
// Check the original section boundaries too: removing a correctly spelled
// block from the middle of a YAML sequence can otherwise hide invalid nesting.
assert.equal(citationText, softwareCitation + reviewedArchive + reviewedBook, 'citation: root, archive and book order');
const messageLine = citationMessages[0][0];
assert.match(messageLine, /^message: "/, 'citation: plain root key and quoted message');
assert.doesNotThrow(() => JSON.parse(messageLine.slice('message: '.length)), 'citation: invalid quoted message');
assert.deepEqual(
  softwareCitation.trimEnd().split('\n'),
  [
    'cff-version: 1.2.0',
    messageLine,
    'title: "Governed Context Runtime"',
    'type: software',
    citationVersions[0][0],
    citationDates[0][0],
    'authors:',
    ...authorLines(2),
    'url: ' + repository,
    'repository-code: ' + repository,
    'keywords:',
    '  - governed context',
    '  - context packs',
    '  - verification',
    '  - Model Context Protocol',
    '  - AI governance',
  ],
  'citation: closed root software identity',
);
for (const lang of /** @type {const} */ (['en', 'fr']))
  assert.deepEqual(
    editionMentions(docs[lang].status),
    [REFERENCE_EDITION, 'v' + REFERENCE_EDITION],
    'edition: citation status ' + lang,
  );
exact(docs, 'schema,documentVersion,project,author,authorUrl,repository,publicSpecRepositoryPath,en,fr');
assert.equal(
  docs.publicSpecRepositoryPath,
  'https://github.com/GautierDorval/governed-context-runtime/tree/d57ee3bc6f3edf52019dc8fbe56a18b8f8ddcb9d/spec/',
);
for (const [path, digest] of Object.entries(SCHEMA_EDITION))
  assert.equal(hash(file(path)), digest, path + ' differs from the schema edition named by publicSpecRepositoryPath');
const fields =
  'title,definition,instance,status,intent,retrieval,localDecision,counterexample,evidence,limits,unitBoundary,historicalBoundary,architectureCaption,verificationCaption,lead,useCase,benefits';
assert.equal(docs.schema, 'runtime-public-documentation/0.2.0-proposed');
exact(docs.en, fields);
exact(docs.fr, fields);
assert(!docs.en.limits.includes('authenticates its projected content'));
assert(docs.en.limits.includes('does not authenticate the source'));
assert(docs.fr.limits.includes('n’authentifie pas sa source'));
/** @type {SyntheticBundleSummary} */
const fixture = parse(file('spec/examples/synthetic/bundle.json'));
exact(fixture, 'schema,fictional,provenance,expectedRoot,expectedIntents,snapshot,archives,policy,receipt');
assert.equal(fixture.fictional, true);
assert.equal(fixture.expectedRoot, manifest.fictionalContextRoot);
assert.deepEqual(Object.keys(fixture.archives).sort(), fixture.snapshot.inventory.items.map(item => item.uri).sort());
/** @type {{publicationId: string}} */
const publication = parse(file('evidence/publication.json'));
assert.equal(publication.publicationId, manifest.publicEvidencePublicationId);
console.log(
  `PASS: ${expected.length} fixed paths, ${manifest.files.length} manifest entries, ${rights.files.length} rights entries`,
);
