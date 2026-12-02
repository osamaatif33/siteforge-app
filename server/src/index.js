require('dotenv').config();
const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
const { TEMPLATES } = require('./templates');

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '8mb' }));
app.use(cookieParser());

const JWT_SECRET = process.env.JWT_SECRET || 'dev-only-secret-change-me';
if (!process.env.JWT_SECRET) console.log('[warn] JWT_SECRET not set - using dev secret');
const COOKIE = 'sf_token';
const isProd = !!process.env.RENDER;

// ---------- plans (limits enforced) ----------
const PLANS = {
  starter:  { name: 'الأساسية', price: 18, sites: 1,        products: 0,        badge: true,  store: false },
  pro:      { name: 'البرو',    price: 28, sites: 5,        products: 100,      badge: false, store: true },
  business: { name: 'البيزنس',  price: 48, sites: Infinity, products: Infinity, badge: false, store: true },
};
const planOf = (u) => PLANS[u && u.plan] || PLANS.starter;
const lim = (v) => (v === Infinity ? null : v);
const planDto = (u) => { const p = planOf(u); return { code: PLANS[u.plan] ? u.plan : 'starter', name: p.name, price: p.price, sites: lim(p.sites), products: lim(p.products), badge: p.badge, store: p.store }; };

// ---------- helpers ----------
const emailOk = (e) => typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length < 120;
const clean = (s, n = 200) => String(s == null ? '' : s).trim().slice(0, n);
const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, '')
    .trim()
    .replace(/[\s\u0600-\u06FF]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 40) || 'site';

function sign(user) {
  return jwt.sign({ uid: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}
function setAuthCookie(res, token) {
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: 7 * 24 * 3600 * 1000,
  });
}
async function requireAuth(req, res, next) {
  const token = req.cookies[COOKIE];
  if (!token) return res.status(401).json({ error: 'unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const r = await db.query('SELECT id, email, name, plan, created_at FROM users WHERE id = $1', [payload.uid]);
    if (!r.rows.length) return res.status(401).json({ error: 'unauthorized' });
    req.user = r.rows[0];
    next();
  } catch {
    return res.status(401).json({ error: 'unauthorized' });
  }
}

// naive per-IP rate limit for auth endpoints
const hits = new Map();
function authRateLimit(req, res, next) {
  const k = req.ip || 'x';
  const now = Date.now();
  const rec = hits.get(k) || { n: 0, t: now };
  if (now - rec.t > 15 * 60 * 1000) { rec.n = 0; rec.t = now; }
  rec.n++;
  hits.set(k, rec);
  if (rec.n > 30) return res.status(429).json({ error: 'too_many_attempts' });
  next();
}

// ---------- security headers ----------
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// ---------- auth ----------
app.post('/api/auth/signup', authRateLimit, async (req, res) => {
  try {
    const name = clean(req.body.name, 80);
    const email = clean(req.body.email, 120).toLowerCase();
    const password = String(req.body.password || '');
    if (!name || !emailOk(email)) return res.status(400).json({ error: 'invalid_input' });
    if (password.length < 6) return res.status(400).json({ error: 'weak_password' });
    const hash = await bcrypt.hash(password, 10);
    const id = db.id();
    try {
      await db.query('INSERT INTO users (id, email, name, password_hash) VALUES ($1,$2,$3,$4)', [id, email, name, hash]);
    } catch (e) {
      if (String(e.message).includes('duplicate') || String(e.code) === '23505') {
        return res.status(409).json({ error: 'email_taken' });
      }
      throw e;
    }
    const user = { id, email, name };
    setAuthCookie(res, sign(user));
    res.json({ user });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'server_error' });
  }
});

app.post('/api/auth/login', authRateLimit, async (req, res) => {
  try {
    const email = clean(req.body.email, 120).toLowerCase();
    const password = String(req.body.password || '');
    const r = await db.query('SELECT * FROM users WHERE lower(email) = lower($1)', [email]);
    const user = r.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'bad_credentials' });
    }
    setAuthCookie(res, sign(user));
    res.json({ user: { id: user.id, email: user.email, name: user.name } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'server_error' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie(COOKIE);
  res.json({ ok: true });
});

app.get('/api/me', requireAuth, (req, res) => {
  res.json({ user: req.user, plan: planDto(req.user) });
});

app.delete('/api/me', requireAuth, async (req, res) => {
  await db.query('DELETE FROM users WHERE id=$1', [req.user.id]);
  res.clearCookie(COOKIE);
  res.json({ ok: true });
});

app.get('/api/plans', (req, res) => {
  res.json({ plans: Object.entries(PLANS).map(([code, p]) => ({ code, name: p.name, price: p.price, sites: lim(p.sites), products: lim(p.products), badge: p.badge, store: p.store })) });
});

// ---------- templates ----------
app.get('/api/templates', (req, res) => {
  res.json({
    templates: TEMPLATES.map((t) => ({
      code: t.code, name: t.name, desc: t.desc, category: t.category,
      preview: '/api/templates/' + t.code + '/preview',
    })),
  });
});
app.get('/api/templates/:code/preview', (req, res) => {
  const t = TEMPLATES.find((x) => x.code === req.params.code);
  if (!t) return res.status(404).send('not found');
  res.type('html').send(composePage({ name: t.name, html: t.html, css: t.css, settings: {} }, [], true));
});

// ---------- sites ----------
async function ownedSite(req, res) {
  const r = await db.query('SELECT * FROM sites WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
  if (!r.rows.length) { res.status(404).json({ error: 'not_found' }); return null; }
  return r.rows[0];
}
const siteDto = (s) => ({
  id: s.id, name: s.name, slug: s.slug, template: s.template, status: s.status,
  published_at: s.published_at, created_at: s.created_at, updated_at: s.updated_at,
  settings: s.settings, url: '/s/' + s.slug,
});

app.get('/api/sites', requireAuth, async (req, res) => {
  const r = await db.query('SELECT * FROM sites WHERE user_id = $1 ORDER BY updated_at DESC', [req.user.id]);
  res.json({ sites: r.rows.map(siteDto) });
});

app.post('/api/sites', requireAuth, async (req, res) => {
  try {
    const name = clean(req.body.name, 80);
    const tpl = TEMPLATES.find((t) => t.code === req.body.template);
    if (!name) return res.status(400).json({ error: 'invalid_input' });
    if (!tpl) return res.status(400).json({ error: 'unknown_template' });
    const cnt = await db.query('SELECT count(*) AS n FROM sites WHERE user_id=$1', [req.user.id]);
    if (Number(cnt.rows[0].n) >= planOf(req.user).sites) return res.status(402).json({ error: 'plan_limit_sites' });
    let slug = slugify(req.body.slug || name);
    let candidate = slug;
    for (let i = 0; i < 20; i++) {
      const ex = await db.query('SELECT 1 FROM sites WHERE slug = $1', [candidate]);
      if (!ex.rows.length) break;
      candidate = slug + '-' + Math.random().toString(36).slice(2, 6);
    }
    const id = db.id();
    await db.query(
      `INSERT INTO sites (id, user_id, name, slug, template, html, css, settings)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [id, req.user.id, name, candidate, tpl.code, tpl.html, tpl.css, JSON.stringify({ whatsapp: '', description: '' })]
    );
    const r = await db.query('SELECT * FROM sites WHERE id = $1', [id]);
    res.json({ site: siteDto(r.rows[0]) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'server_error' });
  }
});

app.get('/api/sites/:id', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  res.json({ site: { ...siteDto(s), html: s.html, css: s.css, project: s.project } });
});

app.put('/api/sites/:id', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const name = clean(req.body.name ?? s.name, 80) || s.name;
  const settings = {
    whatsapp: clean(req.body.settings?.whatsapp ?? s.settings?.whatsapp ?? '', 20).replace(/[^\d+]/g, ''),
    description: clean(req.body.settings?.description ?? s.settings?.description ?? '', 300),
  };
  let slug = s.slug;
  if (req.body.slug && req.body.slug !== s.slug) {
    const want = slugify(req.body.slug);
    if (!/^[a-z0-9][a-z0-9-]{2,39}$/.test(want)) return res.status(400).json({ error: 'bad_slug' });
    const ex = await db.query('SELECT 1 FROM sites WHERE slug = $1 AND id <> $2', [want, s.id]);
    if (ex.rows.length) return res.status(409).json({ error: 'slug_taken' });
    slug = want;
  }
  await db.query('UPDATE sites SET name=$1, slug=$2, settings=$3, updated_at=now() WHERE id=$4',
    [name, slug, JSON.stringify(settings), s.id]);
  const r = await db.query('SELECT * FROM sites WHERE id=$1', [s.id]);
  res.json({ site: siteDto(r.rows[0]) });
});

app.delete('/api/sites/:id', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  await db.query('DELETE FROM sites WHERE id=$1', [s.id]);
  res.json({ ok: true });
});

app.put('/api/sites/:id/project', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const html = String(req.body.html || '').slice(0, 400000);
  const css = String(req.body.css || '').slice(0, 200000);
  const project = req.body.project || null;
  await db.query('UPDATE sites SET html=$1, css=$2, project=$3, updated_at=now() WHERE id=$4',
    [html, css, project ? JSON.stringify(project) : null, s.id]);
  res.json({ ok: true, saved_at: new Date().toISOString() });
});

app.post('/api/sites/:id/template', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const tpl = TEMPLATES.find((t) => t.code === req.body.template);
  if (!tpl) return res.status(400).json({ error: 'unknown_template' });
  await db.query('UPDATE sites SET template=$1, html=$2, css=$3, project=NULL, updated_at=now() WHERE id=$4',
    [tpl.code, tpl.html, tpl.css, s.id]);
  res.json({ ok: true });
});

// ---------- products ----------
app.get('/api/sites/:id/products', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const r = await db.query('SELECT * FROM products WHERE site_id=$1 ORDER BY position, created_at', [s.id]);
  res.json({ products: r.rows });
});

app.post('/api/sites/:id/products', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const title = clean(req.body.title, 120);
  if (!title) return res.status(400).json({ error: 'invalid_input' });
  const pl = planOf(req.user);
  if (!pl.store) return res.status(402).json({ error: 'plan_limit_store' });
  const pc = await db.query('SELECT count(*) AS n FROM products WHERE site_id=$1', [s.id]);
  if (Number(pc.rows[0].n) >= pl.products) return res.status(402).json({ error: 'plan_limit_products' });
  const id = db.id();
  await db.query(
    `INSERT INTO products (id, site_id, title, description, price, currency, image_url, stock, position)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [id, s.id, title, clean(req.body.description, 500), Number(req.body.price) || 0,
     clean(req.body.currency || 'EGP', 8), clean(req.body.image_url, 500),
     Math.max(0, parseInt(req.body.stock) || 0), parseInt(req.body.position) || 0]
  );
  const r = await db.query('SELECT * FROM products WHERE id=$1', [id]);
  res.json({ product: r.rows[0] });
});

app.put('/api/sites/:id/products/:pid', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const r0 = await db.query('SELECT * FROM products WHERE id=$1 AND site_id=$2', [req.params.pid, s.id]);
  const p = r0.rows[0];
  if (!p) return res.status(404).json({ error: 'not_found' });
  await db.query(
    `UPDATE products SET title=$1, description=$2, price=$3, currency=$4, image_url=$5, stock=$6, active=$7, position=$8 WHERE id=$9`,
    [clean(req.body.title ?? p.title, 120), clean(req.body.description ?? p.description, 500),
     Number(req.body.price ?? p.price) || 0, clean(req.body.currency ?? p.currency, 8),
     clean(req.body.image_url ?? p.image_url, 500), Math.max(0, parseInt(req.body.stock ?? p.stock) || 0),
     req.body.active ?? p.active, parseInt(req.body.position ?? p.position) || 0, p.id]
  );
  const r = await db.query('SELECT * FROM products WHERE id=$1', [p.id]);
  res.json({ product: r.rows[0] });
});

app.delete('/api/sites/:id/products/:pid', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  await db.query('DELETE FROM products WHERE id=$1 AND site_id=$2', [req.params.pid, s.id]);
  res.json({ ok: true });
});

// ---------- publish ----------
const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function productsGrid(products, whatsapp) {
  const act = products.filter((p) => p.active);
  if (!act.length) {
    return '<div class="tf-card" style="padding:30px;text-align:center;grid-column:1/-1"><h3>قريباً</h3><p>المنتجات بتتضاف من لوحة التحكم</p></div>';
  }
  return act.map((p) => {
    const wa = whatsapp
      ? `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('مرحباً، عايز أطلب: ' + p.title)}`
      : '#';
    const img = p.image_url
      ? `<img src="${escHtml(p.image_url)}" alt="${escHtml(p.title)}" loading="lazy">`
      : `<div style="height:200px;background:#eef1ff;display:flex;align-items:center;justify-content:center;font-size:44px">🛍️</div>`;
    const stock = p.stock > 0 ? `<p style="color:#10b981;font-size:13px;margin:4px 0">متوفر (${p.stock})</p>` : '<p style="color:#ef4444;font-size:13px;margin:4px 0">خلص المخزون</p>';
    return `<div class="tf-card">${img}<div class="tf-body"><h3>${escHtml(p.title)}</h3>
      <p style="color:#6b7290;font-size:14px;margin:0 0 8px">${escHtml(p.description)}</p>
      <div class="tf-price">${Number(p.price).toLocaleString('ar-EG')} ${escHtml(p.currency)}</div>
      ${stock}
      <a class="tf-btn tf-wa" style="display:block;text-align:center;margin-top:10px" href="${wa}" target="_blank" rel="noopener">اطلب واتساب</a>
    </div></div>`;
  }).join('');
}

function composePage(site, products, preview = false, showBadge = true) {
  let html = String(site.html || '');
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const wa = (site.settings && site.settings.whatsapp) || '';
  const waLink = wa ? `https://wa.me/${wa.replace(/\D/g, '')}` : '#';
  // products grid
  html = html.replace(/<div([^>]*?)data-sf-products([^>]*?)>([\s\S]*?)<\/div>/, (m, a, b) => {
    return `<div${a}data-sf-products${b}>${productsGrid(products || [], wa)}</div>`;
  });
  // whatsapp links
  html = html.replace(/(<a[^>]*data-sf-whatsapp[^>]*href=")[^"]*(")/g, `$1${waLink}$2`);
  html = html.replace(/(<a[^>]*href=")[^"]*("[^>]*data-sf-whatsapp)/g, `$1${waLink}$2`);
  const desc = escHtml(site.settings?.description || '');
  const badge = (preview || !showBadge) ? '' : '<div style="position:fixed;bottom:10px;left:10px;background:rgba(11,14,26,.8);color:#c9bfff;font:12px Tajawal,sans-serif;padding:6px 12px;border-radius:20px;z-index:9999">اتعمل بـ <a href="/" style="color:#7c5cff;text-decoration:none;font-weight:700">SiteForge</a></div>';
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escHtml(site.name)}</title>
${desc ? `<meta name="description" content="${desc}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet">
<style>${site.css || ''}</style>
</head>
<body>
${html}
${badge}
</body>
</html>`;
}

app.post('/api/sites/:id/publish', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  const pr = await db.query('SELECT * FROM products WHERE site_id=$1 ORDER BY position, created_at', [s.id]);
  const page = composePage(s, pr.rows, false, planOf(req.user).badge);
  await db.query("UPDATE sites SET published_html=$1, status='published', published_at=now(), updated_at=now() WHERE id=$2", [page, s.id]);
  res.json({ ok: true, url: '/s/' + s.slug, published_at: new Date().toISOString() });
});

app.post('/api/sites/:id/unpublish', requireAuth, async (req, res) => {
  const s = await ownedSite(req, res);
  if (!s) return;
  await db.query("UPDATE sites SET status='draft', updated_at=now() WHERE id=$1", [s.id]);
  res.json({ ok: true });
});

// published site (public)
app.get('/s/:slug', async (req, res) => {
  try {
    const r = await db.query("SELECT * FROM sites WHERE slug=$1 AND status='published'", [req.params.slug]);
    const s = r.rows[0];
    if (!s || !s.published_html) {
      return res.status(404).type('html').send('<html dir="rtl"><body style="font-family:sans-serif;text-align:center;padding:60px"><h1>الموقع ده مش متاح</h1><p>إما اتحذف أو صاحبه لسه منشرهوش.</p></body></html>');
    }
    res.type('html').send(s.published_html);
  } catch (e) {
    console.error(e);
    res.status(500).send('server error');
  }
});

// ---------- demo checkout (mocked, clearly labeled) ----------
app.post('/api/billing/demo-checkout', requireAuth, async (req, res) => {
  const code = String(req.body.plan || '');
  if (!PLANS[code]) return res.status(400).json({ error: 'unknown_plan' });
  await db.query('UPDATE users SET plan=$1 WHERE id=$2', [code, req.user.id]);
  res.json({
    ok: true,
    demo: true,
    plan: code,
    message: 'ترقية تجريبية: لم يتم خصم أي مبلغ. بوابات الدفع الحقيقية (Stripe / Paymob) لسه مش مفعّلة.',
  });
});

app.get('/api/health', (req, res) => res.json({ ok: true, memory_db: db.isMemory() }));

// ---------- static app ----------
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

const PORT = process.env.PORT || 3000;
db.init().then(() => {
  app.listen(PORT, () => console.log(`SiteForge listening on :${PORT}`));
}).catch((e) => {
  console.error('DB init failed', e);
  process.exit(1);
});
