const APP_ORIGIN = 'https://davelocs.github.io';
const MAX_STATE_BYTES = 900000;

function cors(origin) {
  const allowed = !origin || origin === 'null' || origin === APP_ORIGIN;
  return {
    'Access-Control-Allow-Origin': allowed ? (origin || '*') : APP_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-System-Secret',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}
function json(data, status, headers) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
}
function dateNairobi() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Nairobi', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const p = t => parts.find(x => x.type === t)?.value || '00';
  return `${p('year')}-${p('month')}-${p('day')}`;
}
function daysBetween(a, b) {
  if (!a || !b) return Infinity;
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
}
function addNotice(s, type, title, message) {
  s.notifications = Array.isArray(s.notifications) ? s.notifications : [];
  s.notifications.unshift({ id: `n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`, type, title, message, timestamp: new Date().toISOString(), read: false });
  s.notifications = s.notifications.slice(0, 40);
}
function rankFor(s) {
  const ranks = [
    ['E','Rookie',0,1],['D','Awakening',350,2],['C','Hunter',900,3],['B','Elite',1800,4],
    ['A','Master',3200,6],['S','National Level',5200,8],['SS','Monarch',8000,10],['SSS','Shadow Monarch',12000,13]
  ];
  const keys = ['strength','intelligence','wealth','discipline','development','relationships','combat'];
  const weakest = Math.min(...keys.map(k => Math.floor(Math.max(0, Number(s.attributes?.[k]) || 0) / 100) + 1));
  let current = ranks[0];
  for (const r of ranks) if ((Number(s.hunter?.totalXp) || 0) >= r[2] && weakest >= r[3]) current = r;
  return { code: current[0], name: current[1] };
}
function statsText(s) {
  const h = s.hunter || {}, a = s.attributes || {};
  const level = Math.floor((Number(h.totalXp) || 0) / 200) + 1;
  const rank = rankFor(s);
  const weakest = Object.entries(a).sort((x,y) => (Number(x[1])||0) - (Number(y[1])||0))[0];
  return `You are level ${level}, ${rank.code} rank ${rank.name}. Total experience: ${Number(h.totalXp)||0} XP. Streak: ${Number(h.streak)||0} days. Your weakest attribute is ${weakest ? weakest[0] : 'not available'}.`;
}
function activeQuests(s) {
  return (Array.isArray(s.quests) ? s.quests : []).filter(q => q.status === 'active');
}
function questListText(s) {
  const qs = activeQuests(s);
  if (!qs.length) return 'You have no active quests right now.';
  return `You have ${qs.length} active quests. ` + qs.slice(0, 8).map((q,i) => `${i+1}: ${q.title}, ${q.xp} XP, ${q.attribute}.`).join(' ');
}
function completeQuest(s, query) {
  const qs = activeQuests(s);
  const needle = String(query || '').trim().toLowerCase();
  if (!needle) return { ok:false, speech:'Tell me the name of the quest to complete.' };
  const exact = qs.filter(q => String(q.title).toLowerCase() === needle);
  const matches = exact.length ? exact : qs.filter(q => String(q.title).toLowerCase().includes(needle) || needle.includes(String(q.title).toLowerCase()));
  if (matches.length !== 1) {
    if (matches.length > 1) return { ok:false, speech:`I found more than one match: ${matches.slice(0,4).map(q=>q.title).join(', ')}. Say the full quest title.` };
    return { ok:false, speech:`I couldn't find an active quest called ${query}. Ask me to read your active quests.` };
  }
  const q = matches[0];
  const today = dateNairobi();
  q.status = 'completed';
  q.completedAt = new Date().toISOString();
  s.hunter = s.hunter || {}; s.attributes = s.attributes || {};
  const previous = s.hunter.lastQuestCompletionDate || null;
  if (previous !== today) {
    s.hunter.streak = daysBetween(previous, today) === 1 ? (Number(s.hunter.streak)||0) + 1 : 1;
    s.hunter.lastQuestCompletionDate = today;
    s.hunter.maxStreak = Math.max(Number(s.hunter.maxStreak)||0, s.hunter.streak);
    addNotice(s,'streak','Daily Activity Logged',`Your ${s.hunter.streak}-day active streak is secured for ${today}.`);
  }
  if (s.comboDate !== today) { s.comboDate = today; s.comboCount = 0; }
  s.comboCount = (Number(s.comboCount)||0) + 1;
  const bonus = Math.min(25, Math.max(0, s.comboCount - 1) * 5);
  const gained = (Number(q.xp)||0) + bonus;
  s.hunter.totalXp = (Number(s.hunter.totalXp)||0) + gained;
  const attr = q.attribute;
  if (attr && Object.prototype.hasOwnProperty.call(s.attributes, attr)) s.attributes[attr] = (Number(s.attributes[attr])||0) + gained;
  s.history = Array.isArray(s.history) ? s.history : [];
  s.history.unshift({ id:`h_${Date.now()}`, type:'quest', label:`Completed: ${q.title}`, xp:gained, attribute:attr||'all', timestamp:new Date().toISOString() });
  if (q.category !== 'hidden' && q.category !== 'emergency') {
    s.hiddenQuestProgress = (Number(s.hiddenQuestProgress)||0) + 1;
    if (s.hiddenQuestProgress >= 3 && !s.hiddenAvailable && !s.quests.some(x => x.category === 'hidden' && x.status === 'active')) {
      s.hiddenAvailable = true; s.hiddenQuestProgress = 0; s.hiddenQuestLastDate = today;
      addNotice(s,'hidden','Anomaly Detected','Three missions cleared. A hidden quest has appeared.');
    }
  }
  addNotice(s,'quest','Quest Complete',`${q.title} (+${gained} XP to ${String(attr||'all').toUpperCase()}).`);
  const level = Math.floor(s.hunter.totalXp / 200) + 1;
  const rank = rankFor(s);
  return { ok:true, speech:`Quest complete: ${q.title}. You earned ${gained} XP. Your total is ${s.hunter.totalXp} XP. Level ${level}, ${rank.code} rank.`, quest:q, gained };
}
async function readState(env) {
  const row = await env.SYSTEM_DB.prepare("SELECT state_json, revision, updated_at FROM system_state WHERE id = 'main'").first();
  if (!row) return { state:null, revision:0, updatedAt:null };
  let state = null;
  try { state = JSON.parse(row.state_json); } catch (_) {}
  return { state, revision:Number(row.revision)||0, updatedAt:row.updated_at||null };
}
async function writeState(env, state) {
  const raw = JSON.stringify(state);
  if (raw.length > MAX_STATE_BYTES) throw new Error('SYSTEM data is too large to sync.');
  await env.SYSTEM_DB.prepare("INSERT INTO system_state (id, state_json, revision, updated_at) VALUES ('main', ?, 1, CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET state_json = excluded.state_json, revision = system_state.revision + 1, updated_at = CURRENT_TIMESTAMP").bind(raw).run();
  return readState(env);
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = cors(origin);
    if (request.method === 'OPTIONS') return new Response(null, { status:204, headers });
    const url = new URL(request.url);
    if (url.pathname === '/health' && request.method === 'GET') return json({ ok:true, service:'SYSTEM cloud bridge' },200,headers);
    if (!env.SYSTEM_DB) return json({ error:'SYSTEM_DB binding is missing.' },500,headers);
    if (!env.SYSTEM_API_SECRET) return json({ error:'SYSTEM_API_SECRET is missing.' },500,headers);
    if (request.headers.get('X-System-Secret') !== env.SYSTEM_API_SECRET) return json({ error:'Unauthorized. Check the SYSTEM access key.' },401,headers);
    try {
      if (url.pathname === '/api/state' && request.method === 'GET') return json(await readState(env),200,headers);
      if (url.pathname === '/api/state' && request.method === 'PUT') {
        const raw = await request.text();
        if (raw.length > MAX_STATE_BYTES) return json({error:'State payload too large.'},413,headers);
        let body; try { body = JSON.parse(raw); } catch (_) { return json({error:'Invalid JSON.'},400,headers); }
        if (!body || !body.state || !body.state.hunter || !body.state.attributes || !Array.isArray(body.state.quests)) return json({error:'Invalid SYSTEM state.'},400,headers);
        return json(await writeState(env,body.state),200,headers);
      }
      if (url.pathname === '/api/siri' && request.method === 'POST') {
        const body = await request.json();
        const command = String(body.command || body.text || '').trim();
        if (!command) return json({ok:false,speech:'I did not receive a command.'},400,headers);
        const stored = await readState(env);
        if (!stored.state || !stored.state.hunter) return json({ok:false,speech:'SYSTEM has not been connected to its cloud record yet. Open SYSTEM and connect cloud sync first.'},409,headers);
        const s = stored.state;
        const lower = command.toLowerCase();
        let result;
        if (/\b(quest|missions|tasks)\b/.test(lower) && !/\b(complete|finish|done|mark)\b/.test(lower)) {
          result = {ok:true,speech:questListText(s),quests:activeQuests(s).map(q=>({id:q.id,title:q.title,xp:q.xp,attribute:q.attribute}))};
        } else if (/\b(stats|status|progress|rank|level|streak|briefing)\b/.test(lower) && !/\b(complete|finish|done|mark)\b/.test(lower)) {
          result = {ok:true,speech:statsText(s)};
        } else if (/\b(complete|finish|mark)\b/.test(lower)) {
          const title = command.replace(/^.*?\b(?:complete|finish|mark(?:\s+as)?)\b\s*/i,'').replace(/\b(?:quest|mission|task)\b$/i,'').trim();
          result = completeQuest(s,title);
          if (result.ok) await writeState(env,s);
        } else if (/\b(help|what can you do)\b/.test(lower)) {
          result = {ok:true,speech:'I can read your active quests, report your stats and rank, and complete a named active quest to award its XP.'};
        } else {
          result = {ok:false,speech:'I can read your quests, check your stats, or complete a named active quest. Try: what are my quests?'};
        }
        return json(result,200,headers);
      }
      return json({error:'Not found.'},404,headers);
    } catch (error) {
      return json({error:String(error?.message || 'Unexpected Worker error.').slice(0,240)},500,headers);
    }
  }
};
