/* Azim Buildwell — site interactions */
(() => {
  const d = document, w = window, root = d.documentElement;
  root.classList.remove('no-js');
  const reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = '919497189212';
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const ss = { get(k) { try { return sessionStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch (e) {} } };
  const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7.5-4.6-9.2-9.4A5 5 0 0 1 12 6a5 5 0 0 1 9.2 4.6C19.5 15.4 12 20 12 20z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- Missing image fallback ---------- */
  const markMissing = img => { img.classList.add('missing'); if (img.closest('.logo')) img.closest('.logo').classList.add('noimg'); };
  $$('img').forEach(img => { if (img.complete && img.naturalWidth === 0) markMissing(img); img.addEventListener('error', () => markMissing(img)); });

  /* ---------- Preloader (first visit per session) ---------- */
  const loader = $('.loader');
  const startPage = () => { d.body.classList.add('ready'); runReveal(); };
  if (loader) {
    if (ss.get('abw-seen') || reduce) { loader.remove(); requestAnimationFrame(startPage); }
    else { ss.set('abw-seen', 1); w.addEventListener('load', () => setTimeout(() => { loader.classList.add('done'); setTimeout(startPage, 200); setTimeout(() => loader.remove(), 1200); }, 900)); setTimeout(() => { if (d.body.contains(loader)) { loader.classList.add('done'); startPage(); } }, 2500); }
  } else requestAnimationFrame(startPage);

  /* ---------- Loading screen plays the logo ---------- */
  if (loader && d.body.contains(loader)) loader.classList.add('play');

  /* ---------- Page transition: navy panel with the logo drawing itself ---------- */
  const curtain = $('.curtain');
  if (curtain && !reduce) {
    if (ss.get('abw-curtain')) {
      ss.set('abw-curtain', '');
      curtain.style.transition = 'none'; curtain.classList.add('in', 'hold');
      $$('.curtain__panel,.curtain__logo', curtain).forEach(el => el.style.transition = 'none');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        $$('.curtain__panel,.curtain__logo', curtain).forEach(el => el.style.transition = '');
        setTimeout(() => { curtain.classList.add('out'); setTimeout(() => curtain.classList.remove('in', 'out', 'hold', 'play'), 800); }, 260);
      }));
    }
    const leave = href => {
      curtain.classList.remove('out', 'hold'); curtain.classList.add('in', 'play'); ss.set('abw-curtain', 1);
      setTimeout(() => { location.href = href; }, 950);
    };
    w.abwLeave = leave;
    d.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href'); if (!href || href.startsWith('#') || /^(mailto|tel|https?:|javascript)/i.test(href)) return;
      e.preventDefault(); leave(href);
    });
    w.addEventListener('pageshow', e => { if (e.persisted) curtain.classList.remove('in', 'out', 'play', 'hold'); });
  }

  /* ---------- Header, progress, back to top ---------- */
  const hdr = $('.hdr'), bar = $('.progress'), top = $('.totop');
  let lastY = 0;
  const onScroll = () => {
    const y = w.scrollY, h = root.scrollHeight - innerHeight, p = h > 0 ? y / h : 0;
    if (hdr) { hdr.classList.toggle('scrolled', y > 30); hdr.classList.toggle('hide', y > 500 && y > lastY && !d.body.classList.contains('menu-open')); }
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (top) { top.classList.toggle('show', y > 600); top.style.setProperty('--p', p.toFixed(3)); }
    lastY = y;
  };
  w.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top && top.addEventListener('click', () => w.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger');
  burger && burger.addEventListener('click', () => {
    const open = d.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
    $$('.mnav__links a').forEach((a, i) => a.querySelectorAll('span,small').forEach(x => x.style.transitionDelay = open ? (0.3 + i * 0.045) + 's' : '0s'));
  });
  d.addEventListener('keydown', e => { if (e.key === 'Escape') { d.body.classList.remove('menu-open'); burger && burger.setAttribute('aria-expanded', false); closeLb(); } });

  /* ---------- Menu photo preview ---------- */
  const mImg = $('.mnav__img img');
  $$('.mnav__links a').forEach(a => a.addEventListener('mouseenter', () => {
    if (!mImg || mImg.dataset.cur === a.dataset.img) return;
    mImg.dataset.cur = a.dataset.img; mImg.style.opacity = 0;
    setTimeout(() => { mImg.src = a.dataset.img; mImg.onload = () => { mImg.style.opacity = 1; }; }, 220);
  }));

  /* ---------- Featured photo grows to full screen ---------- */
  const xp = $('.xp');
  /* ---------- Projects slide sideways while the section is pinned (eased) ---------- */
  const hs = $('.hs'), hsTrack = hs && $('.hs__track', hs);
  let hsOn = false, hsX = 0, hsT = 0;
  const hsLayout = () => {
    if (!hs) return;
    hsOn = !reduce && innerWidth > 900;
    hs.classList.toggle('native', !hsOn);
    hs.style.height = hsOn ? (hsTrack.scrollWidth - innerWidth + innerHeight * 1.05) + 'px' : '';
    if (!hsOn) { hsTrack.style.transform = ''; hsX = hsT = 0; }
  };
  const hsTarget = () => {
    if (!hsOn) return;
    const r = hs.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    hsT = -(hsTrack.scrollWidth - innerWidth) * p; hs.style.setProperty('--hp', p.toFixed(3));
  };
  const hsGlide = () => { if (hsOn) { hsX += (hsT - hsX) * 0.1; if (Math.abs(hsT - hsX) < 0.2) hsX = hsT; hsTrack.style.transform = `translate3d(${hsX.toFixed(2)}px,0,0)`; } requestAnimationFrame(hsGlide); };
  requestAnimationFrame(hsGlide);

  const scenes = () => {
    const vh = innerHeight;
    hsTarget();
    if (xp && !reduce) {
      const r = xp.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const e = 1 - Math.pow(1 - Math.min(1, p / 0.7), 3), narrow = innerWidth < 800;
      xp.style.setProperty('--it', (narrow ? 30 - 12 * e : 24 * (1 - e)).toFixed(2) + '%');
      xp.style.setProperty('--ix', ((narrow ? 8 : 28) * (1 - e)).toFixed(2) + '%');
      xp.style.setProperty('--rr', (narrow ? 18 : 28 * (1 - e)).toFixed(1) + 'px');
      xp.style.setProperty('--s', (1.3 - 0.3 * e).toFixed(3));
      xp.style.setProperty('--o', Math.min(1, Math.max(0, (p - 0.62) / 0.22)).toFixed(3));
    } else if (xp) { xp.style.setProperty('--it', '0%'); xp.style.setProperty('--ix', '0%'); xp.style.setProperty('--o', '1'); xp.style.setProperty('--s', '1'); xp.style.setProperty('--rr', '0px'); }
  };
  let sTick = false;
  w.addEventListener('scroll', () => { if (!sTick) { sTick = true; requestAnimationFrame(() => { scenes(); sTick = false; }); } }, { passive: true });
  w.addEventListener('resize', () => { hsLayout(); scenes(); });
  w.addEventListener('load', () => { hsLayout(); scenes(); });
  hsLayout(); scenes();

  /* ---------- Split headings ---------- */
  $$('.split').forEach(el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(d.createTextNode(' ')); return; }
            const wd = d.createElement('span'); wd.className = 'w';
            const inner = d.createElement('span'); inner.textContent = t; inner.style.setProperty('--i', i++);
            wd.appendChild(inner); frag.appendChild(wd);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.matches('svg')) walk(n);
      });
    };
    walk(el);
  });

  /* ---------- Reveal on scroll ---------- */
  /* every counter starts from 0 until it is first seen */
  if (!reduce) $$('[data-count]').forEach(el => { const suf = el.dataset.suffix || ''; el.innerHTML = '0' + (suf ? (el.hasAttribute('data-sup') ? `<sup>${esc(suf)}</sup>` : esc(suf)) : ''); });
  function runReveal() {
    const els = $$('[data-reveal], .split, .tl__item, [data-count], .ftr__big');
    if (!('IntersectionObserver' in w) || reduce) { els.forEach(el => { el.classList.add('in'); if (el.dataset.count) count(el, true); }); return; }
    /* clip-path hides an element from IntersectionObserver, so clip reveals watch their parent */
    const proxy = new Map();
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      (proxy.get(e.target) || [e.target]).forEach(t => { t.classList.add('in'); if (t.dataset.count) count(t); });
      io.unobserve(e.target);
    }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => {
      if (el.dataset.reveal === 'clip' && el.parentElement) { const p = el.parentElement; proxy.set(p, [...(proxy.get(p) || []), el]); io.observe(p); }
      else io.observe(el);
    });
  }

  /* ---------- Counters ---------- */
  function count(el, instant) {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    const set = v => el.innerHTML = v + (suf ? (el.hasAttribute('data-sup') ? `<sup>${esc(suf)}</sup>` : esc(suf)) : '');
    if (instant) return set(end);
    const t0 = performance.now(), dur = 1800;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); set(Math.round(end * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- Parallax ---------- */
  const px = $$('[data-parallax]');
  if (px.length && !reduce) {
    let tick = false;
    const run = () => { px.forEach(el => { const r = el.getBoundingClientRect(), s = +el.dataset.parallax || .1; const off = (r.top + r.height / 2 - innerHeight / 2) * s; el.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`; }); tick = false; };
    w.addEventListener('scroll', () => { if (!tick) { requestAnimationFrame(run); tick = true; } }, { passive: true }); run();
  }

  /* ---------- Magnetic buttons & card spotlight ---------- */
  if (!reduce && w.matchMedia('(hover:hover)').matches) {
    $$('.btn, .circ').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
    d.addEventListener('mousemove', e => { const c = e.target.closest && e.target.closest('.fcard'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    $$('[data-tilt]').forEach(c => {
      c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`; });
      c.addEventListener('mouseleave', () => c.style.transform = '');
    });
  }

  /* ---------- Timeline progress ---------- */
  const tl = $('.tl');
  if (tl) {
    const line = $('.tl__line i', tl);
    const upd = () => { const r = tl.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height)); line.style.setProperty('--p', p.toFixed(3)); };
    w.addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* ---------- Tabs with sliding pill ---------- */
  $$('.tabs').forEach(tabs => {
    const pill = d.createElement('span'); pill.className = 'pill'; tabs.prepend(pill);
    const move = t => { pill.style.left = t.offsetLeft + 'px'; pill.style.top = t.offsetTop + 'px'; pill.style.width = t.offsetWidth + 'px'; pill.style.height = t.offsetHeight + 'px'; };
    const btns = $$('.tab', tabs);
    btns.forEach(b => b.addEventListener('click', () => { btns.forEach(x => x.setAttribute('aria-selected', x === b)); move(b); tabs.dispatchEvent(new CustomEvent('tabchange', { detail: b.dataset.v })); }));
    const cur = btns.find(b => b.getAttribute('aria-selected') === 'true') || btns[0];
    requestAnimationFrame(() => move(cur)); w.addEventListener('resize', () => move(btns.find(b => b.getAttribute('aria-selected') === 'true')));
    d.fonts && d.fonts.ready.then(() => move(btns.find(b => b.getAttribute('aria-selected') === 'true')));
  });

  /* ---------- Hero search ---------- */
  const sf = $('#heroSearch');
  if (sf) {
    let mode = 'buy';
    const tabs = $('.tabs', sf.closest('.search__box'));
    const budget = $('#sBudget');
    const opts = { buy: [['', 'Any budget'], ['5000000', 'Up to ₹50 L'], ['10000000', 'Up to ₹1 Cr'], ['20000000', 'Up to ₹2 Cr'], ['99999999999', '₹2 Cr +']], rent: [['', 'Any rent'], ['20000', 'Up to ₹20k'], ['40000', 'Up to ₹40k'], ['99999999', '₹40k +']], build: [['', 'Plot ready?'], ['yes', 'I have a plot'], ['no', 'Help me find one']], sell: [['', 'Property type'], ['Apartment', 'Apartment'], ['Villa', 'Villa / house'], ['Plot', 'Plot']] };
    const fill = () => { budget.innerHTML = opts[mode].map(o => `<option value="${o[0]}">${o[1]}</option>`).join(''); $('#sBudgetL').textContent = mode === 'buy' ? 'Budget' : mode === 'rent' ? 'Monthly rent' : mode === 'build' ? 'Your plot' : 'Property'; };
    tabs && tabs.addEventListener('tabchange', e => { mode = e.detail; fill(); });
    fill();
    sf.addEventListener('submit', e => {
      e.preventDefault();
      const loc = $('#sLoc').value, type = $('#sType').value, b = budget.value;
      const q = new URLSearchParams(); if (loc) q.set('loc', loc); if (type) q.set('type', type); if (b) q.set('max', b);
      const page = { buy: 'buy.html', rent: 'rent.html', build: 'build.html', sell: 'sell.html' }[mode];
      const url = page + (q.toString() && (mode === 'buy' || mode === 'rent') ? '?' + q : '') + (mode === 'build' || mode === 'sell' ? '#enquire' : '#listings');
      if (w.abwLeave) w.abwLeave(url); else location.href = url;
    });
  }

  /* ---------- Listings (sample data — replace from CMS) ---------- */
  const L = [
    { id: 1, mode: 'buy', title: '4 BHK contemporary villa', loc: 'Palarivattom', type: 'Villa', price: 21500000, beds: 4, baths: 4, sqft: 3200, img: 'himal-residence.jpg', tag: 'Ready to move' },
    { id: 2, mode: 'buy', title: '2 BHK apartment near High Court', loc: 'Ernakulam North', type: 'Apartment', price: 6800000, beds: 2, baths: 2, sqft: 1050, img: 'fas-lovedale.jpg', tag: 'Resale' },
    { id: 3, mode: 'buy', title: '2 BHK boutique apartment', loc: 'Pachalam', type: 'Apartment', price: 5900000, beds: 2, baths: 2, sqft: 980, img: 'fas-grandeur.jpg', tag: 'New', isNew: 1 },
    { id: 4, mode: 'buy', title: '3 BHK furnished apartment', loc: 'Kakkanad', type: 'Apartment', price: 9400000, beds: 3, baths: 3, sqft: 1580, img: 'tata-tritvam.jpg', tag: 'Interiors done' },
    { id: 5, mode: 'buy', title: '4 BHK renovated family home', loc: 'Chembumukku', type: 'Villa', price: 16500000, beds: 4, baths: 3, sqft: 2600, img: 'nandanam.jpg', tag: 'Renovated' },
    { id: 6, mode: 'buy', title: '8 cent residential plot', loc: 'Kakkanad', type: 'Plot', price: 7200000, beds: 0, baths: 0, sqft: 3485, img: 'imutsa-walk.jpg', tag: 'Clear title' },
    { id: 7, mode: 'rent', title: '2 BHK family apartment', loc: 'Pachalam', type: 'Apartment', price: 22000, beds: 2, baths: 2, sqft: 980, img: 'fas-grandeur.jpg', tag: 'Semi-furnished' },
    { id: 8, mode: 'rent', title: '3 BHK furnished apartment', loc: 'Kakkanad', type: 'Apartment', price: 38000, beds: 3, baths: 3, sqft: 1580, img: 'tata-tritvam.jpg', tag: 'Fully furnished', isNew: 1 },
    { id: 9, mode: 'rent', title: '1 BHK near High Court', loc: 'Ernakulam North', type: 'Apartment', price: 15000, beds: 1, baths: 1, sqft: 620, img: 'fas-lovedale.jpg', tag: 'Unfurnished' },
    { id: 10, mode: 'rent', title: '4 BHK independent house', loc: 'Palarivattom', type: 'Villa', price: 65000, beds: 4, baths: 4, sqft: 3000, img: 'himal-residence.jpg', tag: 'Gated' },
    { id: 11, mode: 'rent', title: 'Studio / performance space', loc: 'Kakkanad', type: 'Commercial', price: 45000, beds: 0, baths: 1, sqft: 1400, img: 'imutsa.jpg', tag: 'Commercial' },
    { id: 12, mode: 'rent', title: '3 BHK family home', loc: 'Chembumukku', type: 'Villa', price: 32000, beds: 3, baths: 3, sqft: 1900, img: 'nandanam.jpg', tag: 'Pet friendly' }
  ];
  const lgrid = $('#listings-grid');
  if (lgrid) {
    const mode = lgrid.dataset.mode, IMG = lgrid.dataset.img || 'assets/img/';
    const fLoc = $('#fLoc'), fType = $('#fType'), fMax = $('#fMax'), fBeds = $('#fBeds'), cnt = $('#lcount');
    const favs = new Set(ls.get('abw-favs') || []);
    const qs = new URLSearchParams(location.search);
    if (qs.get('loc') && fLoc) fLoc.value = qs.get('loc');
    if (qs.get('type') && fType) fType.value = qs.get('type');
    if (qs.get('max') && fMax) { const o = [...fMax.options].find(o => +o.value >= +qs.get('max')); if (o) fMax.value = o.value; }
    if (lgrid.dataset.loc && fLoc) fLoc.value = lgrid.dataset.loc;
    const fmtPrice = n => mode === 'rent' ? inr(n) + '<small> /month</small>' : n >= 1e7 ? '₹' + (n / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : '₹' + (n / 1e5).toFixed(1).replace(/\.0$/, '') + ' L';
    const render = () => {
      const list = L.filter(x => x.mode === mode && (!fLoc || !fLoc.value || x.loc === fLoc.value) && (!fType || !fType.value || x.type === fType.value) && (!fMax || !fMax.value || x.price <= +fMax.value) && (!fBeds || !fBeds.value || x.beds >= +fBeds.value));
      if (cnt) cnt.textContent = `${list.length} ${list.length === 1 ? 'home' : 'homes'} found`;
      lgrid.innerHTML = list.length ? list.map((x, i) => `
        <article class="lcard" style="--d:${i * 0.07}s">
          <div class="media"><img src="${IMG + esc(x.img.replace('.jpg', '.webp'))}" srcset="${IMG + esc(x.img.replace('.jpg', '-800.webp'))} 800w, ${IMG + esc(x.img.replace('.jpg', '.webp'))} 1400w" sizes="(max-width: 620px) 100vw, 33vw" alt="${esc(x.title)} in ${esc(x.loc)}, Kochi" loading="lazy" onerror="this.classList.add('missing')">
            <span class="lcard__tag ${x.isNew ? 'new' : ''}">${esc(x.tag)}</span>
            <button class="lcard__fav" aria-label="Save ${esc(x.title)}" aria-pressed="${favs.has(x.id)}" data-id="${x.id}">${ICON.heart}</button></div>
          <div class="lcard__body">
            <div class="lcard__price">${fmtPrice(x.price)}</div>
            <h3>${esc(x.title)}</h3>
            <div class="lcard__loc">${ICON.pin}${esc(x.loc)}, Kochi</div>
            <div class="lcard__specs">${x.beds ? `<span><b>${x.beds}</b> Beds</span>` : ''}${x.baths ? `<span><b>${x.baths}</b> Baths</span>` : ''}<span><b>${x.sqft.toLocaleString('en-IN')}</b> sq.ft</span><span>${esc(x.type)}</span></div>
            <div class="lcard__cta"><a class="btn btn--sm" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hi Azim Buildwell, I'm interested in "${x.title}" at ${x.loc} (ref #${x.id}). Please share details.`)}" target="_blank" rel="noopener">Enquire ${ICON.arrow}</a></div>
          </div>
        </article>`).join('') : `<div class="empty"><h3>No homes match yet</h3><p>Tell us what your family needs and we'll find it for you.</p><a class="btn mt" href="contact.html">Share your requirement ${ICON.arrow}</a></div>`;
      $$('img', lgrid).forEach(img => img.addEventListener('error', () => img.classList.add('missing')));
    };
    [fLoc, fType, fMax, fBeds].forEach(f => f && f.addEventListener('change', render));
    lgrid.addEventListener('click', e => { const b = e.target.closest('.lcard__fav'); if (!b) return; const id = +b.dataset.id; favs.has(id) ? favs.delete(id) : favs.add(id); ls.set('abw-favs', [...favs]); b.setAttribute('aria-pressed', favs.has(id)); });
    $('#fReset') && $('#fReset').addEventListener('click', () => { [fLoc, fType, fMax, fBeds].forEach(f => f && (f.value = '')); render(); });
    render();
  }

  /* ---------- Project filter ---------- */
  $$('[data-filter-group]').forEach(g => {
    const grid = $(g.dataset.filterGroup);
    g.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
      const f = b.dataset.f;
      $$('.pcard', grid).forEach((c, i) => {
        const show = f === 'all' || c.dataset.cat.includes(f);
        if (show) { c.classList.remove('hide'); c.animate && !reduce && c.animate([{ opacity: 0, transform: 'translateY(30px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: i * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }); }
        else c.classList.add('hide');
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lb = $('.lb');
  let lastFocus;
  function closeLb() { if (lb && lb.classList.contains('open')) { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); lastFocus && lastFocus.focus(); } }
  if (lb) {
    d.addEventListener('click', e => {
      const b = e.target.closest('[data-project]'); if (!b) return;
      const c = b.closest('.pcard'); lastFocus = b;
      $('.lb__img', lb).src = c.dataset.full || $('img', c).src; $('.lb__img', lb).alt = $('img', c).alt; $('.lb__img', lb).classList.toggle('missing', $('img', c).classList.contains('missing'));
      $('.lb__cat', lb).textContent = c.dataset.year; $('.lb__t', lb).textContent = $('h3', c).textContent;
      $('.lb__d', lb).textContent = c.dataset.desc; $('.lb__loc', lb).textContent = c.dataset.loc; $('.lb__type', lb).textContent = c.dataset.type; $('.lb__yr', lb).textContent = c.dataset.year.replace(/\D+/g, '');
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); $('.lb__x', lb).focus();
    });
    lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb__x')) closeLb(); });
  }

  /* ---------- Founder: quote words light up as you scroll, layers drift with the mouse ---------- */
  $$('.words').forEach(el => {
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = d.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(' '); else { const s = d.createElement('span'); s.className = 'wd'; s.textContent = t; f.append(s); } }); c.replaceWith(f); }
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    const wds = $$('.wd', el);
    const upd = () => { const r = el.getBoundingClientRect(), p = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.88 - r.top) / (r.height + innerHeight * 0.32))); const k = Math.round(p * wds.length); wds.forEach((s, i) => s.classList.toggle('on', i < k)); };
    w.addEventListener('scroll', upd, { passive: true }); upd();
  });
  const fx = $('.fx');
  if (fx && !reduce && w.matchMedia('(hover:hover)').matches) {
    const layers = $$('[data-depth]', fx);
    fx.addEventListener('mousemove', e => { const r = fx.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; layers.forEach(l => { const k = +l.dataset.depth; l.style.translate = `${(x * k).toFixed(1)}px ${(y * k).toFixed(1)}px`; }); });
    fx.addEventListener('mouseleave', () => layers.forEach(l => l.style.translate = '0 0'));
  }

  /* ---------- Testimonials: endless auto-scroll, drag/swipe, arrows ---------- */
  [['.tst', '.tst__track', '.tcard', 0.45]].forEach(([rs, ts, cs, spd]) => $$(rs).forEach(t => {
    const tr = $(ts, t); if (!tr) return;
    const cards = $$(cs, tr), per = cards.length / 3;
    const setW = () => cards[per] ? cards[per].offsetLeft - cards[0].offsetLeft : tr.scrollWidth / 3;
    let pos = 0, hold = 0, speed = reduce ? 0 : spd, moved = 0;
    const sync = () => { pos = tr.scrollLeft; };
    requestAnimationFrame(() => { pos = setW(); tr.scrollLeft = pos; });
    const pause = ms => { hold = performance.now() + ms; };
    const loop = () => {
      const W = setW();
      if (performance.now() > hold && speed) { pos += speed; tr.scrollLeft = pos; }
      else pos = tr.scrollLeft;
      if (pos >= W * 2) { pos -= W; tr.scrollLeft = pos; }
      if (pos < W * 0.5) { pos += W; tr.scrollLeft = pos; }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    const step = () => (cards[0] ? cards[0].offsetWidth + 24 : 400);
    $('.prev', t) && $('.prev', t).addEventListener('click', () => { pause(1600); tr.scrollBy({ left: -step(), behavior: 'smooth' }); });
    $('.next', t) && $('.next', t).addEventListener('click', () => { pause(1600); tr.scrollBy({ left: step(), behavior: 'smooth' }); });
    tr.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pause(1500); }, { passive: true });
    tr.addEventListener('touchstart', () => pause(2500), { passive: true });
    tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { pause(1600); tr.scrollBy({ left: e.key === 'ArrowRight' ? step() : -step(), behavior: 'smooth' }); } });
    /* mouse drag to slide */
    let dx = null, startL = 0;
    tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dx = e.clientX; startL = tr.scrollLeft; moved = 0; pause(100000); });
    w.addEventListener('pointermove', e => { if (dx === null) return; moved = Math.abs(e.clientX - dx); if (moved > 6) tr.classList.add('dragging'); tr.scrollLeft = startL - (e.clientX - dx); });
    tr.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    w.addEventListener('pointerup', () => { if (dx === null) return; dx = null; tr.classList.remove('dragging'); sync(); pause(1200); });
  }));

  /* ---------- Why families choose us: cards orbit the centre ---------- */
  const orbit = $('.orbit');
  if (orbit) {
    const oc = $$('.ocard', orbit); let ang = 0, last = performance.now(), slow = false, seen = false;
    orbit.addEventListener('mouseenter', () => slow = true); orbit.addEventListener('mouseleave', () => slow = false);
    new IntersectionObserver(es => es.forEach(e => seen = e.isIntersecting)).observe(orbit);
    const spin = now => {
      const dt = Math.min(64, now - last); last = now;
      if (innerWidth > 1000 && !reduce) {
        if (seen) ang += dt * (slow ? 0.0012 : 0.0055);
        const W = orbit.clientWidth, H = orbit.clientHeight, rx = W * 0.42, ry = (H - 40) * 0.387;
        oc.forEach((c, i) => {
          const a = (ang + i * 60) * Math.PI / 180, x = Math.cos(a) * rx, y = Math.sin(a) * ry, depth = (Math.sin(a) + 1) / 2;
          c.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${(0.9 + depth * 0.12).toFixed(3)})`;
          c.style.zIndex = 2 + Math.round(depth * 10);
          c.style.opacity = (0.82 + depth * 0.18).toFixed(2);
        });
      }
      requestAnimationFrame(spin);
    };
    requestAnimationFrame(spin);
  }

  /* ---------- FAQ: smooth open and close (animates the whole box, no jump) ---------- */
  $$('.faq details').forEach(dt => {
    const sm = $('summary', dt); let anim = null;
    const run = (from, to, done) => {
      anim && anim.cancel();
      dt.style.overflow = 'hidden';
      anim = dt.animate({ height: [from + 'px', to + 'px'] }, { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' });
      anim.onfinish = () => { anim = null; done && done(); dt.style.height = dt.style.overflow = ''; };
      anim.oncancel = () => { anim = null; };
    };
    sm.addEventListener('click', e => {
      if (reduce || !dt.animate) return;
      e.preventDefault();
      const start = dt.offsetHeight;
      if (dt.open && !dt.classList.contains('closing')) {
        dt.classList.add('closing');
        const end = sm.offsetHeight + (dt.offsetHeight - dt.clientHeight);
        dt.style.height = end + 'px';
        run(start, end, () => { dt.open = false; dt.classList.remove('closing'); });
      } else {
        dt.classList.remove('closing');
        dt.style.height = start + 'px'; dt.open = true;
        const end = sm.offsetHeight + $('.ans', dt).offsetHeight + (dt.offsetHeight - dt.clientHeight);
        dt.style.height = end + 'px';
        run(start, end);
      }
    });
  });

  /* ---------- EMI calculator ---------- */
  const emi = $('#emi');
  if (emi) {
    const P = $('#ePrice'), D = $('#eDown'), R = $('#eRate'), T = $('#eYears');
    const paint = i => i.style.setProperty('--v', ((i.value - i.min) / (i.max - i.min) * 100) + '%');
    const calc = () => {
      [P, D, R, T].forEach(paint);
      const price = +P.value, loan = price * (1 - D.value / 100), r = R.value / 1200, n = T.value * 12;
      const m = r ? loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : loan / n;
      const total = m * n, interest = total - loan;
      $('#oPrice').textContent = price >= 1e7 ? '₹' + (price / 1e7).toFixed(2) + ' Cr' : '₹' + (price / 1e5).toFixed(0) + ' L';
      $('#oDown').textContent = D.value + '% · ' + inr(price * D.value / 100);
      $('#oRate').textContent = (+R.value).toFixed(1) + '%';
      $('#oYears').textContent = T.value + ' years';
      $('#oEmi').textContent = inr(m);
      $('#oLoan').textContent = inr(loan); $('#oInt').textContent = inr(interest); $('#oTotal').textContent = inr(total);
      const c = 2 * Math.PI * 50, share = total ? loan / total : 0;
      $('#eFg').style.strokeDasharray = `${(c * share).toFixed(1)} ${c.toFixed(1)}`;
    };
    [P, D, R, T].forEach(i => i.addEventListener('input', calc)); calc();
  }

  /* ---------- Forms → WhatsApp (works without a server) ---------- */
  $$('form[data-wa]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      const lines = [`*${f.dataset.wa}* — azimbuildwell.com`];
      $$('input,select,textarea', f).forEach(i => { if (i.name && i.value) lines.push(`${i.dataset.label || i.name}: ${i.value}`); });
      const url = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
      f.classList.add('sent');
      const a = $('.form__ok a', f); if (a) a.href = url;
      w.open(url, '_blank', 'noopener');
    });
    const again = $('.form__again', f); again && again.addEventListener('click', () => { f.reset(); f.classList.remove('sent'); });
  });

  /* ---------- Footer year ---------- */
  $$('[data-curyear]').forEach(el => el.textContent = new Date().getFullYear());
})();
