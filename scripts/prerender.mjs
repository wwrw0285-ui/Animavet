// Предварительная отрисовка (prerender) всех страниц сайта в статический HTML.
// Запускается автоматически в `npm run build` после клиентской и SSR-сборок.
//
// Что делает:
//  1. Для главной и каждой посадочной страницы (src/data/pages.ts) вставляет готовую разметку в <div id="root">
//  2. Подставляет уникальные title / description / canonical / Open Graph
//  3. Добавляет микроразметку Schema.org (VeterinaryCare, FAQPage, BreadcrumbList, Service)
//  4. Генерирует sitemap.xml и копирует robots.txt, CNAME, файл верификации Яндекса в dist

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, servicePages, SITE_URL, faqData, siteData, spbDistricts, loDistricts } = ssr;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const today = new Date().toISOString().slice(0, 10);

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- Schema.org ----------
const businessId = `${SITE_URL}/#business`;

const business = {
  '@context': 'https://schema.org',
  '@type': 'VeterinaryCare',
  '@id': businessId,
  name: 'AnimaVet',
  description:
    'Гуманное усыпление и кремация животных на дому в Санкт-Петербурге и Ленинградской области. Круглосуточный выезд.',
  url: SITE_URL + '/',
  image: OG_IMAGE,
  logo: `${SITE_URL}/logo.svg`,
  telephone: '+79214311794',
  email: siteData.email,
  priceRange: '1000-12500 RUB',
  sameAs: [siteData.telegram, siteData.max],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Санкт-Петербург',
    addressRegion: 'Ленинградская область',
    addressCountry: 'RU',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 59.9343, longitude: 30.3351 },
  areaServed: [
    { '@type': 'City', name: 'Санкт-Петербург' },
    { '@type': 'AdministrativeArea', name: 'Ленинградская область' },
    ...spbDistricts.map((d) => ({ '@type': 'AdministrativeArea', name: `${d} район, Санкт-Петербург` })),
    ...loDistricts.map((d) => ({ '@type': 'AdministrativeArea', name: `${d}, Ленинградская область` })),
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+79214311794',
    contactType: 'customer service',
    areaServed: 'RU',
    availableLanguage: 'Russian',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Услуги AnimaVet',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Гуманное усыпление животных на дому' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Индивидуальная кремация животных' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Общая кремация животных' } },
    ],
  },
};

const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

const breadcrumbLd = (page) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL + '/' },
    { '@type': 'ListItem', position: 2, name: page.name, item: `${SITE_URL}/${page.slug}/` },
  ],
});

const serviceLd = (page) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: page.h1,
  serviceType: page.name,
  description: page.description,
  url: `${SITE_URL}/${page.slug}/`,
  provider: { '@id': businessId },
  areaServed: [
    { '@type': 'City', name: 'Санкт-Петербург' },
    { '@type': 'AdministrativeArea', name: 'Ленинградская область' },
  ],
});

// ---------- Сборка страниц ----------
function buildHtml({ slug, title, description, url, extraLd }) {
  let html = template;
  const setMeta = (re, value) => {
    html = html.replace(re, (_, a, b) => `${a}${escAttr(value)}${b}`);
  };

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(title)}</title>`);
  setMeta(/(<meta name="description" content=")[^"]*(")/, description);
  setMeta(/(<link rel="canonical" href=")[^"]*(")/, url);
  setMeta(/(<meta property="og:url" content=")[^"]*(")/, url);
  setMeta(/(<meta property="og:title" content=")[^"]*(")/, title);
  setMeta(/(<meta property="og:description" content=")[^"]*(")/, description);
  setMeta(/(<meta name="twitter:title" content=")[^"]*(")/, title);
  setMeta(/(<meta name="twitter:description" content=")[^"]*(")/, description);

  const ld = [business, ...extraLd].map(jsonLd).join('\n    ');
  html = html.replace('</head>', `    ${ld}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${render(slug)}</div>`);
  return html;
}

// Главная
fs.writeFileSync(
  path.join(dist, 'index.html'),
  buildHtml({
    slug: '',
    title: 'AnimaVet — гуманное усыпление и кремация животных в Санкт-Петербурге',
    description:
      'Гуманное усыпление и кремация животных на дому в Санкт-Петербурге и Ленинградской области. Круглосуточный выезд ветеринара, индивидуальная и общая кремация, возврат праха.',
    url: SITE_URL + '/',
    extraLd: [faqLd(faqData)],
  }),
);

// Посадочные страницы
for (const page of servicePages) {
  const dir = path.join(dist, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    buildHtml({
      slug: page.slug,
      title: page.title,
      description: page.description,
      url: `${SITE_URL}/${page.slug}/`,
      extraLd: [serviceLd(page), breadcrumbLd(page), faqLd(page.faq)],
    }),
  );
}

// ---------- sitemap.xml ----------
const urls = [
  { loc: SITE_URL + '/', priority: '1.0', changefreq: 'weekly' },
  ...servicePages.map((p) => ({ loc: `${SITE_URL}/${p.slug}/`, priority: '0.8', changefreq: 'monthly' })),
];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
      )
      .join('\n') +
    `\n</urlset>\n`,
);

// ---------- 404 ----------
fs.writeFileSync(
  path.join(dist, '404.html'),
  `<!doctype html><html lang="ru"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex" /><title>Страница не найдена — AnimaVet</title>
<style>body{margin:0;background:#F6F3EC;color:#262B23;font-family:Georgia,serif;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}
a{color:#29342A;font-weight:700}</style></head>
<body><div><h1>Страница не найдена</h1><p><a href="/">Перейти на главную</a></p><p>Телефон: <a href="${siteData.phoneLink}">${siteData.phone}</a></p></div></body></html>`,
);

// ---------- Статические файлы из корня репозитория ----------
for (const f of fs.readdirSync(root)) {
  if (f === 'robots.txt' || f === 'CNAME' || f === '.nojekyll' || /^yandex_.*\.html$/.test(f)) {
    fs.copyFileSync(path.join(root, f), path.join(dist, f));
  }
}

console.log(`Prerendered: / + ${servicePages.length} pages, sitemap.xml, 404.html`);
