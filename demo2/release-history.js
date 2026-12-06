(() => {
  'use strict';

  let nextId = 0;
  const item = (tag, text) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const cleanVersion = version => typeof version === 'string' ? version.trim().replace(/^v(?=\d)/i, '') : '';

  window.strideMountReleaseHistory = function (dialog) {
    const close = dialog.querySelector('button');
    if (!close || dialog.querySelector('.stride-release-history')) return;
    dialog.classList.add('stride-about-dialog');

    const toggle = item('button', 'Historique des versions');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');

    const region = item('section');
    region.className = 'stride-release-history';
    region.id = 'stride-release-history-' + (++nextId);
    region.hidden = true;
    region.setAttribute('aria-label', 'Historique des versions');
    toggle.setAttribute('aria-controls', region.id);
    close.before(toggle, region);

    let loaded = false;
    let loading = false;
    toggle.addEventListener('click', () => {
      region.hidden = !region.hidden;
      toggle.setAttribute('aria-expanded', String(!region.hidden));
      if (!region.hidden && !loaded && !loading) readHistory();
    });

    async function readHistory() {
      loading = true;
      const status = item('p', 'Chargement de l’historique…');
      status.setAttribute('role', 'status');
      region.replaceChildren(status);
      try {
        const response = await fetch('./release-history.json', { mode: 'same-origin' });
        if (!response.ok) throw new Error('Historique indisponible');
        const history = await response.json();
        const current = cleanVersion(history?.currentVersion);
        const entries = Array.isArray(history?.entries) ? history.entries.filter(entry =>
          cleanVersion(entry?.version) && Array.isArray(entry?.summary) &&
          entry.summary.length && entry.summary.every(line => typeof line === 'string')) : [];
        const currentEntry = entries.find(entry => cleanVersion(entry.version) === current);
        if (!current || !currentEntry) throw new Error('Historique incomplet');

        const details = [currentEntry, ...entries.filter(entry => cleanVersion(entry.version) !== current)]
          .map((entry, index) => {
            const heading = item('summary', 'V' + cleanVersion(entry.version) +
              (index === 0 ? ' · Version actuelle' : ''));
            const record = item('details');
            record.open = index === 0;
            record.append(heading);
            if (typeof entry.status === 'string' && entry.status.trim()) record.append(item('p', entry.status));
            const list = item('ul');
            entry.summary.forEach(line => list.append(item('li', line)));
            record.append(list);
            return record;
          });
        const prototypes = Array.isArray(history?.prototypes) ? history.prototypes.filter(entry =>
          typeof entry?.label === 'string' && /^V[1-9]$/.test(entry.label) &&
          Array.isArray(entry.summary) && entry.summary.length &&
          entry.summary.every(line => typeof line === 'string')) : [];
        if (prototypes.length) {
          const firstDemos = item('details');
          firstDemos.append(item('summary', 'Premières démos · V1 à V9'));
          firstDemos.append(item('p', 'Ancienne numérotation de Coach Pessac, avant la V0.9.0. Ce ne sont pas des versions officielles de STRIDE.'));
          for (const entry of prototypes) {
            firstDemos.append(item('h4', 'Démo ' + entry.label));
            const list = item('ul');
            entry.summary.forEach(line => list.append(item('li', line)));
            firstDemos.append(list);
          }
          details.splice(1, 0, firstDemos);
        }
        if (typeof history.archiveNote === 'string' && history.archiveNote.trim()) {
          details.push(item('p', history.archiveNote));
        }
        region.replaceChildren(...details);
        loaded = true;
      } catch (_) {
        status.textContent = 'L’historique n’est pas disponible pour le moment.';
        const retry = item('button', 'Réessayer');
        retry.type = 'button';
        retry.addEventListener('click', () => { if (!loading) readHistory(); });
        region.append(retry);
      } finally {
        loading = false;
      }
    }
  };
})();
