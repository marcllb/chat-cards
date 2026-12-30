(() => {
  const C = { blue: ['hsl(210 75% 26%)', 'hsl(210 65% 90%)'], grey: ['hsl(220 12% 27%)', 'hsl(220 8% 86%)'],
    pink: ['hsl(335 70% 29%)', 'hsl(335 75% 90%)'], red: ['hsl(4 70% 30%)', 'hsl(4 80% 89%)'],
    purple: ['hsl(268 50% 33%)', 'hsl(268 65% 90%)'], green: ['hsl(140 60% 19%)', 'hsl(140 45% 86%)'] };
  const col = k => { const s = String(k || '').trim().toLowerCase(); return Object.prototype.hasOwnProperty.call(C, s) ? C[s] : C.blue; };
  const el = (t, c, s) => { const n = document.createElement(t); if (c) n.className = c; if (s != null) n.textContent = s; return n; };
  const hd = (c, s, l) => { const n = el('div', c, s); n.setAttribute('role', 'heading'); n.setAttribute('aria-level', l); return n; };
  const paint = (n, [d, bg]) => { n.style.setProperty('--d', d); n.style.setProperty('--bg', bg); };
  const CSS = `.ccard,.ccard *{box-sizing:border-box!important}.ccard{background:var(--bg)!important;color:hsl(220 25% 15%)!important;color-scheme:light!important;border-radius:16px!important;padding:14px!important;font:14.5px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;display:flex!important;flex-direction:column!important;gap:8px!important;overflow-wrap:anywhere!important;max-width:100%!important;min-width:0!important;margin:0!important}.ccard .cc-t{font-size:18px!important;font-weight:700!important;line-height:1.35!important;color:var(--d)!important;margin:0!important}.ccard .cc-h{font-size:14.5px!important;font-weight:700!important;line-height:1.4!important;color:var(--d)!important;margin:0!important}
.ccard .cc-p{background:hsl(0 0% 98%)!important;border-radius:10px!important;padding:9px 12px!important;display:flex!important;flex-direction:column!important;gap:8px!important;min-width:0!important}.ccard .cc-g{background:var(--bg)!important}.ccard .cc-n{border:2px solid var(--d)!important}.ccard .cc-gr{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))!important;gap:8px!important;min-width:0!important}
.ccard .cc-tx{margin:0!important;padding:0!important;color:hsl(220 25% 15%)!important;text-align:justify!important;text-align-last:left!important;hyphens:auto!important;-webkit-hyphens:auto!important}.ccard .cc-li{padding-left:14px!important;text-indent:-10px!important}.ccard .cc-r{display:flex!important;justify-content:space-between!important;align-items:baseline!important;flex-wrap:wrap!important;gap:2px 12px!important;min-width:0!important}.ccard .cc-k{font-weight:700!important;color:hsl(220 25% 15%)!important;min-width:0!important}.ccard .cc-v{color:var(--d)!important;text-align:right!important;margin-left:auto!important;min-width:0!important}
.ccard .cc-q{display:flex!important;flex-direction:column!important;gap:6px!important;min-width:0!important}.ccard .cc-q+.cc-q{padding-top:8px!important;border-top:1px solid hsl(220 15% 88%)!important}.ccard .cc-qt{font-weight:600!important;color:hsl(220 25% 15%)!important;margin:0!important}.ccard .cc-bs,.ccard .cc-o{display:flex!important;flex-wrap:wrap!important;gap:6px!important;min-width:0!important}
.ccard .cc-b{appearance:none!important;-webkit-appearance:none!important;background:#fff!important;color:var(--d)!important;border:1.5px solid var(--d)!important;border-radius:9px!important;padding:7px 14px!important;font:inherit!important;font-weight:600!important;line-height:1.25!important;white-space:normal!important;cursor:pointer!important;margin:0!important;max-width:100%!important}.ccard .cc-b:hover:not(:disabled){background:var(--bg)!important}.ccard .cc-b:active:not(:disabled){background:var(--d)!important;color:#fff!important}.ccard .cc-b:disabled:not(.cc-on){cursor:default!important;opacity:.5!important}.ccard .cc-b.cc-on{background:var(--d)!important;color:#fff!important;cursor:default!important;opacity:1!important}
.ccard .cc-i{appearance:none!important;-webkit-appearance:none!important;flex:1 1 140px!important;min-width:0!important;max-width:100%!important;background:#fff!important;color:hsl(220 25% 15%)!important;border:1.5px solid var(--d)!important;border-radius:9px!important;padding:7px 10px!important;font:inherit!important;line-height:1.25!important;margin:0!important}.ccard .cc-i::placeholder{color:hsl(220 12% 45%)!important;opacity:1!important}.ccard .cc-i:disabled{opacity:.6!important;cursor:default!important}.ccard .cc-b:focus-visible,.ccard .cc-i:focus-visible{outline:2.5px solid var(--d)!important;outline-offset:2px!important}.ccard .cc-st{font-size:13px!important;font-weight:600!important;color:var(--d)!important;margin:0!important}`;
  function makeQ(q, opts) {
    const box = el('div', 'cc-q'), st = el('div', 'cc-st'), ctrls = [];
    st.setAttribute('role', 'status');
    box.append(el('div', 'cc-qt', q));
    const send = (raw, btn) => {
      const ans = raw.trim();
      if (!ans) return void (st.textContent = 'Type your answer first.');
      const msg = q + ' ' + ans;
      try { if (typeof window.sendPrompt !== 'function') throw 0; window.sendPrompt(msg); }
      catch { return void (st.textContent = 'Please type this in the chat: ' + msg); }
      btn.classList.add('cc-on'); btn.setAttribute('aria-pressed', 'true');
      ctrls.forEach(c => { c.disabled = true; });
      st.textContent = 'Sent: ' + ans;
    };
    if (opts.length) {
      const row = el('div', 'cc-bs');
      opts.forEach(o => { const b = el('button', 'cc-b', o); b.type = 'button'; b.onclick = () => send(o, b); ctrls.push(b); row.append(b); });
      box.append(row);
    }
    const other = el('div', 'cc-o'), inp = el('input', 'cc-i'), go = el('button', 'cc-b', 'Send');
    inp.type = 'text'; inp.placeholder = 'Other: type your answer'; inp.setAttribute('aria-label', 'Other answer: ' + q);
    go.type = 'button'; go.onclick = () => send(inp.value, go);
    inp.onkeydown = e => { if (e.key === 'Enter' && !inp.disabled) { e.preventDefault(); send(inp.value, go); } };
    ctrls.push(inp, go); other.append(inp, go); box.append(other, st);
    return box;
  }
  function makePanel(b) {
    const p = el('div', b.t === 'g' ? 'cc-p cc-g' : b.t === 'n' ? 'cc-p cc-n' : 'cc-p');
    if (b.col) paint(p, b.col);
    if (b.h) p.append(hd('cc-h', b.h, '3'));
    for (const x of b.items) {
      if (x.t === 'r') { const r = el('div', 'cc-r'); r.append(el('span', 'cc-k', x.k), el('span', 'cc-v', x.v)); p.append(r); }
      else if (x.t === 'q') p.append(makeQ(x.q, x.opts));
      else p.append(el('p', x.t === 'b' ? 'cc-tx cc-li' : 'cc-tx', x.t === 'b' ? '\u2022 ' + x.s : x.s));
    }
    return p;
  }
  function render(ta) {
    const lines = ta.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const card = el('div', 'ccard'); card.lang = 'en'; paint(card, col(ta.getAttribute('data-card')));
    if (lines.length) card.append(hd('cc-t', lines.shift(), '2'));
    const blocks = [], needs = { t: 'n', h: 'Needs you', items: [] };
    let cur = null, grid = null, m;
    const push = item => { if (!cur) blocks.push(cur = { t: 's', items: [] }); cur.items.push(item); };
    for (const line of lines) {
      if ((m = line.match(/^#\s+(.+)/))) {
        const h = m[1].trim();
        if (h.replace(/\s+/g, ' ').toLowerCase() === 'needs you') cur = needs;
        else blocks.push(cur = { t: 's', h, items: [] });
      } else if ((m = line.match(/^@(\S+)\s+(.+)/))) blocks.push(cur = { t: 'g', col: col(m[1]), h: m[2].trim(), items: [] });
      else if ((m = line.match(/^\?\s+(.+)/))) {
        const [q, ...opts] = m[1].split('|').map(s => s.trim());
        if (q) needs.items.push({ t: 'q', q, opts: opts.filter(Boolean) });
      } else if ((m = line.match(/^-\s+(.+)/))) {
        const i = m[1].indexOf('|');
        push(i < 0 ? { t: 'b', s: m[1] } : { t: 'r', k: m[1].slice(0, i).trim(), v: m[1].slice(i + 1).trim() });
      } else push({ t: 'p', s: line });
    }
    for (const b of blocks) {
      if (!b.items.length) continue;
      if (b.t === 'g') { if (!grid) card.append(grid = el('div', 'cc-gr')); grid.append(makePanel(b)); }
      else { grid = null; card.append(makePanel(b)); }
    }
    if (!needs.items.length) needs.items.push({ t: 'p', s: 'Nothing.' });
    card.append(makePanel(needs));
    ta.replaceWith(card);
  }
  function run() {
    const tas = document.querySelectorAll('textarea[data-card]');
    if (!tas.length) return;
    if (!document.getElementById('ccard-css')) { const s = el('style', '', CSS); s.id = 'ccard-css'; (document.head || document.documentElement).append(s); }
    tas.forEach(render);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run, { once: true }) : run();
})();
