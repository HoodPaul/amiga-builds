// Keep repository selection and preview conventions aligned with HoodPaul/HoodPaul.
// Only this repository's code runs. Public project metadata is display text, never HTML.
const fs = require('node:fs');
const groups = require('../../_data/designs.json');
const {printCollection} = require('./prints.cjs');
const printGroup = groups.find(g => g.id === 'printed-parts');
const owner = 'HoodPaul';
const siteId = 1516446996;
const profileId = 1516392639;
const curated = groups.flatMap(group => group.projects);
const urlFor = repo => 'https://github.com/' + owner + '/' + repo.name;

const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;

async function api(path, optional = false) {
  const response = await fetch('https://api.github.com' + path, {
    headers, redirect: 'error', signal: AbortSignal.timeout(30000)
  });
  if (optional && [404, 409].includes(response.status)) return null;
  if (!response.ok) throw new Error('GitHub API returned ' + response.status);
  return response.json();
}

// Use the public user listing, never the authenticated user's private inventory.
async function discover(get = api) {
  const repos = new Map();
  for (let page = 1; ; page++) {
    const batch = await get('/users/' + owner + '/repos?type=owner&sort=full_name&direction=asc&per_page=100&page=' + page);
    if (!Array.isArray(batch)) throw new Error('Invalid repository list');
    for (const r of batch) {
      if (!Number.isSafeInteger(r.id) || typeof r.private !== 'boolean' || !r.visibility ||
          !r.owner?.login || !r.name || !/^[a-z0-9_.-]+$/i.test(r.name) ||
          !r.default_branch || !Array.isArray(r.topics)) {
        throw new Error('Incomplete repository metadata');
      }
      if (r.owner.login !== owner || r.private || r.visibility !== 'public') continue;
      if (repos.has(r.id)) throw new Error('Repository list changed during pagination');
      repos.set(r.id, r);
    }
    if (batch.length < 100) break;
  }
  if (!repos.has(siteId) || !repos.has(profileId)) throw new Error('Incomplete public repository listing');
  return [...repos.values()].filter(r => r.id !== siteId && r.id !== profileId && (
    /(^|[._-])amiga/i.test(r.name) || r.topics.some(t => /^(?:commodore-)?amiga(?:-|$)/i.test(t)) ||
    r.id === printGroup.collection.githubId || curated.some(c => c.githubId === r.id)
  ));
}

const plain = text => text.replace(/\s+/g, ' ').trim();
const encodePath = path => path.split('/').map(encodeURIComponent).join('/');

function preview(tree, markdown, repo) {
  const paths = new Set(tree.filter(f => f.type === 'blob' && f.mode !== '120000' &&
    !f.path.split('/').some(segment => !segment || segment === '.' || segment === '..') &&
    f.size > 0 && f.size <= 8000000 && /\.(png|jpe?g|webp|gif)$/i.test(f.path)).map(f => f.path));
  // A deliberate cover takes priority over the first illustration in the README.
  const cover = [...paths].find(p => /^(?:docs\/)?profile\.(png|jpe?g|webp)$/i.test(p));
  if (cover) return cover;
  const images = /!\[[^\]\n]*\]\(\s*(?:<([^>]+)>|([^)\n]+))\s*\)|<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi;
  for (const match of markdown.matchAll(images)) {
    let path = (match[1] || match[2] || match[3]).trim().replace(/\s+["'].*["']$/, '').split(/[?#]/)[0];
    const base = owner + '/' + repo.name + '/';
    for (const prefix of ['https://raw.githubusercontent.com/' + base,
      'https://github.com/' + base + 'blob/', 'https://github.com/' + base + 'raw/']) {
      if (path.startsWith(prefix + repo.default_branch + '/')) {
        path = path.slice(prefix.length + repo.default_branch.length + 1);
      }
    }
    try { path = decodeURIComponent(path).replace(/^(\.\/|\/)/, ''); } catch { continue; }
    if (/badge|shield|logo|icon|avatar|banner/i.test(path)) continue;
    if (paths.has(path)) return path;
  }
  return [...paths].find(p => /(^|\/)(preview|cover|hero|board-preview|appearance-front)\./i.test(p));
}

async function automatic(repo, get) {
  const base = '/repos/' + owner + '/' + repo.name;
  const file = await get(base + '/readme', true);
  const md = file?.encoding === 'base64' ? Buffer.from(file.content, 'base64').toString('utf8') : '';
  const title = plain(md.match(/^#\s+([^\r\n]+)/m)?.[1] || repo.name.replace(/[-_]+/g, ' '))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').slice(0, 100);
  const first = md.split(/\r?\n\s*\r?\n/).map(plain).find(s => /^[\p{L}\d]/u.test(s) && s.length > 25 && !/https?:|<|!\[/.test(s));
  const summary = plain(repo.description || first || 'Open the project to browse the files and build notes.');
  const text = summary.length > 300 ? summary.slice(0, 297).replace(/\s+\S*$/, '') + '…' : summary;
  const tree = await get(base + '/git/trees/' + encodeURIComponent(repo.default_branch) + '?recursive=1', true);
  if (tree?.truncated) throw new Error('Incomplete file tree for ' + repo.name);
  const image = preview(tree?.tree || [], md, repo);
  const root = owner + '/' + repo.name;
  const picture = image
    ? 'https://raw.githubusercontent.com/' + root + '/' + encodePath(repo.default_branch) + '/' + encodePath(image)
    : 'https://opengraph.githubassets.com/1/' + root;
  return {
    id: 'github-' + repo.id, name: title, repo: urlFor(repo),
    status: repo.fork ? 'Fork on GitHub' : 'Public project on GitHub',
    description: text, picture, alt: title + ' preview'
  };
}

// Generate a separate index. Never rewrite the captions, credits or tests in designs.json.
async function build(get = api) {
  const repos = await discover(get);
  const byId = new Map(repos.map(repo => [repo.id, repo]));
  const visible = [];
  const featured = {};
  for (const group of groups) {
    for (const project of group.projects) {
      const repo = byId.get(project.githubId);
      if (!repo) continue;
      const url = urlFor(repo);
      const links = {};
      for (const {href} of project.links) {
        if (!href.startsWith(project.repo + '/')) continue;
        const path = href.slice(project.repo.length);
        const updated = url + path.replace(/^\/(tree|blob)\/[^/]+\//,
          (_, kind) => '/' + kind + '/' + encodePath(repo.default_branch) + '/');
        if (updated !== href) links[href] = updated;
      }
      featured[project.id] = {url, links};
      byId.delete(repo.id);
    }
    if (group.projects.some(p => featured[p.id])) visible.push(group.id);
  }
  const index = {visible, featured};
  const prints = byId.get(printGroup.collection.githubId);
  if (prints) {
    byId.delete(prints.id);
    const collection = await printCollection(prints, printGroup.collection, get, preview);
    if (collection.projects.length) {
      index.prints = collection;
      if (!visible.includes(printGroup.id)) visible.push(printGroup.id);
    }
  }
  const projects = [];
  for (const repo of [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    projects.push(await automatic(repo, get));
  }
  if (projects.length) {
    visible.push('more-projects');
    index.more = {id: 'more-projects', title: 'More Amiga projects', projects};
  }
  return index;
}

module.exports = {build, preview};
if (require.main === module) {
  build().then(index => {
    fs.writeFileSync('_data/github_designs.json', JSON.stringify(index, null, 2) + '\n');
    console.log('Featured designs: ' + Object.keys(index.featured).length);
    console.log('Individual print projects: ' + (index.prints?.projects.length || 0));
    console.log('Additional projects: ' + (index.more?.projects.length || 0));
  }).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
