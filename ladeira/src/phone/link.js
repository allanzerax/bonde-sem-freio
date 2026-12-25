// Ligação do celular com a TV: WebSocket sempre + canal direto WebRTC quando a rede permite.
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
export { read, write };
let token = read('la_token');
if (!token) {
  const b = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(b);
  token = Array.from(b, x => ('0' + x.toString(16)).slice(-2)).join(''); write('la_token', token);
}
export function createLink(cb) { // cb: joined(m), err(m), msg(d), online(bool), tv(bool)
  let ws = null, want = null, wait = 300, beat = 0, inRoom = false, joinedOnce = false, retryT = 0, missing = 0;
  let pc = null, fast = null, rtcId = 0, rtcFails = 0;
  const raw = o => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
  const parse = s => { try { return JSON.parse(s); } catch (e) { return null; } };
  function stopRtc() { const p = pc; pc = fast = null; if (p) { try { p.close(); } catch (e) {} } }
  async function startRtc() {
    stopRtc();
    if (typeof RTCPeerConnection === 'undefined' || rtcFails > 3) return;
    const id = ++rtcId;
    try {
      const p = pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      p.q = [];
      const ch = p.createDataChannel('in', { ordered: false, maxRetransmits: 0 }), rel = p.createDataChannel('rel');
      ch.onopen = () => { if (pc === p) { fast = ch; rtcFails = 0; } };
      ch.onclose = () => { if (fast === ch) fast = null; };
      rel.onmessage = e => { const d = parse(e.data); if (d && pc === p) cb.msg(d); };
      p.onicecandidate = e => { if (e.candidate && pc === p) raw({ t: 'm', d: { k: 'rtc', id, ice: e.candidate.toJSON() } }); };
      p.oniceconnectionstatechange = () => {
        if (pc !== p) return;
        if (p.iceConnectionState === 'disconnected') fast = null; // volta ao WS na hora
        else if (/connected|completed/.test(p.iceConnectionState) && ch.readyState === 'open') fast = ch;
        else if (p.iceConnectionState === 'failed') { rtcFails++; stopRtc(); setTimeout(() => { if (inRoom && !pc) startRtc(); }, 4000); }
      };
      await p.setLocalDescription(await p.createOffer());
      if (pc === p) raw({ t: 'm', d: { k: 'rtc', id, offer: p.localDescription.sdp } });
    } catch (e) { stopRtc(); }
  }
  async function onRtc(d) {
    const p = pc; if (!p || d.id !== rtcId) return;
    try {
      if (d.answer) { await p.setRemoteDescription({ type: 'answer', sdp: d.answer }); const q = p.q; p.q = null; for (const c of q || []) await p.addIceCandidate(c).catch(() => {}); }
      else if (d.ice) { if (p.q) p.q.push(d.ice); else await p.addIceCandidate(d.ice); }
    } catch (e) {}
  }
  function open() {
    clearTimeout(retryT);
    if (ws && ws.readyState < 2) return;
    const me = ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ladeira/ws');
    beat = Date.now();
    ws.onopen = () => { beat = Date.now(); raw({ t: 'join', room: want.room, name: want.name, token }); };
    ws.onmessage = e => {
      if (me !== ws) return;
      beat = Date.now();
      const m = parse(e.data); if (!m) return;
      if (m.t === 'm') { if (m.d && m.d.k === 'rtc') onRtc(m.d); else if (m.d) cb.msg(m.d); }
      else if (m.t === 'joined') { inRoom = joinedOnce = true; wait = 300; missing = 0; cb.online(true); cb.joined(m); cb.tv(m.tv); if (m.tv) startRtc(); }
      else if (m.t === 'tv') { cb.tv(m.on); if (m.on) startRtc(); else stopRtc(); }
      else if (m.t === 'err') {
        // o servidor pode ter reiniciado antes de a TV recriar a sala: insiste um pouco
        if (m.code === 'sala' && joinedOnce && ++missing < 12) { ws.close(); return; }
        want = null; inRoom = joinedOnce = false; stopRtc(); ws.close(); cb.err(m);
      }
    };
    ws.onclose = () => {
      if (me !== ws) return;
      inRoom = false; stopRtc();
      if (!want) return;
      cb.online(false);
      retryT = setTimeout(open, wait); wait = Math.min(3000, wait * 1.6);
    };
  }
  setInterval(() => { if (ws && ws.readyState === 1 && want) { if (Date.now() - beat > 9000) { const w = ws; w.close(); if (w.onclose) { const f = w.onclose; f(); w.onclose = null; } } else raw({ t: 'ping' }); } }, 3000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && want) { wait = 300; if (!ws || ws.readyState > 1) open(); else { beat = Math.min(beat, Date.now() - 5500); raw({ t: 'ping' }); } } });
  return {
    join(room, name) { want = { room, name }; missing = 0; joinedOnce = false; wait = 300; open(); },
    leave() { raw({ t: 'leave' }); want = null; inRoom = false; stopRtc(); },
    send(d) { raw({ t: 'm', d }); },
    input(d) { const s = JSON.stringify(d); if (fast && fast.readyState === 'open') { if (fast.bufferedAmount < 2000) fast.send(s); } else if (ws && ws.readyState === 1 && inRoom && ws.bufferedAmount < 4000) ws.send('{"t":"m","d":' + s + '}'); },
    get direct() { return !!fast; },
  };
}
