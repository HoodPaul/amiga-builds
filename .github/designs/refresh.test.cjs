const {test} = require('node:test');
const assert = require('node:assert/strict');
const {build, preview} = require('./refresh.cjs');
const groups = require('../../_data/designs.json');
const curated = groups.flatMap(g => g.projects);
const repo = (id, name, extra = {}) => ({
  id, name, owner: {login: 'HoodPaul'}, private: false, visibility: 'public',
  topics: [], default_branch: 'main', ...extra
});
const anchors = [repo(1516446996, 'amiga-builds'), repo(1516392639, 'HoodPaul', {topics:['amiga']})];
const publicList = (...items) => async path => path.startsWith('/users/') ? [...anchors, ...items] : null;
const photo = path => ({type:'blob', path, size:1000});

test('current designs appear once and retain their hand-written text and local images', async () => {
  assert.ok(curated.every(p => Number.isSafeInteger(p.githubId)));
  assert.equal(new Set(curated.map(p => p.githubId)).size, curated.length);
  assert.equal(new Set(curated.map(p => p.id)).size, curated.length);
  const snapshot = JSON.stringify(groups);
  const list = publicList(...curated.map(p => repo(p.githubId, p.repo.split('/').pop())));
  const result = await build(list);
  assert.deepEqual(result.visible, groups.map(g => g.id));
  assert.deepEqual(Object.keys(result.featured), curated.map(p => p.id));
  assert.equal(result.more, undefined);
  assert.deepEqual(await build(list), result);
  assert.equal(JSON.stringify(groups), snapshot);
});

test('discovers names, Amiga topics and forks across pages, only from the owner’s public projects', async () => {
  const first = [...anchors, ...Array.from({length:98}, (_,n) => repo(n+1, 'other-' + n))];
  const second = [
    repo(101, 'amiga-card'), repo(102, 'my-Amiga-tray'), repo(103, 'adapter', {topics:['amiga']}),
    repo(104, 'board', {topics:['amiga-4000'], fork:true}), repo(105, 'pcb', {topics:['commodore-amiga']}),
    repo(106, 'amiga-secret', {private:true, visibility:'private'}),
    repo(107, 'amiga-internal', {visibility:'internal'}), repo(108, 'amiga-other', {owner:{login:'Another'}})
  ];
  const result = await build(async path => {
    if (path.endsWith('page=1')) return first;
    if (path.endsWith('page=2')) return second;
    assert.doesNotMatch(path, /secret|internal|amiga-other/);
    return null;
  });
  assert.deepEqual(result.more.projects.map(p => p.id), ['github-103','github-101','github-104','github-102','github-105']);
  assert.equal(result.more.projects[2].status, 'Fork on GitHub');
  assert.match(result.more.projects[0].picture, /^https:\/\/opengraph\.githubassets\.com\//);
});

test('new designs appear and disappear again on a change of visibility or eligibility', async () => {
  const baseline = await build(publicList());
  const card = repo(316,'expansion',{topics:['amiga'],description:'An expansion card'});
  const active = await build(publicList(card));
  assert.deepEqual(active.visible, ['more-projects']);
  assert.equal(active.more.projects[0].description, card.description);
  for (const extra of [{private:true}, {topics:[]}, {visibility:'private'}]) {
    assert.deepEqual(await build(publicList({...card,...extra})), baseline);
  }
});

test('a renamed featured repository keeps its card and resolves its new branch and guide links', async () => {
  const p = curated.find(c => c.links.some(l => l.href.startsWith(c.repo + '/blob/')));
  const changed = repo(p.githubId, 'renamed-board', {default_branch:'master'});
  const active = await build(publicList(changed));
  assert.equal(active.more, undefined);
  assert.equal(active.featured[p.id].url, 'https://github.com/HoodPaul/renamed-board');
  assert.ok(Object.values(active.featured[p.id].links).some(url => url.includes('/renamed-board/blob/master/')));
  const hidden = await build(publicList({...changed,private:true,visibility:'private'}));
  assert.deepEqual(hidden.visible, []);
  assert.deepEqual(hidden.featured, {});
});

test('README title, About text and a local preview on the correct branch', async () => {
  const r = repo(120, 'amiga-addon', {default_branch:'master',description:'A <board> & parts'});
  const md = '# **My board**\n\n![badge](logo.png) ![remote](https://example.org/img.jpg) <img src="img/Top%20side.png">';
  const tree = [photo('logo.png'), photo('img/Top side.png')];
  const result = await build(async path => {
    if (path.startsWith('/users/')) return [...anchors,r];
    if (path.endsWith('/readme')) return {encoding:'base64',content:Buffer.from(md).toString('base64')};
    assert.ok(path.endsWith('/git/trees/master?recursive=1'));
    return {tree};
  });
  const card = result.more.projects[0];
  assert.equal(card.name,'My board');
  assert.equal(card.description, r.description);
  assert.equal(card.picture,'https://raw.githubusercontent.com/HoodPaul/amiga-addon/master/img/Top%20side.png');
  assert.equal(preview([...tree,photo('docs/profile.webp')],md,r),'docs/profile.webp');
  assert.equal(preview([photo('docs/preview.jpg')],md,r),'docs/preview.jpg');
  assert.equal(preview([{...photo('profile.png'),size:8000001},{...photo('cover.jpg'),mode:'120000'}],md,r),undefined);
});

test('errors or incomplete listings must not replace the published data', async () => {
  await assert.rejects(build(async () => []), /Incomplete/);
  await assert.rejects(build(async () => [...anchors,{}]), /Incomplete/);
  await assert.rejects(build(async () => [...anchors,...anchors]), /pagination/);
  await assert.rejects(build(async () => {throw new Error('Network error')}), /Network error/);
});
