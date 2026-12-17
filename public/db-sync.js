// Keeps this device's localStorage in step with the Neon database (through /api/sync).
// The app still works offline: changes wait in an outbox and are sent when the net is back.
(function () {
  if (!/^https?:/.test(location.protocol)) return;
  const LS = localStorage, rawSet = Storage.prototype.setItem, rawDel = Storage.prototype.removeItem;
  const set = (k, v) => rawSet.call(LS, k, v);
  const parse = (v, d) => { try { return v == null ? d : JSON.parse(v) ?? d; } catch (e) { return d; } };

  // key -> [collection, type, sort direction, can single records be deleted?]
  const MAP = {
    rb_orders: ['orders', 'list', -1, false], rb_products: ['products', 'list', 1, true],
    rb_coupons: ['coupons', 'list', 1, true], rb_expenses: ['expenses', 'list', -1, true],
    rb_fixed: ['fixed', 'list', 1, true], rb_vendors: ['vendors', 'list', 1, true],
    rb_broadcasts: ['broadcasts', 'list', -1, false], rb_audit: ['audit', 'list', -1, false],
    rb_optout: ['optout', 'set', 1, true], rb_drawer: ['drawer', 'obj', 1, true],
    rb_settings: ['settings', 'obj', 1, true]
  };
  const SCALARS = ['rb_order', 'rb_menu_v', 'rb_fb', 'cc_pin', 'cc_rec'];
  const KEY_OF = Object.fromEntries(Object.entries(MAP).map(([k, m]) => [m[0], k]));

  const idOf = (key, x) => key === 'rb_audit' ? JSON.stringify([x.ts, x.who, x.action, x.detail])
    : key === 'rb_optout' ? String(x) : String(x.id);
  // turn a stored string into {id: value}
  function records(key, str) {
    const type = MAP[key][1], v = parse(str, type === 'obj' ? {} : []);
    return type === 'obj' ? { ...v } : Object.fromEntries(v.map(x => [idOf(key, x), x]));
  }

  const connected = () => !!LS.getItem('cc_sync_key');
  const outbox = () => parse(LS.getItem('cc_outbox'), []);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
  function queue(ops) {
    if (!ops.length) return;
    set('cc_outbox', JSON.stringify(outbox().concat(ops.map(o => ({ ...o, u: uid() })))));
    schedule(300);
  }

  // ---- watch every save the app makes ----
  Storage.prototype.setItem = function (key, value) {
    if (this !== LS) return rawSet.call(this, key, value);
    const old = LS.getItem(key);
    rawSet.call(this, key, value);
    value = String(value);
    if (!connected() || old === value) return;
    if (SCALARS.includes(key)) return queue([{ c: 'meta', id: key, d: value }]);
    if (!MAP[key]) return;
    const [c, , , canDelete] = MAP[key], a = records(key, old), b = records(key, value), ops = [];
    for (const id in b) if (JSON.stringify(a[id]) !== JSON.stringify(b[id])) ops.push({ c, id, d: b[id] });
    if (canDelete) for (const id in a) if (!(id in b)) ops.push({ c, id, del: 1 });
    queue(ops);
  };
  Storage.prototype.removeItem = function (key) {
    rawDel.call(this, key);
    if (this !== LS || !connected()) return;
    if (MAP[key]) queue([{ c: MAP[key][0], clear: 1 }]);
    else if (SCALARS.includes(key)) queue([{ c: 'meta', id: key, del: 1 }]);
  };

  async function api(method, key, path, body) {
    const r = await fetch('/api/sync' + path, {
      method, headers: { 'x-sync-key': key, 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body)
    });
    if (!r.ok) throw Object.assign(new Error('sync ' + r.status), { status: r.status });
    return r.json();
  }
  async function pull(key, since) {
    let all = [], rows;
    do {
      rows = (await api('GET', key, '?since=' + since)).rows;
      all = all.concat(rows);
      if (rows.length) since = Number(rows[rows.length - 1].rev);
    } while (rows.length === 1000);
    return { rows: all, rev: since };
  }

  // ---- write database changes into localStorage and tell the page ----
  function apply(rows) {
    const pending = outbox(), busy = new Set(pending.map(o => o.c + '|' + (o.clear ? '*' : o.id)));
    const byKey = {};
    for (const r of rows) {
      if (busy.has(r.coll + '|' + r.id) || busy.has(r.coll + '|*')) continue; // our newer change wins
      const k = r.coll === 'meta' ? r.id : KEY_OF[r.coll];
      if (k) (byKey[k] ||= []).push(r);
    }
    for (const [k, list] of Object.entries(byKey)) {
      const old = LS.getItem(k);
      let next;
      if (SCALARS.includes(k)) next = list[list.length - 1].deleted ? null : list[list.length - 1].data;
      else {
        const [, type, dir] = MAP[k], map = records(k, old);
        for (const r of list) { if (r.deleted) delete map[r.id]; else map[r.id] = r.data; }
        if (type === 'obj') next = JSON.stringify(map);
        else {
          let arr = Object.values(map);
          if (type === 'list') arr.sort((x, y) => dir * ((x.id ?? x.ts) - (y.id ?? y.ts)));
          if (k === 'rb_audit') arr = arr.slice(0, 500);
          next = JSON.stringify(arr);
        }
      }
      if (next === old) continue;
      if (next == null) rawDel.call(LS, k); else set(k, next);
      dispatchEvent(new StorageEvent('storage', { key: k, newValue: next }));
    }
  }

  let timer, running = false;
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(run, ms); }
  async function cycle() {
    const key = LS.getItem('cc_sync_key');
    if (!key) return;
    let ops;
    while ((ops = outbox().slice(0, 200)).length) {
      await api('POST', key, '', { ops });
      const sent = new Set(ops.map(o => o.u));
      set('cc_outbox', JSON.stringify(outbox().filter(o => !sent.has(o.u))));
    }
    // admin page: do not change data under someone who is typing
    if (/admin/.test(location.pathname) && document.activeElement?.matches('input,textarea,select')) return;
    const { rows, rev } = await pull(key, Number(LS.getItem('cc_sync_rev')) || 0);
    apply(rows);
    set('cc_sync_rev', rev);
  }
  async function run() {
    if (running) return schedule(500);
    running = true;
    try {
      if (navigator.locks) await navigator.locks.request('cc-sync', cycle); else await cycle();
      if (connected()) badge('');
    } catch (e) {
      if (e.status === 401) { rawDel.call(LS, 'cc_sync_key'); askLogin('Your session has ended. Please sign in again.'); }
      else badge('⚠ Sync paused · Changes pending: ' + outbox().length);
    }
    running = false;
    if (!connected()) return;
    schedule(document.hidden ? 60000 : 8000); // gentler polling keeps the free Neon database able to sleep
  }

  // ---- first time on a device: database wins, anything only on this device is uploaded ----
  async function connect(key) {
    const { rows, rev } = await pull(key, 0);
    const seen = new Set(rows.map(r => r.coll + '|' + r.id)), ops = [];
    for (const [k, [c]] of Object.entries(MAP))
      for (const [id, d] of Object.entries(records(k, LS.getItem(k))))
        if (!seen.has(c + '|' + id)) ops.push({ c, id, d });
    for (const k of SCALARS)
      if (LS.getItem(k) != null && !seen.has('meta|' + k)) ops.push({ c: 'meta', id: k, d: LS.getItem(k) });
    for (let i = 0; i < ops.length; i += 200) await api('POST', key, '', { ops: ops.slice(i, i + 200) });
    apply(rows);
    set('cc_sync_rev', rev);
    set('cc_sync_key', key);
  }

  function badge(text) {
    let b = document.getElementById('syncBadge');
    if (!text) return b && b.remove();
    if (!b) {
      b = document.body.appendChild(document.createElement('div'));
      b.id = 'syncBadge';
      b.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:9998;background:#8a1426;color:#fff;padding:6px 10px;border-radius:8px;font:12px sans-serif';
    }
    b.textContent = text;
  }
  // Sirf admin page par login popup. Bill desk / kitchen par kabhi popup nahi, bas neeche chhota button.
  function askLogin(msg) {
    if (document.getElementById('gate')) return connectBox(msg);
    badge('⚠ Not synced · Tap to sign in');
    const b = document.getElementById('syncBadge');
    b.style.cursor = 'pointer';
    b.onclick = () => connectBox(msg);
  }
  function connectBox(msg) {
    if (document.getElementById('syncBox')) return;
    const d = document.body.appendChild(document.createElement('dialog'));
    d.id = 'syncBox';
    d.style.cssText = 'border:1px solid var(--line,#ecdfc4);border-radius:14px;padding:22px;width:min(340px,90vw);background:var(--card,#fffdf7);color:var(--ink,#2b1a14);font:15px/1.45 system-ui,sans-serif';
    const field = 'display:block;width:100%;box-sizing:border-box;padding:11px 12px;font-size:16px;margin:0 0 10px;border-radius:10px;border:1px solid var(--mut,#7d6a5e);background:var(--card,#fffdf7);color:var(--ink,#2b1a14)';
    const btn = 'padding:11px 18px;min-height:44px;border-radius:10px;font-weight:700;cursor:pointer;border:1px solid #8a1426;';
    d.innerHTML = '<b style="font-size:18px">Sign in</b><p id="syncMsg"></p>' +
      '<input id="syncUser" placeholder="Username" aria-label="Username" autocomplete="username" autocapitalize="none" style="' + field + '">' +
      '<input id="syncKey" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" style="' + field + '">' +
      '<div style="display:flex;gap:10px;margin-top:6px"><button id="syncGo" type="button" style="' + btn + 'background:#8a1426;color:#fff7e6">Sign in</button>' +
      '<button id="syncSkip" type="button" style="' + btn + 'background:transparent;color:var(--ink,#2b1a14)">Not now</button></div>';
    const $ = id => d.querySelector('#' + id);
    $('syncMsg').textContent = msg || 'Sign in once to sync this device.';
    $('syncGo').onclick = async () => {
      $('syncMsg').textContent = 'Signing in…';
      try { const text = $('syncUser').value.trim().toLowerCase() + ':' + $('syncKey').value;
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        await connect([...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join(''));
        location.reload(); }
      catch (e) {
        $('syncMsg').textContent = e.status === 401 ? 'Incorrect username or password.'
          : e.status === 503 ? 'The server is not configured. Set DATABASE_URL, ADMIN_USER and ADMIN_PASS in Vercel.' : 'Could not connect. Check the internet connection and server setup.';
      }
    };
    $('syncKey').onkeydown = e => { if (e.key === 'Enter') $('syncGo').click(); };
    $('syncSkip').onclick = () => d.remove();
    d.showModal();
  }

  addEventListener('online', () => schedule(0));
  // Admin > Settings ke QR / link se device jodna: kuch type nahi karna padta.
  async function pair(key) {
    history.replaceState(null, '', location.pathname + location.search); // key address bar mein na rahe
    badge('Connecting this device…');
    try { await connect(key); location.reload(); }
    catch (e) { badge(''); askLogin(e.status === 401 ? 'This setup link has expired. Create a new one in Admin → Settings.' : 'Could not connect. Check the internet and open the setup link again.'); }
  }
  const pairKey = () => (location.hash.match(/^#pair=([0-9a-f]{64})$/) || [])[1];
  addEventListener('hashchange', () => { if (pairKey()) pair(pairKey()); });
  addEventListener('load', () => { if (pairKey()) pair(pairKey()); else if (connected()) run(); else askLogin(); });
})();
