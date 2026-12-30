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
.ccard .cc-b{appearance:none!important;-webkit-appearance:none!important;background:#fff!important;color:var(--d)!important;border:1.5px solid var(--d)!important;border-radius:9px!important;padding:7px 14px!important;font:inherit!important;font-weight:600!important;line-height:1.25!important;white-space:normal!important;cursor:pointer!important;margin:0!important;max-width:100%!important}.ccard .cc-b:hover:not(:disabled):not(.cc-on){background:var(--bg)!important}.ccard .cc-b:active:not(:disabled){background:var(--d)!important;color:#fff!important}.ccard .cc-b:disabled{cursor:default!important;opacity:.5!important}.ccard .cc-b.cc-on{background:var(--d)!important;color:#fff!important}
.ccard .cc-i{appearance:none!important;-webkit-appearance:none!important;flex:1 1 140px!important;min-width:0!important;max-width:100%!important;background:#fff!important;color:hsl(220 25% 15%)!important;border:1.5px solid var(--d)!important;border-radius:9px!important;padding:7px 10px!important;font:inherit!important;line-height:1.25!important;margin:0!important}.ccard .cc-i::placeholder{color:hsl(220 12% 45%)!important;opacity:1!important}.ccard .cc-b:focus-visible,.ccard .cc-i:focus-visible{outline:2.5px solid var(--d)!important;outline-offset:2px!important}.ccard .cc-st{font-size:13px!important;font-weight:600!important;color:var(--d)!important;margin:0!important}.ccard .cc-m{flex:1 1 140px!important;background:var(--bg)!important;color:hsl(220 25% 15%)!important;border-radius:8px!important;padding:7px 10px!important;font-size:13px!important;white-space:pre-wrap!important;user-select:all!important;-webkit-user-select:all!important;min-width:0!important;margin:0!important}`;
  function makeStatus() {
    const st = el('div', 'cc-st'), box = el('div', 'cc-m'), cp = el('button', 'cc-b', 'Copy'), out = el('div', 'cc-o');
    out.append(box, cp); cp.type = 'button';
    cp.onclick = () => {
      getSelection().selectAllChildren(box);
      let ok = false; try { ok = document.execCommand('copy'); } catch {}
      cp.textContent = ok ? 'Copied' : 'Now press Ctrl + C';
    };
    st.setAttribute('role', 'status');
    const show = (msg, btn, skip) => {
      const pre = skip ? `${skip} question${skip === 1 ? '' : 's'} left out. ` : '';
      let ok = true;
      try { if (typeof window.sendPrompt !== 'function') throw 0; window.sendPrompt(msg); }
      catch { ok = false; }
      st.textContent = pre + (ok ? "Passed to the chat. The app takes one card at a time. If this isn't in your message box, send what is there first, then press the button here again, or copy this:" : 'Please copy this into the chat:');
      box.textContent = msg; cp.textContent = 'Copy';
      if (st.nextSibling !== out) st.after(out);
      if (ok) { btn.disabled = true; setTimeout(() => { btn.disabled = false; }, 2000); }
    };
    return { st, show, warn: s => { st.textContent = s; out.remove(); } };
  }
  function makeQ(q, opts, multi) {
    const box = el('div', 'cc-q'), inp = el('input', 'cc-i'), other = el('div', 'cc-o');
    box.append(el('div', 'cc-qt', q));
    inp.type = 'text'; inp.placeholder = 'Other: type your answer'; inp.setAttribute('aria-label', 'Other answer: ' + q);
    if (!multi) {
      const { st, show, warn } = makeStatus();
      const send = (raw, btn) => {
        const ans = raw.trim();
        if (!ans) return warn('Type your answer first.');
        show(q + ' ' + ans, btn, 0);
      };
      if (opts.length) {
        const row = el('div', 'cc-bs');
        opts.forEach(o => { const b = el('button', 'cc-b', o); b.type = 'button'; b.onclick = () => send(o, b); row.append(b); });
        box.append(row);
      }
      const go = el('button', 'cc-b', 'Send');
      go.type = 'button'; go.onclick = () => send(inp.value, go);
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (!go.disabled) send(inp.value, go); } };
      other.append(inp, go); box.append(other, st);
      return { el: box };
    }
    let picked = '';
    const btns = [], clear = () => { picked = ''; btns.forEach(b => { b.classList.remove('cc-on'); b.setAttribute('aria-pressed', 'false'); }); };
    if (opts.length) {
      const row = el('div', 'cc-bs');
      opts.forEach(o => {
        const b = el('button', 'cc-b', o); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.onclick = () => { const on = !b.classList.contains('cc-on'); clear(); if (on) { b.classList.add('cc-on'); b.setAttribute('aria-pressed', 'true'); picked = o; inp.value = ''; } };
        btns.push(b); row.append(b);
      });
      box.append(row);
    }
    inp.oninput = clear;
    other.append(inp); box.append(other);
    return { el: box, ans: () => picked || inp.value.trim() };
  }
  function makePanel(b) {
    const p = el('div', b.t === 'g' ? 'cc-p cc-g' : b.t === 'n' ? 'cc-p cc-n' : 'cc-p');
    if (b.col) paint(p, b.col);
    if (b.h) p.append(hd('cc-h', b.h, '3'));
    const multi = b.items.filter(x => x.t === 'q').length > 1;
    const lastQ = multi ? b.items.map(x => x.t).lastIndexOf('q') : -1;
    const qs = [];
    b.items.forEach((x, i) => {
      if (x.t === 'r') { const r = el('div', 'cc-r'); r.append(el('span', 'cc-k', x.k), el('span', 'cc-v', x.v)); p.append(r); }
      else if (x.t === 'q') {
        const q = makeQ(x.q, x.opts, multi);
        p.append(q.el);
        if (multi) qs.push({ q: x.q, ans: q.ans });
        if (i === lastQ) {
          const { st, show, warn } = makeStatus(), row = el('div', 'cc-bs'), go = el('button', 'cc-b', 'Send all answers');
          go.type = 'button';
          go.onclick = () => {
            const lines = [];
            qs.forEach(item => { const a = item.ans(); if (a) lines.push(item.q + ' ' + a); });
            if (!lines.length) return warn('Choose or type an answer first.');
            show(lines.join('\n'), go, qs.length - lines.length);
          };
          row.append(go); p.append(row, st);
        }
      } else p.append(el('p', x.t === 'b' ? 'cc-tx cc-li' : 'cc-tx', x.t === 'b' ? '\u2022 ' + x.s : x.s));
    });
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
