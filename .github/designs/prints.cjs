// Read the public print repository as data only. One card represents a whole
// project, including every model size, version and source file in its folder.
const formats = new Map([
  ['stl', 'STL'], ['3mf', '3MF'], ['step', 'STEP'], ['stp', 'STEP'],
  ['scad', 'OpenSCAD'], ['obj', 'OBJ'], ['f3d', 'Fusion'], ['fcstd', 'FreeCAD']
]);
const encodePath = path => path.split('/').map(encodeURIComponent).join('/');
const readme = path => /^readme\.md$/i.test(path);
const text = value => value.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/\*\*|[\x60]/g, '').replace(/\s+/g, ' ').trim();

function foldersIn(tree) {
  const files = tree.filter(f => f.type === 'blob' && f.mode !== '120000' && f.size > 0 &&
    !f.path.split('/').some(part => !part || part.startsWith('.')));
  const roots = new Set(files.filter(f => /\/readme\.md$/i.test(f.path))
    .map(f => f.path.slice(0, f.path.lastIndexOf('/'))));
  const folders = new Map();
  for (const file of files) {
    const pieces = file.path.split('/');
    if (pieces.length < 2 || /^(docs?|assets|images|photos)$/i.test(pieces[0])) continue;
    // Nested projects can share a parent. A simple top-level project also
    // works before it has a README or an entry in the repository index.
    pieces.pop();
    while (pieces.length > 1 && !roots.has(pieces.join('/'))) pieces.pop();
    const folder = pieces.join('/');
    if (!folders.has(folder)) folders.set(folder, []);
    folders.get(folder).push({...file, path:file.path.slice(folder.length + 1)});
  }
  return folders;
}

// The table supplies concise captions and the author's ordering, never links.
// New folders do not have to be added to the table to appear on the website.
function captions(markdown) {
  const entries = new Map();
  for (const line of markdown.split('\n')) {
    const row = line.match(/^\s*\|\s*\[([^\]]+)\]\(([^)]+)\)\s*\|\s*([^|]+)\|/);
    if (!row) continue;
    let folder;
    try { folder = decodeURIComponent(row[2]).replace(/^\.\//, '').replace(/\/$/, ''); }
    catch { continue; }
    entries.set(folder, {name:text(row[1]), description:text(row[3])});
  }
  return entries;
}

async function printCollection(repo, collection, get, preview) {
  const root = repo.owner.login + '/' + repo.name;
  const base = '/repos/' + root + '/git/';
  const branch = encodePath(repo.default_branch);
  const url = 'https://github.com/' + root;
  const result = await get(base + 'trees/' + encodeURIComponent(repo.default_branch) + '?recursive=1');
  if (!Array.isArray(result?.tree) || result.truncated !== false) throw new Error('Incomplete print repository tree');

  async function notes(files) {
    const file = files.find(f => f.type === 'blob' && f.mode !== '120000' && readme(f.path));
    if (!file || !file.size || file.size > 1000000) return '';
    const blob = await get(base + 'blobs/' + file.sha);
    if (blob?.encoding !== 'base64' || !blob.content) throw new Error('Incomplete print README');
    return Buffer.from(blob.content, 'base64').toString('utf8');
  }

  const table = captions(await notes(result.tree));
  const folders = foldersIn(result.tree);
  const projects = [];
  for (const folder of new Set([...table.keys(), ...folders.keys()])) {
    const files = folders.get(folder);
    if (!files) continue;
    const extensions = new Set(files.map(f => f.path.match(/\.([^.\/]+)$/)?.[1].toLowerCase()));
    const types = new Set([...formats].filter(([ext]) => extensions.has(ext)).map(([,label]) => label));
    if (!types.size) continue;

    const override = Object.hasOwn(collection.details, folder) ? collection.details[folder] : {};
    const row = table.get(folder);
    let image = preview(files, '', repo);
    const md = row && image ? '' : await notes(files);
    image ||= preview(files, md, repo);
    const heading = md.match(/^#[ \t]+([^\r\n]+)/m)?.[1];
    const paragraph = md.split(/\r?\n\s*\r?\n/).map(text)
      .find(s => /^[\p{L}\d]/u.test(s) && !/https?:|<|!\[/.test(s));
    const name = override.name || row?.name || text(heading || folder.split('/').pop().replace(/[-_]+/g,' '));
    const summary = override.description || row?.description || paragraph || 'Open the project folder to see the available models.';
    const project = {
      id: 'print-' + folder.replace(/[^a-z0-9-]/giu, c => '_' + c.codePointAt(0).toString(16) + '_'),
      folder, name: name.slice(0,100), status: [...types].join(' · '),
      description: summary.length > 220 ? summary.slice(0,217).replace(/\s+\S*$/, '') + '…' : summary.replace(/([^.?!…])$/u,'$1.'),
      repo: url + '/tree/' + branch + '/' + encodePath(folder)
    };
    if (image) {
      project.picture = 'https://raw.githubusercontent.com/' + root + '/' + branch + '/' + encodePath(folder + '/' + image);
      project.alt = project.name + ' preview';
    } else if (override.preview && files.some(f => f.sha === override.preview.modelSha)) {
      // Use a local CAD render only while the exact source model still exists.
      project.localPicture = override.preview.path;
      project.alt = override.preview.alt;
    }
    if (override.links) project.links = override.links;
    projects.push(project);
  }
  const collectionLinks = {url, projects};
  for (const [key, file] of [['terms','NOTICE.md'], ['safety','DISCLAIMER.md']]) {
    if (result.tree.some(f => f.path === file)) collectionLinks[key] = url + '/blob/' + branch + '/' + file;
  }
  return collectionLinks;
}

module.exports = {printCollection};
