import EventSource from 'react-native-event-source';
const wsBase = (global as any).expo?.manifest?.extra?.WS_BASE || 'ws://localhost:3000';
const sseBase = (global as any).expo?.manifest?.extra?.SSE_BASE || 'http://localhost:3000';
export type RTHandle = { close: () => void };
export function subscribeTournament(tournamentId: string, onMsg: (msg:any)=>void): RTHandle {
  let closed = false; let ws: WebSocket | null = null; let es: EventSource | null = null;
  function startWS() {
    try { ws = new WebSocket(wsBase); ws.onopen = () => { try { ws?.send(JSON.stringify({ type:'join', tournamentId })); } catch {} }; ws.onmessage = (e) => { if (!closed) onMsg(JSON.parse(String(e.data))); }; ws.onerror = () => { if (!closed) startSSE(); }; ws.onclose = () => { if (!closed && !es) startSSE(); }; } catch { startSSE(); }
  }
  function startSSE(){ try { es = new EventSource(`${sseBase}/events/tournaments/${tournamentId}/sse`); es.onmessage = (e:any) => { if (!closed) onMsg(JSON.parse(String(e.data))); }; es.onerror = () => {}; } catch {}
  }
  startWS();
  return { close: () => { closed = true; try { ws?.close(); } catch {} try { es?.close(); } catch {} } };
}
