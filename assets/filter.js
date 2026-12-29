(() => {
  const box = document.querySelector('.search');
  const rows = Array.from(document.querySelectorAll('article tbody tr'));
  if (!box || !rows.length) return;
  const input = box.querySelector('input');
  const output = box.querySelector('output');
  const tables = Array.from(document.querySelectorAll('article table'));
  for (const table of tables) {
    const headings = Array.from(table.querySelectorAll('thead th'), th => th.textContent);
    for (const row of table.querySelectorAll('tbody tr')) {
      Array.from(row.cells).forEach((cell, i) => cell.dataset.label = headings[i]);
    }
  }
  const normal = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const index = rows.map(row => normal(row.innerText + ' ' +
    Array.from(row.querySelectorAll('a'), a => {
      const ids = a.href.match(/\d{10,}/g) || [];
      const asin = a.pathname.match(/\/dp\/([a-z0-9]{10})(?:\/|$)/i);
      if (asin) ids.push(asin[1]);
      return [a.hostname, ...ids].join(' ');
    }).join(' ')));
  const update = () => {
    const terms = input.value.trim().split(/\s+/).map(normal).filter(Boolean);
    let hits = 0;
    rows.forEach((row, n) => {
      row.hidden = !terms.every(word => index[n].includes(word));
      if (!row.hidden) hits++;
    });
    for (const table of tables) {
      table.hidden = !table.querySelector('tbody tr:not([hidden])');
      const heading = table.previousElementSibling;
      if (heading?.tagName === 'H2') heading.hidden = table.hidden;
    }
    output.textContent = hits === 0 ? 'No matches' : hits + ' of ' + rows.length;
  };
  box.hidden = false;
  input.addEventListener('input', update);
  update();
})();
