// Rede da TV. createNet() -> { on, send(pid,d), broadcast(d), kick(pid), room, players }
// eventos: 'room' {code,urls,qr,qrs} | 'join' {pid,name,re} | 'leave' {pid} | 'conn' {pid,on} | 'msg' (pid,d) | 'status' {online}
// Garante para a engine: 'in' velho ou repetido é descartado; d.i só cresce, mesmo se o celular recarregar.
export function createNet() {
  const L = {}, P = new Map(); // pid -> { pc, rel, n, raw, acc, state }
  const emit = (ev, ...a) => (L[ev] || []).forEach(f => { try { f(...a); } catch (e) { console.error(e); } });
  const store = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  let ws = null, wait = 400, lastState = null, beat = 0;
  const raw = o => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
  const net = {
    room: null, players: P,
    on(ev, fn) { (L[ev] = L[ev] || []).push(fn); return net; },
    send(pid, d) {
      const p = P.get(pid);
      if (d && d.k === 'state' && p) p.state = d;
      if (p && p.rel && p.rel.readyState === 'open' && (d.k === 'hud' || d.k === 'fx')) { try { p.rel.send(JSON.stringify(d)); return; } catch (e) {} }
      raw({ t: 'm', pid, d });
    },
    broadcast(d) {
      if (d && d.k === 'state') { lastState = d; P.forEach(p => { p.state = null; }); }
      if (d.k === 'hud' || d.k === 'fx') P.forEach((p, pid) => net.send(pid, d)); else raw({ t: 'm', pid: null, d });
    },
    kick(pid) { raw({ t: 'kick', pid }); },
  };
  function closeRtc(p) { const pc = p.pc; p.pc = p.rel = null; if (pc) { try { pc.close(); } catch (e) {} } }
  function gotData(pid, d) {
    const p = P.get(pid); if (!p || !d || typeof d !== 'object') return;
    if (d.k === 'rtc') return void rtc(pid, p, d);
    if (d.k === 'in') {
      if (!(d.n > p.n)) return;
      p.n = d.n;
      const i = d.i | 0;
      if (p.raw !== null && i > p.raw) p.acc += i - p.raw;
      p.raw = i;
      const x = d.x | 0; if (p.rawX !== null && x > p.rawX) p.accX += x - p.rawX; p.rawX = x; // nitro: mesma proteção do item
      const s = +d.s; 
      d = { k: 'in', s: s === s ? Math.max(-1, Math.min(1, s)) : 0, d: d.d ? 1 : 0, b: d.b ? 1 : 0, i: p.acc, x: p.accX, a: d.a === undefined || d.a ? 1 : 0, n: d.n };
    }
    emit('msg', pid, d);
  }
  async function rtc(pid, p, d) {
    if (typeof RTCPeerConnection === 'undefined') return;
    try {
      if (d.offer) {
        closeRtc(p); p.ice = [];
        const pc = p.pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
        pc.onicecandidate = e => { if (e.candidate && p.pc === pc) raw({ t: 'm', pid, d: { k: 'rtc', id: d.id, ice: e.candidate.toJSON() } }); };
        pc.ondatachannel = e => {
          const ch = e.channel;
          ch.onmessage = ev => { if (p.pc === pc) { let o; try { o = JSON.parse(ev.data); } catch (x) { return; } gotData(pid, o); } };
          if (ch.label === 'rel') { p.rel = ch; ch.onclose = () => { if (p.rel === ch) p.rel = null; }; }
        };
        await pc.setRemoteDescription({ type: 'offer', sdp: d.offer });
        await pc.setLocalDescription(await pc.createAnswer());
        if (p.pc !== pc) return;
        raw({ t: 'm', pid, d: { k: 'rtc', id: d.id, answer: pc.localDescription.sdp } });
        const q = p.ice; p.ice = null;
        for (const c of q) await pc.addIceCandidate(c).catch(() => {});
      } else if (d.ice && p.pc) { if (p.ice) p.ice.push(d.ice); else await p.pc.addIceCandidate(d.ice).catch(() => {}); }
    } catch (e) { closeRtc(p); }
  }
  function connect() {
    ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ladeira/ws');
    const me = ws;
    ws.onopen = () => { beat = Date.now(); raw({ t: 'host', code: store.get('la_code') || undefined, secret: store.get('la_secret') || undefined }); };
    ws.onmessage = e => {
      if (me !== ws) return;
      beat = Date.now();
      let m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'm') gotData(m.pid, m.d);
      else if (m.t === 'room') {
        wait = 400; store.set('la_code', m.code); store.set('la_secret', m.secret);
        if (net.room && net.room.code !== m.code) [...P.keys()].forEach(leave);
        net.room = { code: m.code, urls: m.urls, qr: m.qr, qrs: m.qrs };
        emit('status', { online: true }); emit('room', net.room);
        setTimeout(() => P.forEach((p, pid) => { if (!p.on) leave(pid); }), 30000); // quem não voltou depois da queda
      } else if (m.t === 'pjoin') {
        let p = P.get(m.pid); const known = !!p;
        if (!p) P.set(m.pid, p = { pc: null, rel: null, ice: null, n: -1, raw: null, acc: 0, rawX: null, accX: 0, state: null });
        p.n = -1; p.raw = null; p.name = m.name; p.on = m.on !== false;
        emit('join', { pid: m.pid, name: m.name, re: known });
        emit('conn', { pid: m.pid, on: p.on });
        const st = p.state || (known && lastState); if (st) raw({ t: 'm', pid: m.pid, d: st });
      } else if (m.t === 'pleave') leave(m.pid);
      else if (m.t === 'pconn') { const p = P.get(m.pid); if (p) { p.on = m.on; if (!m.on) closeRtc(p); emit('conn', { pid: m.pid, on: m.on }); } }
    };
    ws.onclose = e => {
      if (me !== ws) return;
      P.forEach(p => { p.on = false; });
      emit('status', { online: false });
      if (e.code === 4000) return; // a mesma sala foi aberta em outra TV
      setTimeout(connect, wait); wait = Math.min(5000, wait * 1.7);
    };
  }
  function leave(pid) { const p = P.get(pid); if (!p) return; closeRtc(p); P.delete(pid); emit('leave', { pid }); }
  setInterval(() => { if (ws && ws.readyState === 1) { if (Date.now() - beat > 15000) ws.close(); else raw({ t: 'ping' }); } }, 4000);
  setTimeout(connect, 0);
  return net;
}
