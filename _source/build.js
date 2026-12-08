/* Azim Buildwell — static site generator.
   Run:  node src/build.js   → writes HTML pages into /site
   Shared header/footer/SEO live here so every page stays consistent.
   When you move to a CMS, each `pages[...]` entry maps 1:1 to a CMS page/template. */
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..');
const SITE = 'https://azimbuildwell.com/';
const IMG = 'assets/img/';
const BIZ = {
  name: 'Azim Buildwell Homes and Interiors', short: 'Azim Buildwell',
  phone: '+91 94971 89212', tel: '+919497189212', wa: '919497189212', email: 'azimbuildwell@gmail.com',
  insta: 'https://www.instagram.com/azim.buildwell/',
  addr: ['No. 43/1183, 1st Floor, Above Union Bank', 'Chembumukku Branch, Parakkattu Temple Road', 'Chembumukku, Kochi, Kerala 682021'],
};

/* ---------- Icons ---------- */
const sv = (p, f) => `<svg viewBox="0 0 24 24" fill="${f ? 'currentColor' : 'none'}" stroke="${f ? 'none' : 'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  left: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  down: sv('<path d="m6 9 6 6 6-6"/>'),
  key: sv('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>'),
  tag: sv('<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>'),
  home: sv('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  crane: sv('<path d="M4 21V5h2M6 5h14l-3 4M6 5l4 4H6M17 9v4"/><rect x="15" y="13" width="4" height="3"/><path d="M2 21h8"/>'),
  sofa: sv('<path d="M4 12V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>'),
  tools: sv('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
  shield: sv('<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
  wallet: sv('<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/><path d="M6 6V4h12v2"/>'),
  users: sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5"/>'),
  eye: sv('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  ruler: sv('<path d="m3 17 14-14 4 4L7 21z"/><path d="m7 9 2 2M10 6l2 2M13 3l1 1M4 12l2 2"/>'),
  doc: sv('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  camera: sv('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>'),
  chart: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  hand: sv('<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 9.5V5a1.5 1.5 0 0 1 3 0v6M16 10a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3 15.5a1.5 1.5 0 0 1 2.3-2L7 15"/>'),
  leaf: sv('<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 14 10"/>'),
  phone: sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  mail: sv('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  pin: sv('<path d="M12 21s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
  insta: sv('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'),
  star: sv('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', 1),
  wa: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>',
};

/* ---------- Data ---------- */
const PROJECTS = [
  { slug: 'himal-residence', name: 'Himal Residence', type: '4 bedroom villa', cat: 'villa build', loc: 'Palarivattom', year: 2023, img: 'himal-residence.jpg', full: 'himal-residence-gallery.jpg', desc: 'A contemporary 4 bedroom villa at Palarivattom, designed around natural light, cross-ventilation and generous family spaces.' },
  { slug: 'fas-grandeur', name: 'FAS Grandeur', type: 'Apartments · 5 units', cat: 'apartment build', loc: 'Pachalam', year: 2022, img: 'fas-grandeur.jpg', desc: 'A boutique project of five 1 & 2 BHK apartments at Pachalam — compact, efficient homes in a quiet residential pocket.' },
  { slug: 'tata-tritvam', name: 'Tata Tritvam', type: 'Interior design · 3 BHK', cat: 'interior', loc: 'Kochi', year: 2025, img: 'tata-tritvam.jpg', full: 'tata-tritvam-gallery.jpg', desc: 'Complete interior design and execution for a 3 BHK apartment at Tata Tritvam — warm materials, smart storage and a calm palette.' },
  { slug: 'fas-lovedale', name: 'FAS Lovedale', type: 'Apartments · 5 units', cat: 'apartment build', loc: 'Ernakulam North', year: 2016, img: 'fas-lovedale.jpg', desc: 'Five 1 & 2 BHK apartments near the Kerala High Court — one of our earliest projects, still standing strong.' },
  { slug: 'imutsa', name: 'Imutsa', type: 'Performance space', cat: 'commercial interior', loc: 'Kakkanad', year: 2024, img: 'imutsa.jpg', full: 'imutsa-gallery.jpg', desc: 'A purpose-built performance space in Kakkanad, balancing acoustics, flexible seating and a striking interior.' },
  { slug: 'nandanam', name: 'Nandanam', type: '4 bedroom renovation', cat: 'renovation', loc: 'Kochi', year: 2023, img: 'nandanam.jpg', full: 'nandanam-gallery.jpg', desc: 'A full renovation of a 4 bedroom family home in Kochi — new layouts, upgraded services and refreshed interiors.' },
];
const TESTI = [
  { n: 'Dr. Nargis Syrus', r: 'Sr. Gynaecologist', img: 'client-1.png', q: 'From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched.' },
  { n: 'Jayachandran Panikar', r: 'Regional Manager (South Zone)', img: 'client-2.png', q: "Azim Buildwell's project team was absolutely superb. Every member of their team, from Project Manager to their interns brought their A-game every day." },
  { n: 'Joseph Dominic', r: 'Systems Architect (L&T)', img: 'client-3.png', q: 'Right from our first meeting, they truly understood my vision and brought it to life with precision. Their unmatched attention to detail and commitment made the entire process seamless, turning my dream home into reality.' },
];
const LOCS = [
  { slug: 'kakkanad', name: 'Kakkanad', img: 'imutsa.jpg', kicker: "Kochi's IT corridor", proj: 'imutsa',
    intro: 'Kakkanad has grown into one of the most sought-after addresses in Kochi for working families — home to Infopark, the Cochin Special Economic Zone and the District Collectorate, with new schools, hospitals and malls arriving every year.',
    why: ['Short commutes for families working at Infopark and the SEZ', 'Strong rental demand — a good choice for investment buyers', 'Plenty of new apartments and plots for independent homes', 'Quick access to Seaport–Airport Road and Edappally'] },
  { slug: 'palarivattom', name: 'Palarivattom', img: 'himal-residence.jpg', kicker: 'The connected centre', proj: 'himal-residence',
    intro: 'Palarivattom sits right at the centre of Kochi on the NH 66 bypass, with its own Kochi Metro station. Families like it for the easy reach to Edappally, Kaloor and the city centre, and its settled residential lanes.',
    why: ['Metro and highway connectivity in every direction', 'Established neighbourhoods with good schools nearby', 'Strong resale value for villas and apartments', 'Close to hospitals, shopping and Lulu Mall at Edappally'] },
  { slug: 'pachalam', name: 'Pachalam', img: 'fas-grandeur.jpg', kicker: 'Quiet city living', proj: 'fas-grandeur',
    intro: 'Pachalam is a calm residential pocket in Ernakulam North — close enough to the city centre to walk to most errands, yet tucked away from the traffic. A favourite for families wanting a first apartment in town.',
    why: ['Peaceful lanes minutes from the city centre', 'Easy access to Ernakulam North railway station', 'Good value compared with central Ernakulam', 'Ideal for compact 1 & 2 BHK family homes'] },
  { slug: 'ernakulam-north', name: 'Ernakulam North', img: 'fas-lovedale.jpg', kicker: 'Near the High Court', proj: 'fas-lovedale',
    intro: 'The streets around the Kerala High Court and Ernakulam North are some of the most established in Kochi — close to Marine Drive, the railway station, top schools and the busiest business district in the city.',
    why: ['Walk to the High Court, Marine Drive and Broadway', 'Some of the best-connected homes in Kochi', 'Steady demand from professionals — strong for rentals', 'Mature neighbourhood with every amenity nearby'] },
];
const LOC_NAMES = ['Kakkanad', 'Palarivattom', 'Pachalam', 'Ernakulam North', 'Chembumukku'];


/* ---------- Animated brand mark, built from their own logo file ---------- */
const BRAND = (() => {
  const raw = fs.readFileSync(path.join(OUT, IMG, 'logo.svg'), 'utf8');
  const ps = [...raw.matchAll(/<path[^>]*\/>/g)].map(m => m[0]);
  const get = (p, a) => (p.match(new RegExp(' ' + a + '="([^"]+)"')) || [])[1];
  const word = [], tag = [], stripes = []; let mark = '';
  ps.forEach(p => {
    const d = get(p, 'd'), fill = get(p, 'fill'), x = parseFloat(d.slice(1)), rule = p.includes('evenodd') ? ' fill-rule="evenodd" clip-rule="evenodd"' : '';
    if (x < 80 && fill === '#96A0B4') stripes.push(`<path class="b-s"${rule} d="${d}"/>`);
    else if (x < 80) mark = `<path class="b-a" d="${d}"/>`;
    else if (fill === '#5A6E82') tag.push([x, `<path${rule} d="${d}"/>`]);
    else word.push([x, `<path${rule} d="${d}"/>`]);
  });
  const ord = a => a.sort((m, n) => m[0] - n[0]).map(([, h], i) => h.replace('<path', `<path style="--i:${i}"`)).join('');
  return `<svg class="brand" viewBox="0 0 298 70" aria-hidden="true"><g class="b-mark">${mark}${stripes.map((h, i) => h.replace('<path', `<path style="--i:${i}"`)).join('')}</g><g class="b-word">${ord(word)}</g><g class="b-tag">${ord(tag)}</g></svg>`;
})();

/* ---------- Helpers ---------- */
const DIMS = JSON.parse(fs.readFileSync(path.join(__dirname, 'dims.json'), 'utf8'));
const FS_IMG = path.join(OUT, IMG);
/* Responsive picture: WebP with an 800w variant when one exists, intrinsic size to prevent layout shift */
const pic = (f, alt, eager) => {
  const base = f.replace(/\.(jpg|png)$/, ''), d = DIMS[base];
  if (!d || f.endsWith('.svg')) return `<img src="${IMG}${f}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const has800 = fs.existsSync(path.join(FS_IMG, base + '-800.webp'));
  const srcset = has800 ? ` srcset="${IMG}${base}-800.webp 800w, ${IMG}${base}.webp ${d[0]}w" sizes="(max-width: 700px) 100vw, 50vw"` : '';
  return `<img src="${IMG}${base}.webp"${srcset} width="${d[0]}" height="${d[1]}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const img = (f, alt, cls = '', attrs = '') => { const eager = /eager/.test(attrs); attrs = attrs.replace('loading="eager"', ''); return `<div class="media ${cls}" ${attrs}>${pic(f, alt, eager)}</div>`; };
const eyebrow = t => `<span class="eyebrow">${t}</span>`;
const btn = (href, t, cls = '') => `<a class="btn ${cls}" href="${href}">${t} ${I.arrow}</a>`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const ORG = {
  '@context': 'https://schema.org', '@type': ['HomeAndConstructionBusiness', 'RealEstateAgent'], '@id': SITE + '#business',
  name: BIZ.name, alternateName: BIZ.short, url: SITE, logo: SITE + IMG + 'logo.svg', image: SITE + IMG + 'himal-residence.jpg',
  description: "Kochi's builder and real estate partner for families — buy, sell, rent and build homes with Azim Buildwell. Construction, interiors and renovation since 2013.",
  telephone: BIZ.tel, email: BIZ.email, foundingDate: '2013', founder: { '@type': 'Person', name: 'Ansal Al Jhan' },
  address: { '@type': 'PostalAddress', streetAddress: 'No. 43/1183, 1st Floor, Above Union Bank, Parakkattu Temple Road, Chembumukku', addressLocality: 'Kochi', addressRegion: 'Kerala', postalCode: '682021', addressCountry: 'IN' },
  areaServed: ['Kochi', 'Ernakulam', ...LOC_NAMES].map(n => ({ '@type': 'Place', name: n })),
  sameAs: [BIZ.insta], priceRange: '₹₹',
};
const crumbLd = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const faqLd = qa => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const faqHtml = qa => `<div class="faq">${qa.map(([q, a], i) => `<details data-reveal style="--d:${i * 0.06}s"${i === 0 ? ' open' : ''}><summary>${q}</summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>`;

const NAV = [
  ['index.html', 'Home'], ['about.html', 'About'],
  ['services', 'Services', [['buy.html', 'Buy a home', 'Apartments, villas and plots across Kochi', I.key], ['sell.html', 'Sell your property', 'Free valuation and a sale done right', I.tag], ['rent.html', 'Rent & let', 'Homes for tenants, care for landlords', I.home], ['build.html', 'Build & interiors', 'Construction, renovation and interiors', I.crane]]],
  ['projects.html', 'Projects'], ['locations.html', 'Locations'], ['blog.html', 'Insights'], ['contact.html', 'Contact'],
];

function head(p) {
  const url = SITE + (p.file === 'index.html' ? '' : p.file);
  const schemas = [ORG, ...(p.schema || [])];
  return `<!DOCTYPE html>
<html lang="en-IN" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${url}">
${p.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#144B91">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="${BIZ.short}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${IMG}${p.og || 'himal-residence.jpg'}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="IN-KL">
<meta name="geo.placename" content="Kochi">
<link rel="icon" href="${IMG}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.min.css">
${p.preload ? `<link rel="preload" as="image" href="${IMG}${p.preload.replace('.jpg', '.webp')}" imagesrcset="${IMG}${p.preload.replace('.jpg', '-800.webp')} 800w, ${IMG}${p.preload.replace('.jpg', '.webp')} 1400w" imagesizes="(max-width: 700px) 100vw, 50vw">` : ''}
${schemas.map(ld).join('\n')}
</head>`;
}

function header(active) {
  const nav = NAV.map(([h, t, sub]) => sub
    ? `<div class="nav__dd"><button type="button" class="${sub.some(s => s[0] === active) ? 'is-cur' : ''}" aria-haspopup="true">${t} ${I.down}</button><div class="dd">${sub.map(([sh, st, sd, si]) => `<a href="${sh}"><span class="ic">${si}</span><span><b>${st}</b><span>${sd}</span></span></a>`).join('')}</div></div>`
    : `<a href="${h}"${h === active ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const MIMG = { 'index.html': 'nandanam', 'about.html': 'our-story', 'buy.html': 'himal-residence', 'sell.html': 'nandanam', 'rent.html': 'fas-lovedale', 'build.html': 'tata-tritvam', 'projects.html': 'fas-grandeur', 'locations.html': 'imutsa', 'blog.html': 'tata-tritvam', 'contact.html': 'quality-homes' };
  const flat = NAV.flatMap(([h, t, sub]) => sub ? sub.map(([sh, st]) => [sh, st.replace(/ (a home|your property)$/, '')]) : [[h, t]]);
  const mnav = flat.map(([h, t], i) => `<a href="${h}" data-img="${IMG}${MIMG[h] || 'nandanam'}-800.webp"${h === active ? ' aria-current="page"' : ''}><small>${String(i + 1).padStart(2, '0')}</small><span>${t}</span></a>`).join('');
  return `<body class="${active === 'index.html' ? '' : 'dark-top'}">
<a class="skip" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true"><div class="loader__inner">${BRAND}<div class="loader__bar"><i></i></div></div></div>
<div class="curtain" aria-hidden="true"><div class="curtain__panel"></div><div class="curtain__logo">${BRAND}</div></div>
<div class="progress" aria-hidden="true"></div>
<header class="hdr"><div class="wrap hdr__in">
  <a class="logo" href="index.html" aria-label="Azim Buildwell — home"><img src="${IMG}logo.svg" alt="Azim Buildwell Homes &amp; Interiors" width="170" height="44"><span class="logo__txt">AZIM BUILDWELL<small>HOMES &amp; INTERIORS</small></span></a>
  <nav class="nav" aria-label="Main">${nav}</nav>
  <div class="hdr__cta"><a class="hdr__phone" href="tel:${BIZ.tel}">${I.phone}${BIZ.phone}</a><a class="btn btn--sm" href="contact.html">Talk to us ${I.arrow}</a>
  <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><i></i><i></i><i></i></button></div>
</div></header>
<div class="mnav" id="mnav"><nav class="mnav__links" aria-label="Menu">${mnav}</nav>
  <div class="mnav__side"><div class="mnav__img"><img src="${IMG}nandanam-800.webp" alt="" data-cur="${IMG}nandanam-800.webp"></div>
  <div class="mnav__info"><div><b>CALL</b><a href="tel:${BIZ.tel}">${BIZ.phone}</a></div><div><b>EMAIL</b><a href="mailto:${BIZ.email}">${BIZ.email}</a></div><div><b>OFFICE</b>Chembumukku, Kochi 682021</div><div><b>FOLLOW</b><a href="${BIZ.insta}" target="_blank" rel="noopener">Instagram</a></div></div></div></div>
<main id="main">`;
}

function footer() {
  return `</main>
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__big" aria-hidden="true"><span>Homes that</span> <span>feel right.</span></div>
    <div class="ftr__grid">
      <div><img class="ftr__logo" src="${IMG}logo-footer.png" alt="Azim Buildwell" loading="lazy" onerror="this.classList.add('missing')">
        <p>Kochi's builder and real estate partner for families since 2013. We help you buy, sell, rent and build — with honest advice at every step.</p>
        <div class="social"><a href="${BIZ.insta}" target="_blank" rel="noopener" aria-label="Instagram">${I.insta}</a><a href="https://wa.me/${BIZ.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a><a href="mailto:${BIZ.email}" aria-label="Email">${I.mail}</a></div></div>
      <div><h4>Services</h4><ul><li><a href="buy.html">Buy a home</a></li><li><a href="sell.html">Sell property</a></li><li><a href="rent.html">Rent &amp; let</a></li><li><a href="build.html">Construction</a></li><li><a href="build.html#interiors">Interiors &amp; renovation</a></li></ul></div>
      <div><h4>Locations</h4><ul>${LOCS.map(l => `<li><a href="real-estate-${l.slug}.html">${l.name}</a></li>`).join('')}<li><a href="locations.html">All of Kochi</a></li></ul></div>
      <div><h4>Visit us</h4><ul><li>${BIZ.addr.join('<br>')}</li><li><a href="tel:${BIZ.tel}">${BIZ.phone}</a></li><li><a href="mailto:${BIZ.email}">${BIZ.email}</a></li></ul></div>
    </div>
    <div class="ftr__bot"><span>© <span data-curyear>2026</span> ${BIZ.name}. All rights reserved.</span><span><a href="about.html">About</a> · <a href="projects.html">Projects</a> · <a href="blog.html">Insights</a> · <a href="contact.html">Contact</a></span></div>
  </div>
</footer>
<a class="wa" href="https://wa.me/${BIZ.wa}?text=${encodeURIComponent('Hi Azim Buildwell, I would like to know more.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.wa}</a>
<button class="totop" aria-label="Back to top"><svg class="ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22"/></svg><svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
<script src="js/main.js" defer></script>
</body>
</html>`;
}

const phero = ({ crumbs, kicker, title, lead, bg, chips }) => `
<section class="phero">
  <div class="phero__bg">${img(bg, '', '', 'data-parallax=".15"')}<div class="grid"></div></div>
  <div class="wrap">
    <ol class="crumbs" data-reveal>${crumbs.map(([n, u], i) => i < crumbs.length - 1 ? `<li><a href="${u}">${n}</a></li>` : `<li aria-current="page">${n}</li>`).join('')}</ol>
    ${kicker ? `<div data-reveal style="--d:.1s;margin-top:26px">${eyebrow(kicker)}</div>` : ''}
    <h1 class="split">${title}</h1>
    <p class="lead" data-reveal style="--d:.3s">${lead}</p>
    ${chips ? `<div class="phero__chips" data-reveal style="--d:.45s">${chips.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>` : ''}
  </div>
</section>`;

const cta = (h = "Let's find the right home for your family.", p = 'Buying, selling, renting or building — one call is all it takes to start. We reply within a working day.') => `
<section class="band" style="padding-top:0"><div class="wrap"><div class="cta" data-reveal="zoom">
  <div><h2>${h}</h2><p>${p}</p></div>
  <div class="cta__btns"><a class="btn btn--coral" href="contact.html">Book a free consultation ${I.arrow}</a><a class="btn btn--light" href="https://wa.me/${BIZ.wa}" target="_blank" rel="noopener">WhatsApp us ${I.wa}</a></div>
</div></div></section>`;

const projCard = (p, i) => `
<article class="pcard" data-full="${p.full ? IMG + p.full.replace('.jpg', '.webp') : ''}" data-cat="${p.cat}" data-loc="${p.loc}" data-type="${p.type}" data-year="Completed ${p.year}" data-desc="${p.desc}" data-reveal style="--d:${(i % 3) * 0.1}s">
  ${img(p.img, `${p.name} — ${p.type} at ${p.loc}, Kochi by Azim Buildwell`)}
  <div class="pcard__info"><small>${p.type} · ${p.year}</small><h3>${p.name}</h3><p>${p.loc} — ${p.desc.split('—')[0].split(',')[0]}</p></div>
  <span class="pcard__go">${I.arrow}</span>
  <button data-project="${p.slug}" aria-label="View ${p.name} details"></button>
</article>`;

const lightbox = `
<div class="lb" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Project details">
  <button class="lb__x" aria-label="Close">×</button>
  <div class="lb__box"><div class="media"><img class="lb__img" alt=""></div>
  <div class="lb__txt"><small class="lb__cat"></small><h3 class="lb__t"></h3><p class="lb__d"></p>
  <dl><dt>Location</dt><dd class="lb__loc"></dd><dt>Type</dt><dd class="lb__type"></dd><dt>Completed</dt><dd class="lb__yr"></dd></dl>
  <a class="btn" href="contact.html">Start a similar project ${I.arrow}</a></div></div>
</div>`;

const testimonials = (kick = 'Client stories', h = 'Families who trusted us with their home') => `
<section class="band band--sky"><div class="wrap tst">
  <div class="section-head"><div>${eyebrow(kick)}<h2 class="split">${h}</h2></div>
  <div style="display:flex;justify-content:flex-end" data-reveal><div class="tst__nav"><button class="circ prev" aria-label="Previous">${I.left}</button><button class="circ next" aria-label="Next">${I.arrow}</button></div></div></div>
  <div class="tst__track" tabindex="0" aria-label="Testimonials">${[0, 1, 2].map(set => TESTI.map((t, i) => `
    <figure class="tcard"${set ? ' aria-hidden="true"' : ''} style="--f:${(set * 3 + i) % 4}">
      <div class="tcard__top"><div class="stars" aria-label="5 out of 5">★★★★★</div><span class="tcard__n">0${i + 1} / 0${TESTI.length}</span></div>
      <div class="tcard__q"><blockquote>${t.q}</blockquote></div>
      <footer>${img(t.img, set ? '' : t.n)}<div><b>${t.n}</b><span>${t.r}</span></div></footer></figure>`).join('')).join('')}
  </div>
</div></section>`;

const statsBand = (cls = 'band--navy') => `
<div class="stats" data-reveal>
  <div class="stat"><b data-count="12" data-suffix="+" data-sup>12+</b><span>Years building in Kochi</span></div>
  <div class="stat"><b data-count="20" data-suffix="+" data-sup>20+</b><span>Projects delivered</span></div>
  <div class="stat"><b data-count="50" data-suffix="+" data-sup>50+</b><span>Happy home owners</span></div>
  <div class="stat"><b data-count="120" data-suffix="+" data-sup>120+</b><span>Trusted suppliers</span></div>
</div>`;

const locCards = () => `<div class="locgrid">${LOCS.map((l, i) => `
  <a class="loc" href="real-estate-${l.slug}.html" data-reveal style="--d:${i * 0.1}s">${img(l.img, `Homes in ${l.name}, Kochi`)}
  <div class="loc__t"><small>${l.kicker}</small><h3>${l.name}</h3><span>Explore ${l.name} ${I.arrow}</span></div></a>`).join('')}</div>`;

const contactForm = (title, waTitle, extra = '', id = 'enquire') => `
<form class="form" id="${id}" data-wa="${waTitle}" novalidate data-reveal="right">
  <h3 class="full">${title}</h3>
  <div class="inp"><input id="${id}-n" name="name" data-label="Name" placeholder=" " required autocomplete="name"><label for="${id}-n">Your name *</label></div>
  <div class="inp"><input id="${id}-p" name="phone" data-label="Phone" type="tel" placeholder=" " required autocomplete="tel" pattern="[0-9+ ]{10,15}"><label for="${id}-p">Phone / WhatsApp *</label></div>
  ${extra}
  <div class="inp full"><textarea id="${id}-m" name="message" data-label="Message" placeholder=" "></textarea><label for="${id}-m">Tell us about your plans</label></div>
  <button class="btn full" type="submit">Send enquiry ${I.arrow}</button>
  <p class="form__note full">Your enquiry opens in WhatsApp so it reaches us instantly. We never share your number.</p>
  <div class="form__ok"><div><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="40"/><path d="m26 41 10 10 19-21"/></svg><h3>Thank you!</h3><p>WhatsApp should have opened with your message.<br>If it didn't, <a href="#" target="_blank" rel="noopener" style="color:var(--navy);font-weight:600">tap here to send it</a>.</p><button type="button" class="btn btn--ghost btn--sm form__again mt">Send another</button></div></div>
</form>`;
const sel = (id, name, label, opts) => `<div class="inp"><select id="${id}" name="${name}" data-label="${label}">${opts.map(o => `<option>${o}</option>`).join('')}</select><label for="${id}">${label}</label></div>`;
const inp = (id, name, label, type = 'text', full = '') => `<div class="inp ${full}"><input id="${id}" name="${name}" data-label="${label}" type="${type}" placeholder=" "><label for="${id}">${label}</label></div>`;

const listingBar = (mode, fixedLoc = '') => `
<div class="lbar" data-reveal>
  <div class="fields">
    ${fixedLoc ? '' : `<div class="field"><label for="fLoc">Location</label><select id="fLoc"><option value="">All of Kochi</option>${LOC_NAMES.map(l => `<option>${l}</option>`).join('')}</select></div>`}
    <div class="field"><label for="fType">Type</label><select id="fType"><option value="">Any type</option><option>Apartment</option><option>Villa</option>${mode === 'buy' ? '<option>Plot</option>' : '<option>Commercial</option>'}</select></div>
    <div class="field"><label for="fMax">${mode === 'buy' ? 'Budget' : 'Rent'}</label><select id="fMax"><option value="">Any</option>${(mode === 'buy' ? [[5000000, 'Up to ₹50 L'], [10000000, 'Up to ₹1 Cr'], [20000000, 'Up to ₹2 Cr'], [99999999999, '₹2 Cr +']] : [[20000, 'Up to ₹20k'], [40000, 'Up to ₹40k'], [99999999, '₹40k +']]).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>
    <div class="field"><label for="fBeds">Bedrooms</label><select id="fBeds"><option value="">Any</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select></div>
  </div>
  <div style="display:flex;gap:14px;align-items:center"><span class="lcount" id="lcount" aria-live="polite"></span><button class="btn btn--ghost btn--sm" id="fReset" type="button">Reset</button></div>
</div>
<div class="lgrid" id="listings-grid" data-mode="${mode}"${fixedLoc ? '' : ''}></div>
<p class="sample">Sample listings to show the layout — live listings will come from the CMS.</p>`;

/* =========================================================
   PAGES
   ========================================================= */
const pages = [];

/* ---------- HOME ---------- */
const homeFaq = [
  ['Which areas of Kochi do you work in?', 'We work across Kochi and Ernakulam district, with completed projects in Palarivattom, Kakkanad, Pachalam and near the High Court. Our office is at Chembumukku.'],
  ['Can you help with both buying and building?', 'Yes. Many families come to us to buy a plot and then build on it. We handle the search, the paperwork guidance and the construction — one team from start to finish.'],
  ['Do you design interiors too?', 'Yes. We design and execute complete interiors for new and existing homes, like our 3 BHK interior at Tata Tritvam, and full renovations like Nandanam.'],
  ['How do I start?', 'Call or WhatsApp us on +91 94971 89212, or send an enquiry from this website. We will set up a free consultation to understand your family’s needs and budget.'],
];
pages.push({
  file: 'index.html', active: 'index.html', preload: 'fas-grandeur.jpg',
  title: 'Azim Buildwell | Builders & Real Estate in Kochi — Buy, Sell, Rent, Build',
  desc: "Kochi's family-first builder and real estate partner since 2013. Buy, sell or rent homes, or build your villa, apartment or interiors with Azim Buildwell.",
  schema: [faqLd(homeFaq), { '@context': 'https://schema.org', '@type': 'WebSite', name: BIZ.short, url: SITE }],
  body: `
<section class="hero">
  <div class="hero__bg"><div class="grid"></div><div class="blob blob--1"></div><div class="blob blob--2"></div></div>
  <div class="wrap hero__in">
    <div>
      <div data-reveal>${eyebrow("Kochi's family-first builder · Since 2013")}</div>
      <h1 class="split">Homes that <span class="hl">feel right</span>, built to <span class="ul">stay strong<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C80 4 200 2 296 10"/></svg></span>.</h1>
      <p class="lead" data-reveal style="--d:.5s">Buy, sell, rent or build — Azim Buildwell is the one team Kochi families trust for their biggest decision. Quality homes, honest prices, and a team that stays with you long after the keys are handed over.</p>
      <div class="hero__btns" data-reveal style="--d:.65s">${btn('projects.html', 'Explore our projects')}${btn('contact.html', 'Book a free consultation', 'btn--ghost')}</div>
      <div class="hero__trust" data-reveal style="--d:.8s"><div class="avatars">${TESTI.map(t => `<span>${pic(t.img, '')}</span>`).join('')}</div><div><span class="stars">★★★★★</span><br><b><span data-count="50" data-suffix="+">50+</span> families</b> already call our homes theirs</div></div>
    </div>
    <div class="hero__art" data-reveal="zoom" style="--d:.2s">
      ${img('fas-grandeur.jpg', 'FAS Grandeur apartments at Pachalam, Kochi — built by Azim Buildwell', 'm1', 'loading="eager"')}
      ${img('tata-tritvam.jpg', 'Living room interior at Tata Tritvam by Azim Buildwell', 'm2')}
      <div class="chip chip--1"><span class="ic">${I.shield}</span><span><b><span data-count="12" data-suffix="+">12+</span> yrs</b>building in Kochi</span></div>
      <div class="chip chip--2"><span class="ic">${I.users}</span><span><b><span data-count="50" data-suffix="+">50+</span></b>happy home owners</span></div>
      <div class="chip chip--3"><span><b>Buy · Sell</b>Rent · Build</span></div>
      <svg class="ring" viewBox="0 0 150 150" aria-hidden="true"><defs><path id="c" d="M75 75m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0"/></defs><circle cx="75" cy="75" r="74" fill="#fff"/><text><textPath href="#c">AZIM BUILDWELL • SINCE 2013 • KOCHI •</textPath></text><path d="M58 80 75 64l17 16M63 76v14h24V76" fill="none" stroke="#FF532E" stroke-width="3"/></svg>
    </div>
  </div>
</section>

<section class="search"><div class="wrap"><div class="search__box" data-reveal>
  <div class="tabs" role="tablist" aria-label="What would you like to do?">
    <button class="tab" role="tab" aria-selected="true" data-v="buy">Buy</button><button class="tab" role="tab" aria-selected="false" data-v="rent">Rent</button><button class="tab" role="tab" aria-selected="false" data-v="build">Build</button><button class="tab" role="tab" aria-selected="false" data-v="sell">Sell</button>
  </div>
  <form class="search__row" id="heroSearch">
    <div class="field"><label for="sLoc">Location</label><select id="sLoc"><option value="">All of Kochi</option>${LOC_NAMES.map(l => `<option>${l}</option>`).join('')}</select></div>
    <div class="field"><label for="sType">Home type</label><select id="sType"><option value="">Any type</option><option>Apartment</option><option>Villa</option><option>Plot</option></select></div>
    <div class="field"><label for="sBudget" id="sBudgetL">Budget</label><select id="sBudget"></select></div>
    <button class="btn" type="submit">Search ${I.arrow}</button>
  </form>
</div></div></section>

<section class="band"><div class="wrap">
  <div class="section-head"><div>${eyebrow('What we do')}<h2 class="split">Everything your family needs, <span class="hl">under one roof.</span></h2></div>
  <p class="lead" data-reveal>From the first site visit to the last coat of paint, you deal with one accountable team — not a chain of brokers and contractors.</p></div>
  <div class="svc">
    ${[['buy.html', I.key, 'Buy', 'Apartments, villas and plots across Kochi — shortlisted to your budget, checked before you visit.'], ['sell.html', I.tag, 'Sell', 'A fair valuation, genuine buyers and smooth paperwork, so you get the right price without the stress.'], ['rent.html', I.home, 'Rent', 'Well-kept homes for tenants, and hands-off letting and upkeep for landlords.'], ['build.html', I.crane, 'Build', 'Villas, apartments, interiors and renovations — designed with leading architects, built to last.']]
      .map(([h, ic, t, p], i) => `<a class="svc__card" href="${h}" data-reveal style="--d:${i * 0.1}s"><span class="svc__num">0${i + 1}</span><span class="ic">${ic}</span><h3>${t}</h3><p>${p}</p><span class="link-arrow">Learn more ${I.arrow}</span></a>`).join('')}
  </div>
</div></section>

<div class="marquee" aria-hidden="true"><div class="marquee__track">${[0, 1].map(() => ['Quality homes', 'Affordable prices', 'Villas', 'Apartments', 'Interiors', 'Renovation', 'Since 2013'].map(t => `<span>${t}</span>`).join('')).join('')}</div></div>

<section class="band"><div class="wrap split2">
  <div class="about__art">${img('our-story.jpg', 'Azim Buildwell team on site in Kochi', 'a1', 'data-reveal="clip"')}${img('nandanam.jpg', 'Nandanam — renovated family home in Kochi', 'a2', 'data-reveal="zoom" style="--d:.3s"')}
    <div class="about__badge" data-reveal style="--d:.5s"><b>2013</b><span>Building Kochi since</span></div></div>
  <div>${eyebrow('Our story')}<h2 class="split">Pocket-friendly homes, <span class="hl">never</span> at the cost of quality.</h2>
    <p class="lead" data-reveal style="--d:.2s">Founded in Kochi in 2013, Azim Buildwell has grown on one simple promise: build homes that feel right, stay strong, and remain within reach for the families who dream of owning one.</p>
    <ul class="ticks" data-reveal style="--d:.3s"><li>A network of 12+ distinguished architects and 120+ trusted suppliers — better design, better prices.</li><li>Transparent estimates up front, and regular updates while we build.</li><li>One team for buying, building, interiors and after-care.</li></ul>
    <div data-reveal style="--d:.4s">${btn('about.html', 'Read our story')}</div></div>
</div></section>

<section class="band band--navy band--stats"><div class="wrap">${statsBand()}</div></section>

<section class="xp" aria-label="Featured project: Nandanam">
  <div class="xp__pin">
    <span class="xp__side l">NANDANAM · KOCHI</span><span class="xp__side r">RENOVATED 2023</span>
    <div class="xp__frame">${img('nandanam.jpg', 'Nandanam — a 4 bedroom family home in Kochi renovated by Azim Buildwell')}
      <div class="xp__cap"><div><span class="eyebrow" style="color:#fff">Featured project</span><h2>Every home deserves<br>a second life.</h2></div>${btn('projects.html', 'See the project', 'btn--light')}</div>
    </div>
  </div>
</section>

<section class="hs" id="projects-reel" aria-label="Our projects">
  <div class="hs__pin">
    <div class="wrap hs__head"><div>${eyebrow('Our projects')}<h2 class="split">Homes we're proud to <span style="color:#9FC0F0">hand over.</span></h2></div>
    <div data-reveal>${btn('projects.html', 'View all projects', 'btn--light')}</div></div>
    <div class="hs__track">${PROJECTS.map(projCard).join('')}</div>
    <div class="wrap"><div class="hs__bar"><i></i></div></div>
  </div>
</section>

<section class="strip marquee" style="background:none;padding:clamp(36px,4vw,60px) 0" aria-hidden="true"><div class="marquee__track">${[0, 1, 2, 3].map(() => `<div class="media" style="width:clamp(600px,90vw,1400px);aspect-ratio:auto;height:clamp(160px,18vw,240px)"><img src="${IMG}collage-strip.jpg" alt="" loading="lazy" style="object-fit:cover"></div>`).join('')}</div></section>

<section class="band band--sky"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('Why families choose us')}<h2 class="split">Your biggest purchase deserves a partner, <span class="hl">not a salesman.</span></h2></div>
  <div class="orbit" data-reveal="zoom">
    <div class="orbit__core" aria-hidden="true"><svg viewBox="0 0 120 120"><path class="roof" d="M24 60 60 28l36 32"/><path d="M34 54v38h52V54M52 92V72h16v20"/></svg><b>6 promises</b><span>to every family</span></div>
    <svg class="orbit__path" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="500" cy="300" rx="420" ry="232"/></svg>
    <div class="orbit__ring">
    ${[[I.shield, 'Built to last', 'Quality materials from 120+ vetted suppliers and site supervision at every stage — no shortcuts hidden behind plaster.'], [I.wallet, 'Honest, fixed estimates', 'Clear, itemised costs before work starts. If something changes, you hear it from us first — in writing.'], [I.users, 'Designed for family life', 'Rooms that grow with your children, storage that actually fits, and spaces for grandparents to feel at home.'], [I.eye, 'Always in the loop', 'Regular site photos and updates, and a project manager who answers your call.'], [I.ruler, 'Leading architects', 'Collaborate with 12+ distinguished architects to get a home that is beautiful and practical.'], [I.hand, 'With you after handover', 'Snags, upkeep or the next renovation — we stay a phone call away, years after the keys are yours.']]
      .map(([ic, t, p], i) => `<div class="fcard ocard" style="--i:${i}"><div class="ocard__in"><span class="ic">${ic}</span><h3>${t}</h3><p>${p}</p></div></div>`).join('')}
    </div>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="section-head"><div>${eyebrow('Where we work')}<h2 class="split">Find your place in <span class="hl">Kochi.</span></h2></div>
  <p class="lead" data-reveal>We know these neighbourhoods street by street — the schools, the commute, the resale value. Start with an area that suits your family.</p></div>
  ${locCards()}
</div></section>

<section class="fx" aria-labelledby="fx-q">
  <div class="fx__bg" aria-hidden="true"><div class="fx__grid"></div><span class="fx__word" data-depth="-0.02">Founder</span></div>
  <div class="wrap fx__in">
    <div class="fx__stage" data-reveal>
      <svg class="fx__plan" viewBox="0 0 500 640" aria-hidden="true">
        <path class="fx__arch2" d="M60 610V250a190 190 0 0 1 380 0v360z"/>
        <g class="fx__dim">
          <path d="M22 70v540M14 70h16M14 610h16"/><path d="M60 632h380M60 624v16M440 624v16"/>
        </g>
        <text class="fx__dimt" x="-340" y="16" transform="rotate(-90)">ELEVATION · SINCE 2013</text>
        <text class="fx__dimt" x="250" y="630" text-anchor="middle" dy="-10">ANSAL AL JHAN</text>
      </svg>
      <div class="fx__arch" data-depth="0.01">${pic('founder.png', 'Ansal Al Jhan, Founder of Azim Buildwell')}</div>
      <svg class="fx__badge" viewBox="0 0 150 150" aria-hidden="true" data-depth="-0.04"><defs><path id="fxc" d="M75 75m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0"/></defs><circle cx="75" cy="75" r="74"/><text><textPath href="#fxc">FOUNDER • AZIM BUILDWELL • KOCHI •</textPath></text><path d="M57 80 75 63l18 17M62 76v15h26V76" fill="none" stroke="#FF532E" stroke-width="3" stroke-linejoin="round"/></svg>
      <div class="fx__chip fx__chip--a" data-depth="0.05"><b><span data-count="12" data-suffix="+">12+</span></b><span>years building<br>in Kochi</span></div>
      <div class="fx__chip fx__chip--b" data-depth="0.07"><b><span data-count="50" data-suffix="+">50+</span></b><span>families<br>at home</span></div>
    </div>
    <div class="fx__txt">
      ${eyebrow('Message from the founder')}
      <blockquote id="fx-q" class="fx__q words">“Quality and durability should never be compromised — no matter the budget. Every family deserves the joy of a home that reflects their dreams, and fits their budget.”</blockquote>
      <div class="fx__sig" data-reveal><img class="fx__sign" src="${IMG}founder-sign.png" alt="" loading="lazy" width="220" height="60" onerror="this.classList.add('missing')"><div><b>Ansal Al Jhan</b><span>Founder, Azim Buildwell</span></div></div>
      <div data-reveal style="--d:.15s">${btn('about.html', 'Read our story', 'btn--light')}</div>
    </div>
  </div>
</section>

${testimonials()}

<section class="band"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('Questions families ask')}<h2 class="split">Good to know</h2></div>
  ${faqHtml(homeFaq)}
</div></section>

${cta()}
${lightbox}`,
});

/* ---------- ABOUT ---------- */
pages.push({
  file: 'about.html', active: 'about.html',
  title: 'About Azim Buildwell | Trusted Builders in Kochi Since 2013',
  desc: 'Meet Azim Buildwell — a Kochi builder and real estate firm founded in 2013. 20+ projects, 50+ happy home owners, 12+ architects and 120+ trusted suppliers.',
  schema: [crumbLd([['Home', ''], ['About', 'about.html']])],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['About us', '']], kicker: 'Our story', title: 'Building homes Kochi families are proud of.', lead: 'Since 2013, we have helped families find, build and finish homes that feel right, stay strong, and stay within reach.', bg: 'our-story.jpg' })}
<section class="band"><div class="wrap split2">
  <div>${eyebrow('Who we are')}<h2 class="split">Kochi's emerging builder and engineering contractor.</h2>
    <p class="lead" data-reveal>Founded in 2013 in Kochi, we stand out with a strong track record of excellence. We take pride in exceeding customer expectations — and in more than 50 delighted home owners.</p>
    <p data-reveal style="--d:.15s;margin-top:18px;color:var(--muted)">Collaborating with 12+ distinguished architects and a network of 120+ trusted suppliers, we bring real advantages to every project: better design, better materials and better prices. Today our work spans buying and selling property, rentals, new construction, renovation and complete interiors — so families have one team they can trust for every step.</p>
    <div class="pill-list" data-reveal style="--d:.25s"><span>Villas</span><span>Apartments</span><span>Interiors</span><span>Renovation</span><span>Commercial spaces</span><span>Real estate</span></div></div>
  <div class="img-tall">${img('quality-homes.png', 'Quality homes at affordable prices — Azim Buildwell', 'contain', 'data-reveal="clip" data-tilt')}</div>
</div></section>
<section class="band band--navy band--stats"><div class="wrap">${statsBand()}</div></section>
<section class="band"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('What we stand for')}<h2 class="split">The promises behind every home</h2></div>
  <div class="fgrid fgrid--4">${[[I.shield, 'Quality first', 'Quality and durability are never compromised, whatever the budget.'], [I.wallet, 'Within reach', 'Homes that are affordable without feeling it — value in every square foot.'], [I.ruler, 'Thoughtful design', 'Spaces planned for how families really live, with leading architects.'], [I.hand, 'Long-term care', 'Relationships that last long after handover.']].map(([ic, t, p], i) => `<div class="fcard" data-reveal style="--d:${i * 0.1}s"><span class="ic">${ic}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>
<section class="band band--sky"><div class="wrap founder">
  ${img('founder.png', 'Ansal Al Jhan, Founder of Azim Buildwell', 'contain founder__img', 'data-reveal="clip"')}
  <div>${eyebrow('Message from the founder')}<h2 class="split" style="color:var(--navy)">Crafting homes that stand the test of time.</h2>
    <p data-reveal style="margin-top:20px">At the heart of our vision lies an unwavering commitment to crafting homes that stand the test of time. We believe quality and durability should never be compromised, no matter the budget. Our mission has always been to create living spaces that are not just affordable but also exceed expectations in design and functionality.</p>
    <p data-reveal style="margin-top:14px">With every project, we strive to deliver value, ensuring our customers experience the joy of owning a home that reflects their dreams and fits their budget.</p>
    <p data-reveal style="margin-top:22px"><b style="font-size:1.15rem;color:var(--navy)">Ansal Al Jhan</b><br><span style="color:var(--muted)">Founder, Azim Buildwell</span></p></div>
</div></section>
${testimonials()}
${cta('Start your home journey with a team that cares.')}`,
});

/* ---------- BUY ---------- */
const buyFaq = [
  ['Do you charge buyers a fee?', 'Our fee depends on the property and the service you need. We explain it clearly in the first meeting — before you commit to anything.'],
  ['Can you help with home loans?', 'We help you understand your budget, use the EMI calculator above, and guide you through the documents banks usually ask for. The final loan decision is always the bank’s.'],
  ['Do you only sell your own projects?', 'No. We help you find the right home across Kochi — our own projects, resale homes and plots — and we can also build on a plot you buy.'],
  ['Can you check a property before I buy?', 'Yes. Our engineers can inspect construction quality and point out repairs or risks before you commit, so there are no surprises later.'],
];
pages.push({
  file: 'buy.html', active: 'buy.html',
  title: 'Flats, Villas & Plots for Sale in Kochi | Buy with Azim Buildwell',
  desc: 'Buy apartments, villas and plots for sale in Kochi — Kakkanad, Palarivattom, Pachalam and more. Verified homes, EMI calculator and expert help for families.',
  schema: [crumbLd([['Home', ''], ['Buy', 'buy.html']]), faqLd(buyFaq)],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Buy a home', '']], kicker: 'Buy a home in Kochi', title: 'Find the home your family will grow into.', lead: 'Apartments, villas and plots across Kochi — shortlisted to your budget and checked by engineers, not just salespeople.', bg: 'himal-residence.jpg', chips: LOCS.map(l => [`real-estate-${l.slug}.html`, l.name]) })}
<section class="band" id="listings"><div class="wrap">
  <div class="section-head"><div>${eyebrow('Homes for sale')}<h2 class="split">Homes for sale in <span class="hl">Kochi</span></h2></div><p class="lead" data-reveal>Filter by area, type and budget. Tap the heart to save homes you like — they'll be here when you come back.</p></div>
  ${listingBar('buy')}
</div></section>
<section class="band band--sky"><div class="wrap">
  <div class="section-head"><div>${eyebrow('Plan your budget')}<h2 class="split">What will your monthly EMI be?</h2></div><p class="lead" data-reveal>Move the sliders to see an estimate. Talk to us for an exact plan from your bank.</p></div>
  <div class="emi" id="emi" data-reveal>
    <div>
      <div class="rng"><div class="rng__top"><label for="ePrice">Property price</label><output id="oPrice"></output></div><input type="range" id="ePrice" min="2000000" max="30000000" step="100000" value="8000000"></div>
      <div class="rng"><div class="rng__top"><label for="eDown">Down payment</label><output id="oDown"></output></div><input type="range" id="eDown" min="10" max="60" step="1" value="20"></div>
      <div class="rng"><div class="rng__top"><label for="eRate">Interest rate (p.a.)</label><output id="oRate"></output></div><input type="range" id="eRate" min="6" max="14" step="0.1" value="8.5"></div>
      <div class="rng"><div class="rng__top"><label for="eYears">Loan tenure</label><output id="oYears"></output></div><input type="range" id="eYears" min="5" max="30" step="1" value="20"></div>
    </div>
    <div class="emi__out" aria-live="polite"><small>Estimated monthly EMI</small><div class="emi__big" id="oEmi"></div>
      <div class="emi__donut"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" id="eFg" cx="60" cy="60" r="50"/></svg>
      <div class="emi__legend"><span><i style="background:#9FC0F0"></i>Loan amount <b id="oLoan"></b></span><span><i style="background:var(--coral)"></i>Total interest <b id="oInt"></b></span><span>Total payable <b id="oTotal"></b></span></div></div>
      <small style="color:#9FC0F0;font-weight:400">Estimate for planning only. Actual rates depend on your bank.</small>
      <a class="btn btn--coral" href="contact.html">Get help with my budget ${I.arrow}</a></div>
  </div>
</div></section>
<section class="band"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('How buying works')}<h2 class="split">From first call to house-warming</h2></div>
  ${timeline([['Tell us about your family', 'Budget, location, schools, commute — we listen first, then shortlist.'], ['Visit shortlisted homes', 'We arrange visits together, with honest notes on each property.'], ['Engineer check', 'We inspect construction quality, so you know what you are buying.'], ['Paperwork & loan guidance', 'We walk you through the documents and the home-loan steps.'], ['Move in', 'Need interiors or repairs? Our team can make it ready for you.']])}
</div></section>
<section class="band band--sky"><div class="wrap">${faqHtml(buyFaq)}</div></section>
${cta('Not finding the right home?', "Tell us what your family needs. We'll search for you — including homes that never make it to the listings.")}`,
});

/* ---------- SELL ---------- */
const sellFaq = [
  ['How do you value my property?', 'We look at recent sales nearby, the condition of the building, the documents and the current demand in your area — and explain how we reached the number.'],
  ['How long does it take to sell?', 'It depends on the location, price and type of property. A realistic price and good presentation are the biggest factors — we help with both.'],
  ['Should I repair or renovate before selling?', 'Sometimes small fixes add real value. Our build team can tell you what is worth doing — and what is not.'],
];
pages.push({
  file: 'sell.html', active: 'sell.html',
  title: 'Sell Your Property in Kochi | Free Valuation — Azim Buildwell',
  desc: 'Sell your flat, house, villa or plot in Kochi with Azim Buildwell. Free property valuation, genuine buyers, pre-sale repairs and smooth paperwork.',
  schema: [crumbLd([['Home', ''], ['Sell', 'sell.html']]), faqLd(sellFaq)],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Sell your property', '']], kicker: 'Sell with confidence', title: 'Get the right price, without the stress.', lead: 'A fair valuation, real buyers and a team that handles the details — so you can focus on your next chapter.', bg: 'nandanam.jpg' })}
<section class="band"><div class="wrap split2">
  <div>${eyebrow('Why sell with us')}<h2 class="split">More than a listing — a <span class="hl">builder's eye</span> on your home.</h2>
    <p class="lead" data-reveal>Because we build homes, we know exactly what buyers look for and what makes a property worth more.</p>
    <ul class="ticks" data-reveal style="--d:.15s"><li><b>Free, honest valuation</b> — backed by recent prices in your area.</li><li><b>Pre-sale touch-ups</b> — our team can repair, repaint or renovate to raise your price.</li><li><b>Genuine, screened buyers</b> — fewer wasted visits for your family.</li><li><b>Paperwork guidance</b> — from agreement to registration.</li></ul></div>
  <div id="enquire">${contactForm('Get a free valuation', 'Property valuation request', sel('v-type', 'type', 'Property type', ['Apartment', 'Villa / independent house', 'Plot', 'Commercial']) + sel('v-loc', 'location', 'Location', [...LOC_NAMES, 'Other area in Kochi']) + inp('v-size', 'size', 'Size (sq.ft / cents)') + sel('v-when', 'timeline', 'When do you want to sell?', ['Within 3 months', '3–6 months', 'Just exploring']), 'valuation')}</div>
</div></section>
<section class="band band--sky"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('The process')}<h2 class="split">Five simple steps to a sale</h2></div>
  ${timeline([['Free valuation', 'We visit, assess and share a clear price range.'], ['Prepare to impress', 'Optional repairs, cleaning and professional photos.'], ['Market to the right buyers', 'Our network, website and social media.'], ['Negotiate & agree', 'We negotiate for you and keep you informed.'], ['Close smoothly', 'Guidance on documents through to registration.']])}
</div></section>
<section class="band"><div class="wrap">${faqHtml(sellFaq)}</div></section>
${cta('Thinking of selling? Start with a free valuation.')}`,
});

/* ---------- RENT ---------- */
const rentFaq = [
  ['Do you manage rental properties for landlords?', 'Yes. We can find tenants, prepare agreements and look after maintenance and repairs, so you don’t have to.'],
  ['Are the rental homes furnished?', 'We have a mix of furnished, semi-furnished and unfurnished homes. Use the filters or tell us what you need.'],
  ['Can NRI owners use your service?', 'Yes. Many owners living abroad rely on us to manage tenants and upkeep while they are away.'],
];
pages.push({
  file: 'rent.html', active: 'rent.html',
  title: 'Houses & Apartments for Rent in Kochi | Azim Buildwell Rentals',
  desc: 'Find family apartments and houses for rent in Kochi — Kakkanad, Palarivattom, Pachalam and more. Landlords: tenant search and property management.',
  schema: [crumbLd([['Home', ''], ['Rent', 'rent.html']]), faqLd(rentFaq)],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Rent & let', '']], kicker: 'Rentals in Kochi', title: 'Well-kept homes. Worry-free letting.', lead: 'For tenants: family homes that are cared for. For landlords: reliable tenants and a team that looks after your property.', bg: 'fas-grandeur.jpg', chips: [['#listings', 'I need a home'], ['#landlords', 'I have a home to let']] })}
<section class="band" id="listings"><div class="wrap">
  <div class="section-head"><div>${eyebrow('For tenants')}<h2 class="split">Homes for rent in <span class="hl">Kochi</span></h2></div><p class="lead" data-reveal>Every home is visited by our team before it's listed — so what you see is what you get.</p></div>
  ${listingBar('rent')}
</div></section>
<section class="band band--navy" id="landlords"><div class="wrap split2">
  <div>${eyebrow('For landlords & NRI owners')}<h2 class="split">Your property, looked after like our own.</h2>
    <p class="lead" data-reveal>Hand over the keys and we handle the rest — with the know-how of a building firm behind every repair.</p>
    <ul class="ticks" data-reveal style="--d:.15s"><li>Tenant search and background checks</li><li>Rental agreements and move-in inspection</li><li>Rent follow-up and regular property updates</li><li>Repairs and maintenance by our own build team</li></ul></div>
  <div id="enquire">${contactForm('List your property', 'Rental listing request', sel('r-type', 'type', 'Property type', ['Apartment', 'Villa / independent house', 'Commercial']) + sel('r-loc', 'location', 'Location', [...LOC_NAMES, 'Other area in Kochi']) + sel('r-svc', 'service', 'Service needed', ['Find a tenant', 'Full property management', 'Repairs before letting']) + inp('r-rent', 'rent', 'Expected rent (₹ / month)'), 'letting')}</div>
</div></section>
<section class="band"><div class="wrap">${faqHtml(rentFaq)}</div></section>
${cta('Looking for a rental that feels like home?')}`,
});

/* ---------- BUILD ---------- */
const buildFaq = [
  ['Do you build on my own plot?', 'Yes. Most of our villas are built on land our clients already own. We can also help you find a plot first.'],
  ['Do you provide architectural design?', 'Yes. We work with a network of 12+ distinguished architects, so you get a design that suits your plot, budget and family.'],
  ['How do you price construction?', 'We prepare a clear, itemised estimate based on your design and the specifications you choose. No vague per-square-foot surprises.'],
  ['Can you renovate an old house?', 'Yes. From a kitchen makeover to a full renovation like our Nandanam project, we plan the work around your family.'],
  ['Do you also do interiors?', 'Yes — complete interior design and execution for new and existing homes, including modular kitchens, wardrobes and furniture.'],
];
pages.push({
  file: 'build.html', active: 'build.html',
  title: 'Home Construction, Interiors & Renovation in Kochi | Azim Buildwell',
  desc: 'Build your villa or apartment in Kochi with Azim Buildwell. Home construction, interior design and renovation with 12+ architects and transparent estimates.',
  schema: [crumbLd([['Home', ''], ['Build', 'build.html']]), faqLd(buildFaq), { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Home construction', provider: { '@id': SITE + '#business' }, areaServed: { '@type': 'City', name: 'Kochi' } }],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Build & interiors', '']], kicker: 'Construction · Interiors · Renovation', title: 'Build the home you have always pictured.', lead: 'From the first sketch to the house-warming, one accountable team designs, builds and finishes your home — on budget and built to last.', bg: 'himal-residence.jpg', chips: [['#services', 'New homes'], ['#interiors', 'Interiors'], ['#interiors', 'Renovation'], ['#process', 'Our process']] })}
<section class="band" id="services"><div class="wrap">
  <div class="section-head"><div>${eyebrow('What we build')}<h2 class="split">One team for every kind of <span class="hl">home project</span></h2></div><p class="lead" data-reveal>Villas, apartments, interiors, renovations and commercial spaces — with the same care on every site.</p></div>
  <div class="fgrid">${[[I.home, 'Independent villas', 'Contemporary family villas on your plot — like Himal Residence at Palarivattom.'], [I.crane, 'Apartment projects', 'Boutique apartment buildings, from FAS Lovedale to FAS Grandeur.'], [I.sofa, 'Interior design', 'Complete interiors for apartments and villas, from concept to handover.'], [I.tools, 'Renovation', 'Fresh layouts, new services and modern finishes for older homes.'], [I.camera, 'Commercial spaces', 'Studios, offices and performance spaces such as Imutsa in Kakkanad.'], [I.leaf, 'Landscape & outdoors', 'Gardens, courtyards and outdoor spaces that complete the home.']].map(([ic, t, p], i) => `<div class="fcard" data-reveal style="--d:${(i % 3) * 0.1}s"><span class="ic">${ic}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>
<section class="band band--sky" id="interiors"><div class="wrap split2 split2--rev">
  <div class="img-tall">${img('tata-tritvam.jpg', 'Interior design for a 3 BHK apartment at Tata Tritvam, Kochi', '', 'data-reveal="clip" data-tilt')}</div>
  <div>${eyebrow('Interiors & renovation')}<h2 class="split">Interiors that make a house <span class="hl">feel like yours.</span></h2>
    <p class="lead" data-reveal>Warm materials, smart storage and lighting that changes the mood of a room — designed around how your family lives.</p>
    <ul class="ticks" data-reveal style="--d:.15s"><li>Modular kitchens, wardrobes and custom furniture</li><li>False ceilings, lighting and electrical planning</li><li>3D views before work starts, so there are no surprises</li><li>Full renovations of older homes — layout, plumbing, wiring and finish</li></ul>
    <div data-reveal style="--d:.25s">${btn('#enquire', 'Plan my interiors')}</div></div>
</div></section>
<section class="band" id="process"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('How we build')}<h2 class="split">A clear process, from plot to keys</h2><p class="lead" data-reveal>You always know what is happening on site, what comes next and what it costs.</p></div>
  ${timeline([['Meet & understand', 'We visit your plot and learn how your family lives, what you need and your budget.'], ['Design with our architects', 'Plans, elevations and 3D views, refined with you until they are right.'], ['Transparent estimate', 'An itemised estimate and specifications, agreed before work begins.'], ['Approvals & groundwork', 'We guide you through the permissions and prepare the site.'], ['Build with updates', 'Quality-checked construction, with regular photos and site visits.'], ['Handover & after-care', 'Final checks, a snag list fixed, and support long after you move in.']])}
</div></section>
<section class="band band--navy band--stats"><div class="wrap">${statsBand()}</div></section>
<section class="band"><div class="wrap split2">
  <div>${eyebrow('Start your build')}<h2 class="split">Tell us about your dream home.</h2><p class="lead" data-reveal>Share a few details and we'll set up a free consultation — at our office, on your plot or over a call.</p>
  <div class="mt" data-reveal>${faqHtml(buildFaq.slice(0, 3))}</div></div>
  <div id="enquire">${contactForm('Free build consultation', 'Construction enquiry', sel('b-type', 'project', 'Project type', ['New villa / house', 'Apartment project', 'Interior design', 'Renovation', 'Commercial space']) + sel('b-plot', 'plot', 'Do you have a plot?', ['Yes, I have a plot', 'No, help me find one', 'Not applicable']) + sel('b-loc', 'location', 'Location', [...LOC_NAMES, 'Other area in Kochi']) + inp('b-size', 'size', 'Approx. size (sq.ft / cents)'), 'build')}</div>
</div></section>
<section class="band band--sky"><div class="wrap">${faqHtml(buildFaq.slice(3))}</div></section>
${cta('Ready to build? Let’s talk about your plot.')}`,
});

function timeline(steps) {
  return `<div class="tl"><div class="tl__line"><i></i></div>${steps.map(([t, p], i) => `<div class="tl__item"><div class="tl__dot">${i + 1}</div><div class="tl__card" data-reveal="${i % 2 ? 'right' : 'left'}"><h3>${t}</h3><p>${p}</p></div></div>`).join('')}</div>`;
}

/* ---------- PROJECTS ---------- */
pages.push({
  file: 'projects.html', active: 'projects.html',
  title: 'Our Projects | Villas, Apartments & Interiors in Kochi — Azim Buildwell',
  desc: 'See Azim Buildwell projects across Kochi: Himal Residence villa, FAS Grandeur and FAS Lovedale apartments, Tata Tritvam interiors, Imutsa and Nandanam.',
  schema: [crumbLd([['Home', ''], ['Projects', 'projects.html']]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, description: p.desc })) }],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Projects', '']], kicker: 'Our portfolio', title: 'Homes and spaces we have built across Kochi.', lead: 'Villas, apartments, interiors and renovations — each one designed around the people who live and work in it.', bg: 'fas-lovedale.jpg' })}
<section class="band"><div class="wrap">
  <div class="filters" data-filter-group="#pg" data-reveal>
    <button aria-pressed="true" data-f="all">All projects</button><button aria-pressed="false" data-f="villa">Villas</button><button aria-pressed="false" data-f="apartment">Apartments</button><button aria-pressed="false" data-f="interior">Interiors</button><button aria-pressed="false" data-f="renovation">Renovation</button><button aria-pressed="false" data-f="commercial">Commercial</button>
  </div>
  <div class="pgrid" id="pg">${PROJECTS.map(projCard).join('')}</div>
  <p class="sample">Tap any project for details. Each project can become its own page once the CMS is in place.</p>
</div></section>
<section class="band band--navy band--stats"><div class="wrap">${statsBand()}</div></section>
${testimonials()}
${cta('Your home could be our next proud handover.')}
${lightbox}`,
});

/* ---------- LOCATIONS HUB ---------- */
pages.push({
  file: 'locations.html', active: 'locations.html',
  title: 'Real Estate & Builders Across Kochi | Areas We Serve — Azim Buildwell',
  desc: 'Homes for sale, rent and construction in Kakkanad, Palarivattom, Pachalam, Ernakulam North and across Kochi. Local guides from Azim Buildwell.',
  schema: [crumbLd([['Home', ''], ['Locations', 'locations.html']])],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Locations', '']], kicker: 'Neighbourhood guides', title: 'Find the right neighbourhood for your family.', lead: 'We know these areas street by street — the schools, the commute, the prices and the resale value. Start exploring.', bg: 'collage-strip.jpg' })}
<section class="band"><div class="wrap">${locCards()}</div></section>
<section class="band band--sky"><div class="wrap split2">
  <div>${eyebrow('Across Kochi')}<h2 class="split">Don't see your area?</h2><p class="lead" data-reveal>We work across Kochi and Ernakulam district — Edappally, Kaloor, Vyttila, Thrikkakara, Chembumukku and beyond. Tell us where you're looking.</p><div class="mt" data-reveal>${btn('contact.html', 'Ask about your area')}</div></div>
  <div class="cinfo" data-reveal="right"><div><span class="ic">${I.pin}</span><span><small>Our office</small><b>${BIZ.addr.join(', ')}</b></span></div><a href="tel:${BIZ.tel}"><span class="ic">${I.phone}</span><span><small>Call us</small><b>${BIZ.phone}</b></span></a></div>
</div></section>
${cta()}`,
});

/* ---------- LOCATION PAGES ---------- */
LOCS.forEach(l => {
  const p = PROJECTS.find(x => x.slug === l.proj);
  const qa = [
    [`Do you have homes for sale in ${l.name}?`, `Yes. We help families buy apartments, villas and plots in ${l.name}. See the current listings above or tell us what you need and we'll search for you.`],
    [`Can you build a house in ${l.name}?`, `Yes. We design and build homes in and around ${l.name}, including on your own plot. ${p ? `Our ${p.name} project is right here.` : ''}`],
    [`Are there rental homes in ${l.name}?`, `Yes. See our rental page for homes in ${l.name}, or ask us to find one that fits your family.`],
  ];
  pages.push({
    file: `real-estate-${l.slug}.html`, active: 'locations.html', og: l.img,
    title: `Homes for Sale, Rent & Builders in ${l.name}, Kochi | Azim Buildwell`,
    desc: `Buy, sell, rent or build in ${l.name}, Kochi. Apartments, villas and plots, plus construction and interiors from Azim Buildwell — local experts since 2013.`,
    schema: [crumbLd([['Home', ''], ['Locations', 'locations.html'], [l.name, `real-estate-${l.slug}.html`]]), faqLd(qa)],
    body: `${phero({ crumbs: [['Home', 'index.html'], ['Locations', 'locations.html'], [l.name, '']], kicker: l.kicker, title: `Real estate &amp; builders in ${l.name}, Kochi`, lead: l.intro, bg: l.img, chips: [['#listings', `Homes for sale in ${l.name}`], ['rent.html', 'Rentals'], ['build.html', 'Build here']] })}
<section class="band"><div class="wrap split2">
  <div>${eyebrow(`Why families choose ${l.name}`)}<h2 class="split">Living in <span class="hl">${l.name}</span></h2>
    <ul class="ticks" data-reveal>${l.why.map(x => `<li>${x}</li>`).join('')}</ul>
    <div data-reveal>${btn('contact.html', `Find a home in ${l.name}`)}</div></div>
  ${p ? `<div><div class="pgrid" style="grid-template-columns:1fr">${projCard({ ...p }, 0).replace('class="pcard"', 'class="pcard" style="grid-column:1/-1"')}</div><p class="sample">Our project in ${l.name}: ${p.name}, completed ${p.year}.</p></div>` : ''}
</div></section>
<section class="band band--sky" id="listings"><div class="wrap">
  <div class="section-head"><div>${eyebrow('Homes for sale')}<h2 class="split">Homes for sale in ${l.name}</h2></div><p class="lead" data-reveal>Change the filters to see nearby areas too.</p></div>
  ${listingBar('buy').replace('<option>' + l.name + '</option>', `<option selected>${l.name}</option>`).replace('data-mode="buy"', `data-mode="buy" data-loc="${l.name}"`)}
</div></section>
<section class="band"><div class="wrap">
  <div class="section-head section-head--c">${eyebrow('Questions')}<h2 class="split">${l.name} — good to know</h2></div>${faqHtml(qa)}
</div></section>
<section class="band band--sky"><div class="wrap">
  <div class="section-head">${'<div>' + eyebrow('Nearby') + '<h2 class="split">Explore other areas</h2></div>'}</div>
  <div class="locgrid">${LOCS.filter(x => x !== l).map((x, i) => `<a class="loc" href="real-estate-${x.slug}.html" data-reveal style="--d:${i * 0.1}s">${img(x.img, `Homes in ${x.name}, Kochi`)}<div class="loc__t"><small>${x.kicker}</small><h3>${x.name}</h3><span>Explore ${I.arrow}</span></div></a>`).join('')}
  <a class="loc" href="locations.html" data-reveal style="--d:.3s;background:var(--navy)"><div class="loc__t"><small>Kochi</small><h3>All areas</h3><span>See all ${I.arrow}</span></div></a></div>
</div></section>
${cta(`Looking for a home in ${l.name}?`)}
${lightbox}`,
  });
});

/* ---------- BLOG ---------- */
const POSTS = [
  { file: 'blog-build-or-buy-kochi.html', title: 'Build or buy? A family guide to your first home in Kochi', cat: 'Buying guide', img: 'himal-residence.jpg', ex: 'Weighing an apartment against building your own villa? Here is how to think about cost, time, control and resale.' },
  { soon: 1, title: 'Planning interiors for a 3 BHK: what to do first', cat: 'Interiors', img: 'tata-tritvam.jpg', ex: 'Lessons from our Tata Tritvam project on budgeting, storage and choosing materials that last.' },
  { soon: 1, title: 'Renovate or rebuild? Giving an older Kochi home new life', cat: 'Renovation', img: 'nandanam.jpg', ex: 'When a renovation makes sense, and when starting fresh is the better investment.' },
];
pages.push({
  file: 'blog.html', active: 'blog.html',
  title: 'Insights | Home Buying, Building & Interior Tips for Kochi — Azim Buildwell',
  desc: 'Practical guides for Kochi families: buying a home, building on your plot, interiors, renovation and the real estate market — from the Azim Buildwell team.',
  schema: [crumbLd([['Home', ''], ['Insights', 'blog.html']])],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Insights', '']], kicker: 'Insights', title: 'Advice for the biggest decision your family makes.', lead: 'Straight-talking guides on buying, building, renting and renovating in Kochi — from people who build homes every day.', bg: 'tata-tritvam.jpg' })}
<section class="band"><div class="wrap"><div class="bgrid">${POSTS.map((p, i) => `
  <${p.soon ? 'div' : `a href="${p.file}"`} class="bcard" data-reveal style="--d:${i * 0.1}s">${img(p.img, p.title)}<small>${p.cat}${p.soon ? ' · Coming soon' : ''}</small><h3>${p.title}</h3><p>${p.ex}</p>${p.soon ? '' : `<span class="link-arrow mt" style="margin-top:14px">Read article ${I.arrow}</span>`}</${p.soon ? 'div' : 'a'}>`).join('')}
</div><p class="sample">Publish two or more articles a month from the CMS to grow search traffic.</p></div></section>
${cta()}`,
});

pages.push({
  file: 'blog-build-or-buy-kochi.html', active: 'blog.html', ogType: 'article',
  title: 'Build or Buy a Home in Kochi? A Family Guide | Azim Buildwell',
  desc: 'Should your family buy an apartment or build a house in Kochi? Compare cost, time, control and resale value with this practical guide from Azim Buildwell.',
  schema: [crumbLd([['Home', ''], ['Insights', 'blog.html'], ['Build or buy?', 'blog-build-or-buy-kochi.html']]), { '@context': 'https://schema.org', '@type': 'Article', headline: 'Build or buy? A family guide to your first home in Kochi', author: { '@type': 'Organization', name: BIZ.short }, publisher: { '@id': SITE + '#business' }, image: SITE + IMG + 'himal-residence.jpg', mainEntityOfPage: SITE + 'blog-build-or-buy-kochi.html' }],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Insights', 'blog.html'], ['Build or buy?', '']], kicker: 'Buying guide', title: 'Build or buy? A family guide to your first home in Kochi', lead: 'Two good paths to the same goal. Here is how to decide which one suits your family.', bg: 'himal-residence.jpg' })}
<section class="band"><article class="wrap article">
  <p data-reveal>For most families in Kochi, a home is the largest purchase they will ever make. One of the first questions is simple to ask and hard to answer: should we buy a ready apartment or villa, or build our own house?</p>
  <p data-reveal>Having helped families do both since 2013, here is how we suggest thinking it through.</p>
  <h2>1. Start with how you want to live</h2>
  <p>Apartments suit families who value security, shared amenities and low upkeep, and who want to be close to work and schools. An independent house suits families who want space, privacy, a garden, room for parents to move in later, or a design that is entirely their own.</p>
  <h2>2. Compare the full cost, not just the price</h2>
  <p>When you buy, the price is mostly known up front. When you build, the land, design, construction, approvals and interiors add up separately — which gives you control, but needs careful planning.</p>
  <table class="compare"><thead><tr><th></th><th>Buying ready</th><th>Building your own</th></tr></thead><tbody>
    <tr><td><b>Move-in time</b></td><td>Weeks to a few months</td><td>Usually a year or more, depending on size</td></tr>
    <tr><td><b>Control over design</b></td><td>Limited to finishes and interiors</td><td>Complete — layout, materials, everything</td></tr>
    <tr><td><b>Cost certainty</b></td><td>High — price agreed up front</td><td>Good with a detailed, itemised estimate</td></tr>
    <tr><td><b>Upkeep</b></td><td>Shared through the association</td><td>Yours to plan and manage</td></tr>
    <tr><td><b>Best for</b></td><td>Working families wanting convenience</td><td>Families wanting space and a home to grow into</td></tr></tbody></table>
  <div class="callout"><b>Our tip:</b> whichever you choose, get the building checked by an engineer before you commit. Problems hidden behind fresh paint are the most expensive ones.</div>
  <h2>3. Think about location and resale</h2>
  <p>Areas like Kakkanad, Palarivattom and Ernakulam North stay in demand because of jobs, transport and schools. A well-built home in a well-connected area is easier to rent out or sell later — whichever route you take.</p>
  <h2>4. You don't have to choose alone</h2>
  <p>Many of our clients start out planning to buy and end up building — or the other way around — once they see the numbers side by side. Because we do both, we can give you an honest comparison for your budget and your family.</p>
  <div data-reveal class="mt">${btn('contact.html', 'Get a free side-by-side comparison')}</div>
</article></section>
${cta()}`,
});

/* ---------- CONTACT ---------- */
const contactFaq = [
  ['What are your office hours?', 'Please call or WhatsApp ahead to fix a time — we are often on site, and we want to give you our full attention.'],
  ['Is the first consultation free?', 'Yes. The first meeting to understand your needs is free, with no obligation.'],
  ['Can we meet on my plot or at my home?', 'Yes. For construction, renovation and valuations we usually start with a visit to the site.'],
];
pages.push({
  file: 'contact.html', active: 'contact.html',
  title: 'Contact Azim Buildwell | Builders & Real Estate Office in Kochi',
  desc: 'Contact Azim Buildwell in Chembumukku, Kochi. Call or WhatsApp +91 94971 89212 or email azimbuildwell@gmail.com for buying, selling, renting or building.',
  schema: [crumbLd([['Home', ''], ['Contact', 'contact.html']]), faqLd(contactFaq)],
  body: `${phero({ crumbs: [['Home', 'index.html'], ['Contact', '']], kicker: "Let's connect", title: 'Let’s talk about your home.', lead: 'Buying, selling, renting or building — tell us what you have in mind. A real person will get back to you, usually within a working day.', bg: 'quality-homes.png' })}
<section class="band"><div class="wrap split2" style="align-items:start">
  <div>${eyebrow('Reach us directly')}<h2 class="split" style="margin-bottom:28px">We're a call away.</h2>
    <div class="cinfo" data-reveal>
      <a href="tel:${BIZ.tel}"><span class="ic">${I.phone}</span><span><small>Call us</small><b>${BIZ.phone}</b></span></a>
      <a href="https://wa.me/${BIZ.wa}" target="_blank" rel="noopener"><span class="ic">${I.wa}</span><span><small>WhatsApp</small><b>${BIZ.phone}</b></span></a>
      <a href="mailto:${BIZ.email}"><span class="ic">${I.mail}</span><span><small>Email</small><b>${BIZ.email}</b></span></a>
      <div><span class="ic">${I.pin}</span><span><small>Visit our office</small><b>${BIZ.addr.join('<br>')}</b></span></div>
      <a href="${BIZ.insta}" target="_blank" rel="noopener"><span class="ic">${I.insta}</span><span><small>Instagram</small><b>@azim.buildwell</b></span></a>
    </div></div>
  <div id="enquire">${contactForm('Send us a message', 'Website enquiry', sel('c-need', 'need', 'I want to', ['Buy a home', 'Sell a property', 'Rent a home', 'Let my property', 'Build a house', 'Interiors / renovation']) + inp('c-email', 'email', 'Email (optional)', 'email') + sel('c-loc', 'location', 'Preferred area', ['Anywhere in Kochi', ...LOC_NAMES]) + sel('c-time', 'call_time', 'Best time to call', ['Morning', 'Afternoon', 'Evening']), 'contact')}</div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap"><div class="map" data-reveal="zoom"><iframe title="Azim Buildwell office location, Chembumukku, Kochi" src="https://www.google.com/maps?q=Chembumukku%2C%20Kochi%2C%20Kerala%20682021&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></section>
<section class="band band--sky"><div class="wrap"><div class="section-head section-head--c">${eyebrow('Before you visit')}<h2 class="split">Good to know</h2></div>${faqHtml(contactFaq)}</div></section>`,
});

/* ---------- 404 ---------- */
pages.push({
  file: '404.html', active: '', noindex: 1,
  title: 'Page not found | Azim Buildwell', desc: 'The page you were looking for could not be found.',
  body: `<section class="nf"><div><b class="split">404</b><h1 style="font-size:2rem;margin:10px 0 14px">This room hasn't been built yet.</h1><p class="lead" style="margin:0 auto 30px">The page you're looking for may have moved. Let's get you home.</p>${btn('index.html', 'Back to home')}</div></section>`,
});

/* ---------- Write ---------- */
pages.forEach(p => fs.writeFileSync(path.join(OUT, p.file), head(p) + '\n' + header(p.active) + p.body + footer()));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => !p.noindex).map(p => `  <url><loc>${SITE}${p.file === 'index.html' ? '' : p.file}</loc><lastmod>${today}</lastmod><priority>${p.file === 'index.html' ? '1.0' : p.file.startsWith('real-estate') || p.file.startsWith('blog-') ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
/* Minified stylesheet for production (edit css/style.css, then rebuild) */
const css = fs.readFileSync(path.join(OUT, 'css/style.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();
fs.writeFileSync(path.join(OUT, 'css/style.min.css'), css);
console.log('Built', pages.length, 'pages · css', (css.length / 1024).toFixed(1) + ' KB');
