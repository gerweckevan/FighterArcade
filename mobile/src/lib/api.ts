const base = (global as any).expo?.manifest?.extra?.API_BASE || 'http://localhost:3000';
async function authed(path: string, token: string, init?: RequestInit) {
  const r = await fetch(`${base}${path}`, { ...init, headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}`, ...(init?.headers||{}) } });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
export const listTournaments = () => fetch(`${base}/tournaments`).then(r=>r.json());
export const getTournament = (id:string) => fetch(`${base}/tournaments/${id}`).then(r=>r.json());
export const getMyEntry = (id:string, token:string) => authed(`/tournaments/${id}/entry`, token);
export const getJoinInvoice = (id:string, token:string) => authed(`/tournaments/${id}/join/invoice`, token, { method:'POST' });
export const getSolIntent = (id:string, token:string) => authed(`/tournaments/${id}/join/sol`, token, { method:'POST' });
export const confirmSolPayment = (id:string, token:string, signature:string) => authed(`/tournaments/${id}/sol/confirm`, token, { method:'POST', body: JSON.stringify({ signature }) });
export const submitScoreTourney = (id:string, token:string, score:number) => authed(`/tournaments/${id}/submit-score`, token, { method:'POST', body: JSON.stringify({ score }) });
// Admin
export const adminUpdateConfig = (id:string, token:string, body:any) => authed(`/admin/tournaments/${id}/config`, token, { method:'POST', body: JSON.stringify(body) });
export const adminSettle = (id:string, token:string) => authed(`/tournaments/${id}/settle`, token, { method:'POST' });
export const adminRefreshPrice = (token:string) => authed(`/admin/price/refresh`, token, { method:'POST' });
export const adminPriceState = (token:string) => authed(`/admin/price/state`, token);

export const postEulaAcceptance = (token: string, version: string, acceptedAt: number) => authed(`/legal/eula`, token, { method:'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ version, acceptedAt }) });
