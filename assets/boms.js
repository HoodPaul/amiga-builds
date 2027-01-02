'use strict';
(() => {
  const id = name => document.getElementById(name);
  const index = id('bom-index'), detail = id('bom-detail'), back = id('back-boms');
  const home = back.href, initialTitle = document.title;
  const catalogue = new Map(Array.from(index.querySelectorAll('[data-board]'), el => [el.dataset.board, el]));
  const search = id('bom-filter'), select = id('bom-view');
  const tbody = id('bom-lines'), exports = id('bom-export');
  let generation = 0, lines = [];

  function element(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  // Index compact designator ranges so a search for CN603 also finds CN601–CN605.
  function referenceIndex(ref) {
    return ref.replace(/\b([A-Z]+)(\d+)[–-]\1(\d+)\b/g, (all, prefix, from, to) => {
      const count = Number(to) - Number(from) + 1;
      if (count < 2 || count > 500) return all;
      return Array.from({length:count}, (_,i) => prefix + (Number(from) + i)).join(' ');
    });
  }

  // Quoted CSV, including escaped quotes and commas in manufacturer part numbers.
  function parseCSV(input) {
    const rows = [];
    let row = [], field = '', quoted = false;
    const text = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') + '\n';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === '"') {
        if (quoted && text[i + 1] === '"') { field += '"'; i++; }
        else quoted = !quoted;
      } else if (!quoted && (ch === ',' || ch === '\n')) {
        row.push(field);
        field = '';
        if (ch === '\n') {
          if (row.length > 1 || row[0]) rows.push(row);
          row = [];
        }
      } else field += ch;
    }
    const header = rows.shift();
    if (quoted || !header || header.length !== 16 || header[3] !== 'References' ||
        header[15] !== 'Supplier CSV' || !rows.length || rows.some(row => row.length !== header.length)) {
      throw new Error('Unexpected parts list');
    }
    return rows.map(row => {
      const [board, rev, stage, ref, qty, description, maker, mpn, supplier, sku, gbp, basis, state, note, url, include] = row;
      if (!/^\d+$/.test(qty) || (gbp && !/^\d+(\.\d+)?$/.test(gbp)) ||
          !['Yes','No'].includes(include) || (include === 'Yes' && (state !== 'Listed' ||
          !Number(qty) || !supplier || !mpn || !sku || /^[=+@-]/.test(sku)))) throw new Error('Invalid row');
      return {ref, qty:Number(qty), description, maker, mpn, supplier, sku, gbp, basis, state, note, url,
        include:include === 'Yes', search:(row.slice(3,14).join(' ') + ' ' + referenceIndex(ref)).toLowerCase()};
    });
  }

  function baskets(rows) {
    const files = new Map();
    for (const r of rows) {
      if (!r.include) continue;
      if (!files.has(r.supplier)) files.set(r.supplier, new Map());
      const file = files.get(r.supplier);
      const prev = file.get(r.sku);
      if (prev && r.mpn !== prev.mpn) throw new Error('Conflicting manufacturer codes');
      file.set(r.sku, {mpn:r.mpn, qty:(prev ? prev.qty : 0) + r.qty});
    }
    return files;
  }

  function orderCSV(file, count) {
    const rows = [['Part Number', 'Quantity']];
    file.forEach((item, sku) => rows.push([sku, item.qty * count]));
    return rows.map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(',')).join('\r\n') + '\r\n';
  }

  function showDownloads(key, rows, boards = '1') {
    const files = baskets(rows);
    const priced = rows.filter(r => r.gbp).length;
    const included = rows.filter(r => r.include).length;
    const summary = rows.length + ' rows · ' + priced + ' with UK prices · ' + included + ' in supplier files';
    exports.append(element('p', summary));
    const pricedRows = rows.filter(r => r.include && r.gbp && !r.basis.startsWith('Other order'));
    if (pricedRows.length) {
      const amount = pricedRows.reduce((sum, r) => sum + r.qty * Number(r.gbp), 0);
      exports.append(element('p', 'One board at recorded rates · £' + amount.toFixed(amount < 1 ? 4 : 2) +
        ' ex VAT for ' + pricedRows.length + ' of ' + included + ' supplier rows. Excludes all other items and delivery.'));
    }
    if (!files.size) {
      exports.append(element('p', 'Reference only. No supplier file is available for this board. Check the notes in the full CSV.'));
      return;
    }
    exports.append(element('p', 'Supplier CSVs include only the rows marked “In supplier file”. They use exact stock codes and combine repeated parts. Review the remaining rows separately. Filters change the table only.'));
    const actions = element('div', '', 'bom-actions');
    const label = element('label', 'Boards');
    const count = document.createElement('input');
    count.type = 'number';
    count.min = '1';
    count.value = boards;
    count.step = '1';
    count.max = '999';
    count.required = true;
    label.append(count);
    actions.append(label);
    files.forEach((file, vendor) => {
      const button = element('button', vendor + ' CSV · ' + file.size + (file.size === 1 ? ' code ↓' : ' codes ↓'));
      button.type = 'button';
      button.addEventListener('click', () => {
        if (!count.reportValidity()) return;
        const n = count.valueAsNumber;
        const csv = orderCSV(file, n);
        const link = document.createElement('a');
        link.download = key + '-' + vendor.toLowerCase() + '-' + n + 'x.csv';
        link.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      });
      actions.append(button);
    });
    exports.append(actions, element('p', 'The board count scales supplier files only. Check pack sizes, minimums and stock before paying. Import part numbers as text to keep leading zeroes.', 'bom-note'));
  }

  function render(r) {
    const tr = document.createElement('tr');
    const cell = (name, text) => {
      const td = element('td', text);
      td.dataset.label = name;
      tr.append(td);
      return td;
    };
    const ref = cell('Quantity', String(r.qty));
    ref.append(element('small', r.ref));
    const part = cell('Part', r.description);
    if (r.maker) part.append(element('small', r.maker));
    if (r.mpn) part.append(element('br',''), element('code', r.mpn));
    const source = cell('Source', '');
    const label = [r.supplier, r.sku].filter(Boolean).join(' · ');
    if (/^https:\/\//.test(r.url)) {
      const link = element('a', label || 'Reference ↗');
      link.href = r.url;
      source.append(link);
    } else source.append(label || '—');
    if (r.gbp) {
      const digits = Math.max(2, (r.gbp.split('.')[1] || '').length);
      source.append(element('br',''), element('strong', '£' + Number(r.gbp).toFixed(digits)), element('small', r.basis));
    }
    if (r.other) {
      const other = r.other;
      const alt = element('small', 'Also available from ');
      const link = element('a', other.supplier + ' · ' + other.sku);
      link.href = other.url;
      alt.append(link);
      if (other.mpn !== r.mpn) alt.append(' (' + other.mpn + ')');
      if (other.gbp) alt.append(' · £' + other.gbp + ' each, ' + other.basis);
      source.append(alt);
    }
    const status = cell('Order', '');
    status.append(element('strong', r.include ? 'In supplier file' : r.state, r.include ? 'ready' : 'hold'));
    if (r.note) status.append(element('small', r.note));
    return tr;
  }

  function filter() {
    const term = search.value.trim().toLowerCase();
    const tests = {all:()=>true, optional:r=>r.state === 'Optional', check:r=>r.state === 'Check', yes:r=>r.include, no:r=>!r.include, priced:r=>r.gbp};
    let visible = 0;
    for (const r of lines) {
      const show = r.search.includes(term) && tests[select.value](r);
      r.node.hidden = !show;
      if (show) visible++;
    }
    id('bom-count').textContent = visible + ' of ' + lines.length;
    id('bom-empty').hidden = visible > 0;
  }

  // A sourcing alternative replaces the supplier of one fitted row. It adds no parts.
  function sourceChoices(parts) {
    const base = parts.filter(r => r.state !== 'Alternative supplier');
    const options = parts.filter(r => r.state === 'Alternative supplier');
    const refs = options.map(r => r.ref);
    if (!refs.length || new Set(refs).size !== refs.length) throw new Error('Missing or duplicate option');
    const matches = new Map();
    for (const alt of options) {
      const originals = base.filter(r => r.ref === alt.ref && r.include);
      if (originals.length !== 1 || alt.include || alt.qty || !alt.mpn || !alt.sku ||
          !alt.supplier || /^[=+@-]/.test(alt.sku) || !/^https:\/\//.test(alt.url)) {
        throw new Error('Invalid alternative supplier');
      }
      matches.set(originals[0], alt);
    }
    const vendors = Array.from(matches.keys(), r => r.supplier);
    if (new Set(vendors).size !== 1 || options.some(r => r.supplier !== options[0].supplier)) {
      throw new Error('Inconsistent supplier pair');
    }
    const choose = alternate => base.map(r => {
      const alt = matches.get(r);
      if (!alt) return r;
      const choice = alternate ? alt : r;
      return {...choice, other:alternate ? r : alt, qty:r.qty, include:true, state:r.state,
        note:r.note, search:r.search + ' ' + alt.search};
    });
    return {refs, vendors:[vendors[0], options[0].supplier], choose};
  }

  function displayParts(key, parts) {
    const boards = exports.querySelector('input')?.value || '1';
    exports.replaceChildren();
    tbody.replaceChildren();
    showDownloads(key, parts, boards);
    lines = parts;
    for (const r of lines) {
      r.node = render(r);
      tbody.append(r.node);
    }
    filter();
  }

  const sourcing = id('bom-sourcing');
  function showChoices(key, parts) {
    const choices = sourceChoices(parts);
    const label = element('label', 'Supplier for ' + choices.refs.join(', ') + ' ');
    const picker = document.createElement('select');
    for (const vendor of choices.vendors) picker.append(element('option', vendor));
    label.append(picker);
    picker.addEventListener('change', () => displayParts(key, choices.choose(picker.selectedIndex === 1)));
    sourcing.append(label, element('p', 'Your choice updates the supplier downloads. The full CSV lists both sources. Optional parts have zero quantity and stay out of all supplier downloads.', 'bom-note'));
    sourcing.hidden = false;
    displayParts(key, choices.choose(false));
  }

  async function openBoard() {
    const current = ++generation;
    const key = location.hash.slice(1);
    const entry = catalogue.get(key);
    index.hidden = !!entry;
    detail.hidden = !entry;
    back.href = entry ? '#all' : home;
    back.textContent = entry ? '← All bills of materials' : '← All machines';
    document.title = initialTitle;
    if (!entry) {
      if (key === 'all') window.scrollTo(0,0);
      return;
    }
    const title = entry.querySelector('.bom-name').textContent;
    const rev = entry.querySelector('.bom-rev').textContent;
    id('bom-stage').textContent = rev + ' / ' + entry.querySelector('.bom-stage').textContent;
    id('bom-title').textContent = title;
    document.title = title + ' · ' + rev + ' · Amiga BOMs';
    id('bom-summary').replaceChildren(...Array.from(entry.querySelector('.bom-meta').children, el => el.cloneNode(true)));
    const link = id('bom-csv');
    link.textContent = entry.querySelector('.bom-file').firstChild.textContent.trim() + ' · one board ↓';
    link.href = entry.querySelector('.bom-file').href;
    exports.replaceChildren();
    tbody.replaceChildren();
    lines = [];
    sourcing.replaceChildren();
    sourcing.hidden = true;
    search.value = '';
    select.value = 'all';
    id('bom-ready').hidden = true;
    const loading = id('bom-loading');
    loading.hidden = false;
    loading.textContent = 'Loading the parts list…';
    window.scrollTo(0,0);
    id('bom-title').focus({preventScroll:true});
    try {
      const response = await fetch(link.href, {cache:'no-cache'});
      if (!response.ok) throw new Error('CSV unavailable');
      const parts = parseCSV(await response.text());
      if (current !== generation) return;
      select.querySelector('option[value="optional"]').hidden = !parts.some(r => r.state === 'Optional');
      if (entry.dataset.supplierChoice === 'true') showChoices(key, parts);
      else displayParts(key, parts);
      id('bom-ready').hidden = false;
      loading.hidden = true;
    } catch (e) {
      if (current !== generation) return;
      exports.replaceChildren();
      loading.textContent = 'Unable to display this list. Use the full CSV above or reload the page.';
    }
  }
  search.addEventListener('input', filter);
  select.addEventListener('change', filter);
  // The fragment selects the board. In-page shortcuts must preserve it and the filters.
  for (const link of document.querySelectorAll('a[href="#top"], a[href="#main"]')) {
    link.addEventListener('click', event => {
      if (detail.hidden || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      id('bom-title').focus({preventScroll:true});
      if (link.hash === '#top') window.scrollTo(0,0);
      else id('main').scrollIntoView();
    });
  }
  window.addEventListener('hashchange', openBoard);
  openBoard();
})();
