// ══════════════════════════════════════════════════
// গ্যালাক্সি মার্ট BD — Supabase Shared Config
// এই ফাইলে শুধু Supabase URL ও Key বদলাও
// ══════════════════════════════════════════════════

const SUPABASE_URL  = 'https://srasvcuycvfspbwhnbpl.supabase.co';
const SUPABASE_ANON = 'YOUR_ANON_KEY_HERE'; // ← এখানে তোমার anon key দাও

// Admin panel এর জন্য localStorage settings override করে
function getSupabaseConfig() {
  return {
    url:    localStorage.getItem('gm_url')    || SUPABASE_URL,
    key:    localStorage.getItem('gm_key')    || SUPABASE_ANON,
    bucket: localStorage.getItem('gm_bucket') || 'products',
  };
}

// Global sb client — সব ফাইল এটা use করবে
let sb;
function initSupabase() {
  const cfg = getSupabaseConfig();
  sb = supabase.createClient(cfg.url, cfg.key);
  return sb;
}

// Toast helper — দুই ফাইলেই same pattern
function showToast(title, sub = '', type = 's') {
  const wrap = document.getElementById('toastWrap') || document.getElementById('toastContainer');
  if (!wrap) return;
  const icons  = { s:'fa-circle-check', i:'fa-circle-info', w:'fa-triangle-exclamation', e:'fa-circle-xmark',
                   success:'fa-circle-check', error:'fa-circle-xmark', info:'fa-circle-info', warning:'fa-triangle-exclamation' };
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<div class="toast-icon" style="margin-right:8px"><i class="fa-solid ${icons[type]||'fa-circle-check'}"></i></div>
    <div><div style="font-weight:700;font-size:.82rem">${title}</div>${sub?`<div style="font-size:.73rem;opacity:.75">${sub}</div>`:''}</div>`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.transition='opacity .3s,transform .3s'; el.style.opacity='0'; el.style.transform='translateX(20px)'; setTimeout(()=>el.remove(),300); }, 3500);
}
