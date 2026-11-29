// @ts-nocheck
// Self-contained scroll-driven "flythrough" add-on. No dependencies, no WebGL (CSS 3D + 2D canvas).
// mount(root, opts) -> destroy(). Falls back to a plain static layout on reduced motion, low-end devices,
// no 3D support, or any error. Never touches anything outside `root`.
export const DEFAULT_CONTENT = {
  brand: 'أ.د/ حسام لطفي', brandSub: 'مكتب المحاماة والاستشارات القانونية',
  bookLabel: 'احجز موعد', bookHref: '/contact', contactLabel: 'تواصل معنا الآن', contactHref: '/contact',
  portraitSrc: '/img/dr-hossam.jpg', portraitAlt: 'أ.د/ محمد حسام محمود لطفي',
  badge: 'أكثر من 40 عامًا في خدمة العدالة والعلم القانوني', role: 'أستاذ القانون المدني',
  name: ['أ.د/ محمد حسام', 'محمود لطفي'],
  bullets: ['أستاذ القانون المدني – جامعة بني سويف', 'محامٍ بالنقض والمحكمة الدستورية العليا', 'خبير الملكية الفكرية المعتمد لدى WIPO واليونسكو', 'أستاذ كرسي حق المؤلف في مصر'],
  stats: [['+40', 'عامًا من الخبرة'], ['+20', 'مرجعًا قانونيًا'], ['+100', 'بحثًا علميًا'], ['+35', 'عامًا في المحاماة']],
  whyKicker: 'لماذا الدكتور حسام لطفي؟', whyTitle: 'خبرة تتحدث عن نفسها',
  why: [['أستاذ جامعي', 'بخبرة أكاديمية تتجاوز 40 عامًا في تدريس القانون المدني'], ['محامٍ بالنقض', 'مقيد أمام محكمة النقض والمحكمة الدستورية العليا والإدارية العليا'], ['محكَّم دولي', 'معتمد من المنظمة العالمية للملكية الفكرية WIPO — جنيف']],
  svcKicker: 'مجالات التخصص', svcTitle: 'خدمات قانونية بمعايير دولية',
  svc: [['الملكية الفكرية', 'حماية شاملة لحقوق المؤلف والحقوق المجاورة والعلامات التجارية'], ['القانون المدني والعقود', 'صياغة ومراجعة العقود والتمثيل في النزاعات المدنية'], ['التحكيم الدولي', 'تحكيم معتمد من WIPO في منازعات الملكية الفكرية وأسماء النطاقات']],
  ctaKicker: 'استشارتك تبدأ من هنا', ctaTitle: 'هل تبحث عن استشارة قانونية متخصصة؟',
  ctaText: 'سواء كنت فنانًا يريد حماية إبداعه، أو شركة تبحث عن حماية علامتها التجارية، أو ناشرًا يريد صون حقوقه — فريق الدكتور حسام لطفي هنا لمساعدتك.',
  hint: 'مرّر للأسفل'
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

function staticHTML(c) {
  return `<div class="lf-sec"><img src="${esc(c.portraitSrc)}" alt="${esc(c.portraitAlt)}"><span class="lf-badge">${esc(c.badge)}</span><div class="lf-sub">${esc(c.role)}</div><h1 class="lf-big">${c.name.map(esc).join(' ')}</h1><ul class="lf-lst">${c.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>
<div class="lf-sec"><div class="lf-sts" style="padding:0">${c.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div></div>
<div class="lf-sec"><div class="lf-sub">${esc(c.whyKicker)}</div><h2 class="lf-big" style="font-size:32px">${esc(c.whyTitle)}</h2><ul class="lf-lst">${c.why.map(w => `<li><b>${esc(w[0])}</b><span>${esc(w[1])}</span></li>`).join('')}</ul></div>
<div class="lf-sec"><div class="lf-sub">${esc(c.svcKicker)}</div><h2 class="lf-big" style="font-size:30px">${esc(c.svcTitle)}</h2>${c.svc.map((s, i) => `<div class="lf-sv"><i>0${i + 1}</i><div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div></div>`).join('')}</div>
<div class="lf-sec"><div class="lf-sub">${esc(c.ctaKicker)}</div><h2 class="lf-big" style="font-size:34px">${esc(c.ctaTitle)}</h2><p class="lf-sub" style="font:500 13px/1.8 Cairo,sans-serif">${esc(c.ctaText)}</p><a class="lf-cta" href="${esc(c.contactHref)}">${esc(c.contactLabel)}</a><a class="lf-cta o" href="${esc(c.bookHref)}">${esc(c.bookLabel)}</a></div>`;
}

export function shouldUseStatic(win = window) {
  try {
    if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'reduced-motion';
    const n = win.navigator || {};
    if ((n.hardwareConcurrency || 8) <= 2) return 'low-cpu';
    if (n.deviceMemory && n.deviceMemory <= 2) return 'low-memory';
    if (n.connection && n.connection.saveData) return 'save-data';
    if (!(win.CSS && win.CSS.supports && win.CSS.supports('transform-style', 'preserve-3d'))) return 'no-3d';
    if (!win.requestAnimationFrame || !win.IntersectionObserver) return 'no-api';
    return null;
  } catch (e) { return 'error'; }
}

export function mount(root, userContent = {}, opts = {}) {
  const c = Object.assign({}, DEFAULT_CONTENT, userContent);
  root.classList.add('lf-fly');
  const showStatic = why => { if (opts.onStatic) { root.innerHTML = ''; root.classList.remove('lf-3d', 'lf-static'); opts.onStatic(why); return () => {}; } root.classList.remove('lf-3d'); root.classList.add('lf-static'); root.innerHTML = staticHTML(c); root.dataset.lfMode = 'static:' + why; return () => { root.innerHTML = ''; }; };
  const force = opts.force || (typeof location !== 'undefined' && /[?&]static=1/.test(location.search) ? 'forced' : null);
  const f3d = typeof location !== 'undefined' && /[?&]force3d=1/.test(location.search); // QA only
  const why = force || (f3d ? null : shouldUseStatic());
  if (why) return showStatic(why);
  try { return run(root, c, showStatic, opts); } catch (e) { return showStatic('error'); }
}

function run(root, c, showStatic, opts = {}) {
  root.classList.add('lf-3d'); root.dataset.lfMode = '3d';
  const mobile = innerWidth < 700;
  root.innerHTML = `<div class="lf-stage"><div class="lf-bg"></div><canvas aria-hidden="true"></canvas><div class="lf-scene"><div class="lf-world">
<div class="lf-it" data-k="logo"><svg width="150" height="150" viewBox="0 0 64 64" fill="none" stroke="#dfe6f2" stroke-width="1.2" style="position:absolute;left:-75px;top:-75px;filter:drop-shadow(0 0 14px #9bb4ff)" aria-hidden="true"><path d="M32 4 60 32 32 60 4 32Z"/><path d="M32 14 50 32 32 50 14 32Z" opacity=".6"/></svg></div>
<div class="lf-it" data-k="hero"><div style="width:380px;left:-190px;top:-190px;text-align:right"><span class="lf-badge">${esc(c.badge)}</span><div class="lf-sub">${esc(c.role)}</div><h1 class="lf-big">${c.name.map(esc).join('<br>')}</h1><ul class="lf-lst">${c.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div></div>
<div class="lf-it" data-k="port"><div class="lf-glass" style="width:250px;height:290px;left:-125px;top:-145px"><img src="${esc(c.portraitSrc)}" alt="${esc(c.portraitAlt)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:saturate(.8) contrast(1.05)"></div></div>
<div class="lf-it" data-k="p1"><div class="lf-glass" style="width:370px;left:-185px;top:-120px"><div class="lf-sts">${c.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div></div></div>
<div class="lf-it" data-k="p2"><div class="lf-glass" style="width:370px;padding:22px 20px;left:-185px;top:-190px"><div class="lf-sub">${esc(c.whyKicker)}</div><h2 class="lf-big" style="font-size:34px">${esc(c.whyTitle)}</h2><ul class="lf-lst">${c.why.map(w => `<li><b>${esc(w[0])}</b><span>${esc(w[1])}</span></li>`).join('')}</ul></div></div>
<div class="lf-it" data-k="p3"><div class="lf-glass" style="width:370px;padding:22px 20px;left:-185px;top:-210px"><div class="lf-sub">${esc(c.svcKicker)}</div><h2 class="lf-big" style="font-size:30px">${esc(c.svcTitle)}</h2>${c.svc.map((s, i) => `<div class="lf-sv"><i>0${i + 1}</i><div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div></div>`).join('')}</div></div>
<div class="lf-it" data-k="p4"><div style="width:380px;left:-190px;top:-170px;text-align:right"><div class="lf-sub">${esc(c.ctaKicker)}</div><h2 class="lf-big" style="font-size:38px">${esc(c.ctaTitle)}</h2><div class="lf-sub" style="font:500 13px/1.8 Cairo,sans-serif;margin-top:8px">${esc(c.ctaText)}</div><a class="lf-cta" href="${esc(c.contactHref)}">${esc(c.contactLabel)}</a><a class="lf-cta o" href="${esc(c.bookHref)}">${esc(c.bookLabel)}</a></div></div>
</div></div><div class="lf-flash"></div><div class="lf-vig"></div>
<div class="lf-top"${opts.hideTop?' hidden':''}><div style="display:flex;align-items:center;gap:9px"><svg width="30" height="30" viewBox="0 0 64 64" fill="none" stroke="#dfe6f2" stroke-width="3" aria-hidden="true"><path d="M32 4 60 32 32 60 4 32Z"/></svg><div><b style="font:700 14px Tajawal,sans-serif">${esc(c.brand)}</b><small style="display:block;font:500 8px Cairo,sans-serif;letter-spacing:.12em;color:#9fb0c6">${esc(c.brandSub)}</small></div></div><a class="lf-pill" href="${esc(c.bookHref)}">${esc(c.bookLabel)}</a></div>
<button class="lf-skip" type="button">عرض بدون حركة</button><div class="lf-hint">${esc(c.hint)}</div></div>`;
  const $ = s => root.querySelector(s), stage = $('.lf-stage'), world = $('.lf-world'), flash = $('.lf-flash'), top = $('.lf-top'), hint = $('.lf-hint');
  const cv = $('canvas'), cx = cv.getContext('2d');
  const items = {}; root.querySelectorAll('[data-k]').forEach(e => items[e.dataset.k] = e);
  const K = [[0, 0], [3.4, 300], [4.4, 420], [7, 450], [8.4, 1500], [10.6, 1540], [12, 2600], [13.8, 2640], [15.2, 3700], [16.8, 3740], [18, 4800], [20.5, 4850]];
  const DUR = 20.5;
  const cam = t => { for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i]; return a[1] + (b[1] - a[1]) * sm((t - a[0]) / (b[0] - a[0])); } return K[K.length - 1][1]; };
  const I = [['logo', 380, 0, -40, 0], ['hero', 1050, 0, 40, 0], ['port', 1500, 60, -470, -14], ['p1', 2100, 0, 120, 0], ['p2', 3200, 0, 40, 0], ['p3', 4300, 0, 40, 0], ['p4', 5400, 0, 40, 0]];
  const S = [[900, -230, -300, 20, 120, 170], [1300, 200, 260, -25, 140, 200], [1900, -250, 180, 30, 110, 150], [2600, 230, -220, -20, 150, 210], [3000, -220, 330, 25, 120, 160], [3700, 240, 150, -30, 130, 190], [4000, -240, -260, 20, 140, 180], [4900, 210, -280, -25, 120, 160], [5000, -230, 280, 30, 110, 150]];
  S.forEach((s, i) => { const d = document.createElement('div'); d.className = 'lf-it'; d.dataset.k = 's' + i; d.innerHTML = `<div class="lf-shard" style="width:${s[4]}px;height:${s[5]}px;left:${-s[4] / 2}px;top:${-s[5] / 2}px" aria-hidden="true"></div>`; world.appendChild(d); items['s' + i] = d; });
  const NP = mobile ? 110 : 220;
  const P = Array.from({ length: NP }, (_, i) => { const r = n => { const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); }; return { x: (r(1) - .5) * 900, y: (r(2) - .5) * 1300, z: r(3) * 5600, c: r(4) }; });
  let W = 0, H = 0, k = 1, dpr = 1;
  const resize = () => { W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2); cv.width = W * dpr; cv.height = H * dpr; k = W > 700 ? Math.max(1, Math.min(1.8, H / 560)) : Math.max(.8, Math.min(1.3, Math.min(W / 430, H / 760))); };
  resize();
  let target = 0, cur = 0, visible = true, raf = 0, prev = -1;
  const onScroll = () => { const r = root.getBoundingClientRect(); const span = root.offsetHeight - stage.clientHeight; target = Math.min(1, Math.max(0, -r.top / Math.max(1, span))); };
  const frame = () => {
    raf = 0; if (!visible || document.hidden) return;
    cur += (target - cur) * .12; if (Math.abs(target - cur) < .00005) cur = target;
    const t = cur * DUR, c1 = cam(t), c2 = cam(t - .08), spd = Math.abs(c1 - c2) / .08;
    if (Math.abs(t - prev) > 1e-5 || prev < 0) { paint(t, c1, spd); prev = t; }
    if (cur !== target) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function place(id, wz, px, py, ry, c1, spd) {
    const el = items[id], d = wz - c1; let op = sm((1500 - d) / 450) * sm((d - 170) / 260);
    if (id === 'logo') op = sm((d - 60) / 200);
    const near = Math.max(0, Math.min(1, (d - 600) / 1100));
    el.style.opacity = op; el.style.visibility = op < .01 ? 'hidden' : 'visible';
    el.style.filter = `blur(${Math.max(0, (d - 800) / 330) + Math.max(0, (380 - d) / 90)}px)`;
    el.style.transform = `translate3d(${px * (.4 + near)}px,${py * (.3 + near * .7)}px,${600 - d}px) rotateY(${ry * near}deg)`;
    el.style.pointerEvents = (id === 'p4' && d < 900) ? 'auto' : 'none';
  }
  function paint(t, c1, spd) {
    world.style.transform = `scale(${k}) rotateY(${Math.sin(t * .5) * 1.6}deg) rotateX(${Math.sin(t * .37) * .8}deg)`;
    I.forEach(a => place(a[0], a[1], a[2], a[3], a[4], c1, spd));
    S.forEach((s, i) => place('s' + i, s[0], s[1], s[2], s[3], c1, spd));
    const sp = Math.min(5, spd / 90);
    root.querySelectorAll('.lf-big').forEach(e => e.style.textShadow = `${-sp}px 0 #ff3b6b99,${sp}px 0 #3bd1ff99,0 0 40px #8fb0ff66`);
    const fl = Math.max(0, 1 - Math.abs(t - 3.15) / .55); flash.style.opacity = fl * fl * .95;
    top.style.opacity = sm((t - 3.2) / .8); hint.style.opacity = 1 - sm(t / 1.5);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    const f = 800 * k, ox = W / 2, oy = H * .45;
    P.forEach(p => { const d = (((p.z - c1) % 5600) + 5600) % 5600; if (d < 120) return; const q = f / (d + 200), sx = ox + p.x * q, sy = oy + p.y * q; if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) return; const q2 = f / (d + 200 + spd * 1.8), ex = ox + p.x * q2, ey = oy + p.y * q2; cx.globalAlpha = Math.min(.9, q * .9) * (.5 + .5 * p.c); cx.strokeStyle = p.c > .6 ? '#b9a8ff' : '#a8d4ff'; cx.lineWidth = Math.max(.6, q * 1.6); cx.beginPath(); cx.moveTo(ex, ey); cx.lineTo(sx, sy); cx.stroke(); });
  }
  const sc = () => { onScroll(); kick(); };
  const rs = () => { resize(); prev = -1; sc(); };
  addEventListener('scroll', sc, { passive: true }); addEventListener('resize', rs);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }); io.observe(root);
  let cleaned = false;
  const destroy = () => { if (cleaned) return; cleaned = true; cancelAnimationFrame(raf); removeEventListener('scroll', sc); removeEventListener('resize', rs); io.disconnect(); root.innerHTML = ''; root.classList.remove('lf-3d', 'lf-static'); };
  $('.lf-skip').addEventListener('click', () => { destroy(); showStatic('user'); });
  onScroll(); cur = target; prev = -1; paint(cur * DUR, cam(cur * DUR), 0); kick();
  return destroy;
}
