// Cloudflare Worker — reçoit le prénom, le numéro de porte et les coordonnées consenties,
// convertit les coordonnées en commune, puis publie une notification ntfy.
// Variables à configurer dans Cloudflare Worker > Settings > Variables and Secrets :
// NTFY_TOPIC (nom aléatoire et difficile à deviner) ; NTFY_TOKEN (secret ntfy, si le topic est protégé).
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
    try {
      const data = await request.json();
      if (!['Magalie','Lylou','Ghjulia','Franck'].includes(data.name) || !Number.isInteger(data.day) || data.day < 1 || data.day > 18 || !Number.isFinite(data.latitude) || !Number.isFinite(data.longitude)) {
        return new Response('Invalid payload', { status: 400, headers: cors });
      }
      if (!env.NTFY_TOPIC) return new Response('Missing ntfy configuration', { status: 500, headers: cors });
      const geoUrl = new URL('https://nominatim.openstreetmap.org/reverse');
      geoUrl.search = new URLSearchParams({ format:'jsonv2', lat:String(data.latitude), lon:String(data.longitude), zoom:'10', addressdetails:'1' });
      const geo = await fetch(geoUrl, { headers: { 'User-Agent':'QuatreVoyageursCalendar/1.0 (family advent calendar)' } });
      if (!geo.ok) throw new Error('Geocoding failed');
      const place = await geo.json();
      const a = place.address || {};
      const city = a.city || a.town || a.village || a.municipality || a.hamlet || a.county || 'Commune non déterminée';
      const country = a.country || '';
      const opened = new Date(data.openedAt || Date.now()).toLocaleString('fr-FR', { timeZone:'Europe/Paris', dateStyle:'short', timeStyle:'short' });
      const message = `${data.name} vient d’ouvrir la porte n°${data.day}.\nLieu : ${city}${country ? ', '+country : ''}.\nHeure : ${opened}.`;
      const headers = { 'Title':'✨ Une porte vient de s’ouvrir !', 'Priority':'default', 'Tags':'sparkles,door' };
      if (env.NTFY_TOKEN) headers.Authorization = `Bearer ${env.NTFY_TOKEN}`;
      const sent = await fetch(`https://ntfy.sh/${encodeURIComponent(env.NTFY_TOPIC)}`, { method:'POST', headers, body:message });
      if (!sent.ok) throw new Error('ntfy publish failed');
      return new Response(JSON.stringify({ ok:true, city }), { headers:{...cors,'Content-Type':'application/json'} });
    } catch (error) {
      return new Response(JSON.stringify({ ok:false, error:'Notification failed' }), { status:500, headers:{...cors,'Content-Type':'application/json'} });
    }
  }
};
