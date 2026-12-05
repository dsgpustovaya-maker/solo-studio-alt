/* Страница кейса. Каждая страница (trust.html, laperla.html…) — короткий файл с <main data-case="id">,
   а содержимое собирается здесь из CASES. Тексты — ключи в js/i18n.js, их переводит js/main.js.
   Подключать ДО main.js: сначала строим разметку, потом main.js переводит её и включает анимации. */
(() => {
  // blocks: wide — картинки во всю ширину; three/two — колонки; phone — мобильная версия в рамке телефона;
  // eyebrow — подзаголовок перед блоком. Элемент картинки: [файл, alt, ключ подписи]
  const CASES = [
    {
      id: 'wellness', title: 'Wellness Wave', tag: 'work.1.tag', year: 2026, k: 'case', cap: 'wellness',
      hero: { src: 'img/cases/wellness/cover.webp', alt: 'Wellness Wave visual identity: website banner on a monitor' },
      link: { href: 'https://www.behance.net/gallery/252268819/WELLNESS-WAVE-Complete-Brand-Identity-Web-Design', key: 'case.behance' },
      blocks: [
        { kind: 'wide', items: [['website-covers.webp', 'Hero banners for the Wellness Wave website', 'g1'], ['article-covers.webp', 'Blog and article cover templates', 'g2']] },
        { kind: 'two', items: [['social-posts.webp', 'Instagram carousels on phone mockups', 'g3'], ['social-grid.webp', 'Instagram profile grid', 'g4']] },
        { kind: 'wide', items: [['pinterest.webp', 'Vertical Pinterest pins', 'g5'], ['postcards.webp', 'Branded postcards and thank-you cards', 'g6']] },
        { kind: 'two', items: [['infographics.webp', 'Smoothie recipe infographic cards', 'g7'], ['smoothies.webp', 'Weekly smoothie series and phone mockup', 'g8']] }
      ]
    },
    {
      id: 'trust', title: 'Trust Realty Phuket', tag: 'work.tagSite', year: 2026,
      hero: { src: 'img/cases/trust/mockup-cover.jpg', alt: 'Trust Realty Phuket website in a browser window and on two phones' },
      blocks: [
        { kind: 'wide', items: [['mockup-browser.jpg', 'Featured properties section in a browser window', 'a1'], ['mockup-phones.jpg', 'Three phones with the mobile version', 'a2']] },
        { kind: 'laptop', items: [['desktop-scroll.jpg', 'The full Trust Realty Phuket homepage scrolling on a laptop']] },
        { kind: 'wide', items: [['final-2.jpg', 'Blocks “Invest in comfort”, “Why choose us” and “100% transparent deals”', 'g1'], ['final-3.jpg', 'Block about the agency and a gallery of property photos', 'g2'], ['final-4.jpg', 'How we work, FAQ, request form and footer', 'g3']] },
        { kind: 'two', eyebrow: 'trust.pathH', items: [['proto-1.jpg', 'Grayscale prototype of the homepage, version 1', 'c1'], ['proto-2.jpg', 'Grayscale prototype of the homepage, version 2', 'c2']] }
      ]
    },
    {
      id: 'lumen', title: 'Lumen Villas', tag: 'work.tagSite', year: 2026,
      hero: { src: 'img/cases/lumen/mockup-cover.jpg', alt: 'Lumen Villas website in a browser window and on two phones: dark first screen with a villa among palms' },
      blocks: [
        { kind: 'wide', items: [['mockup-browser.jpg', 'Property catalog section in a browser window: photo tiles and an orange accent', 'a1'], ['mockup-phones.jpg', 'Three phones with the mobile version: catalog, first screen and request form', 'a2']] },
        { kind: 'laptop', items: [['desktop-scroll.jpg', 'The full Lumen Villas homepage scrolling on a laptop']] },
        { kind: 'wide', items: [['final-1.jpg', 'First screen, villa and apartment categories, five benefits', 'g1'], ['final-2.jpg', 'Catalog preview, services and a three-step process over a villa photo', 'g2'], ['final-3.jpg', 'FAQ, request form over a kitchen photo and footer', 'g3']] }
      ]
    },
    {
      id: 'laperla', title: 'La Perla', tag: 'work.tagShop', year: 2025, note: true,
      hero: { src: 'img/cases/laperla/cover.jpg', alt: 'Model in a black lace corset with the La Perla logo' },
      link: { href: 'https://luxe-lingerie-ua.com/', key: 'case.live' },
      blocks: [
        { kind: 'laptop', items: [['design.jpg', 'The full La Perla homepage scrolling on a laptop']] },
        { kind: 'three', items: [['concept-alt.jpg', 'Alternative homepage concept, grayscale prototype', 'g2'], ['prototype-chosen.jpg', 'Grayscale homepage prototype chosen by the client', 'g5'], ['design.jpg', 'Homepage design of the La Perla online store', 'g1']] },
        { kind: 'two', items: [['sarrieri.jpg', 'I.D. Sarrieri brand banner with a model in an embroidered bodysuit', 'g3'], ['sizes.jpg', 'International size chart for bras and briefs', 'g4']] }
      ]
    },
    {
      id: 'zilarra', title: 'ZIL’ARRA', tag: 'work.tagShop', year: 2025, note: true, preview: 'img/work/zilarra.mp4',
      hero: { video: 'img/cases/zilarra/cover.mp4', src: 'img/cases/zilarra/poster.jpg', alt: 'ZIL’ARRA brand video: silver rings on a fork' },
      link: { href: 'https://zilarra.com.ua/', key: 'case.live' },
      blocks: [
        { kind: 'three', items: [['option-1.jpg', 'Burgundy homepage concept', 'g1'], ['option-2.jpg', 'Monochrome homepage concept', 'g2'], ['design.jpg', 'Homepage of the ZIL’ARRA online store', 'g3']] },
        { kind: 'phone', items: [['mobile.jpg', 'Mobile version of the ZIL’ARRA homepage', 'g4']] }
      ]
    },
    {
      id: 'odeja', title: 'ODEJA', tag: 'work.tagShop', year: 2024, note: true,
      hero: { src: 'img/cases/odeja/cover.jpg', alt: 'Woman in an olive oversized wool coat against a dark glass tower', pos: '50% 35%' },
      link: { href: 'https://odeja.com.ua/', key: 'case.live' },
      blocks: [
        { kind: 'three', items: [['option-1.jpg', 'Editorial homepage option with numbered looks', 'g1'], ['option-2.jpg', 'Homepage option with a New Arrivals slider and prices', 'g2'], ['design.jpg', 'Final homepage design of the ODEJA online store', 'g3']] },
        { kind: 'phone', items: [['mobile.jpg', 'Mobile version of the ODEJA homepage', 'g4']] }
      ]
    },
    {
      id: 'reelsgive', title: 'ReelsGive', tag: 'work.tagDeck', year: 2025, dir: 'reelsgive/2026',
      hero: { src: 'img/cases/reelsgive/2026/mockup.webp', alt: 'Redesigned ReelsGive presentation on a laptop with four slides around it' },
      blocks: [
        { kind: 'wide', items: [['cover.webp', 'Cover: ReelsGive wordmark, the two hosts and key benefits in cards', 'g1'], ['format.webp', 'Slide “What makes ReelsGive unique?” with five numbered cards', 'g2'], ['who.webp', 'Slide “ReelsGive suits you if” with Start and Scale audience cards', 'g3']] }
      ]
    },
    {
      id: 'beauty-forum', title: 'Beauty Forum', tag: 'work.tagWeb', year: 2026, k: 'bf', cap: 'bf',
      hero: { src: 'img/cases/beauty-forum/cover.jpg', alt: 'Beauty Forum landing page in a browser window and on a phone: the first screen with a neon portrait and the BEAUTY FORUM title' },
      blocks: [
        { kind: 'laptop', items: [['desktop-scroll.jpg', 'The full Beauty Forum landing page scrolling on a laptop']] },
        { kind: 'wide', items: [['speakers.jpg', 'Speakers block: two headliners on pink cards with large names and Instagram handles', 'a2'], ['tickets.jpg', 'Ticket prices: Standard, Premium marked as best seller and video recording', 'a3'], ['orgs.jpg', 'Organizers block: three portrait cards, the main organizer in the center', 'a4'], ['mobile.jpg', 'Five phones with the mobile version: first screen, audience, tickets, countdown and FAQ', 'a5']] }
      ]
    }
  ];
  // Порядок кейсов: первые пять показаны в ленте на главной, все — на странице work.html.
  // От этого порядка зависят номера (01/08) и «Следующий кейс».
  const ORDER = ['trust', 'laperla', 'beauty-forum', 'zilarra', 'reelsgive', 'wellness', 'lumen', 'odeja'];
  CASES.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  // превью для списка работ: img/work/<id>.<ext>
  const THUMB = { wellness: 'webp', reelsgive: 'webp' };
  const n2 = v => String(v).padStart(2, '0');

  // Страница «Все работы» (work.html): сетка всех кейсов
  const list = document.querySelector('main[data-list]');
  if (list) {
    list.className = 'case';
    list.innerHTML = `
  <section class="c-hero wk-hero">
    <div class="wrap">
      <a class="back" href="index.html#work"><i aria-hidden="true">←</i> <span data-i18n="alt.home">Home</span></a>
      <p class="eyebrow"><span>(${n2(CASES.length)})</span> <span data-i18n="work.h">Selected work</span></p>
      <h1 class="c-title"><span class="ln"><span data-i18n="ui.backWork">All work</span></span></h1>
      <p class="c-lead rv" data-i18n="work.lead"></p>
    </div>
  </section>
  <section class="sec light wk">
    <div class="wrap">
      <ol class="wk-grid">${CASES.map((c, j) => `
        <li class="hz-card wk-card rv" style="--i:${j % 3}"><a href="${c.id}.html"><span class="hz-img">${c.preview
          ? `<video src="${c.preview}" poster="img/work/${c.id}.jpg" muted loop playsinline preload="metadata" aria-label="${c.title}"></video>`
          : `<img src="img/work/${c.id}.${THUMB[c.id] || 'jpg'}" alt="${c.title}" loading="lazy">`}</span><span class="hz-txt"><span class="n">${n2(j + 1)}</span><span class="t">${c.title}</span><span class="g"><span data-i18n="${c.tag}"></span> · ${c.year}</span><span class="hz-go"><span data-i18n="hz.case">Case study</span> <i>→</i></span></span></a></li>`).join('')}
      </ol>
      <p class="more"><a class="link" href="https://www.behance.net/dsg_pustovaya" target="_blank" rel="noopener"><span data-i18n="work.moreH">More on Behance</span> <i>↗</i></a></p>
    </div>
  </section>
  <section class="sec dark c-end">
    <div class="wrap">
      <div class="c-cta rv">
        <h2 class="big" data-i18n="case.next">Want a project like this?</h2>
        <div class="c-cta-row"><a class="btn" href="index.html#contact"><span data-i18n="ui.cta">Discuss a project</span><i>↗</i></a></div>
      </div>
    </div>
    <footer class="foot wrap">
      <span>© <span class="year">2026</span> SOLO STUDIO</span>
      <a href="index.html" data-i18n="alt.home">Home</a>
    </footer>
  </section>`;
    addCalc(list);
    return;
  }

  const main = document.querySelector('main[data-case]');
  if (!main) return;
  const i = CASES.findIndex(c => c.id === main.dataset.case);
  const c = CASES[i], next = CASES[(i + 1) % CASES.length];
  const k = c.k || c.id, cap = c.cap || c.id, dir = `img/cases/${c.dir || c.id}/`;

  const fig = ([file, alt, key], cls = '') =>
    `<figure class="c-fig rv ${cls}"><div class="c-img"><img src="${dir}${file}" alt="${alt}" loading="lazy"></div>` +
    `<figcaption data-i18n="${key === 'logo' ? 'trust.logo' : `${cap}.${key}`}"></figcaption></figure>`;

  const block = b => {
    const head = b.eyebrow ? `<p class="eyebrow c-eyebrow"><span>—</span> <span data-i18n="${b.eyebrow}"></span></p>` : '';
    // ноутбук: длинный скриншот сайта плавно листается внутри экрана (прокрутку включает js/main.js)
    if (b.kind === 'laptop') return head + `<div class="c-laptop">${b.items.map(it =>
      `<figure class="c-fig rv"><div class="laptop"><div class="lt-lid"><div class="lt-screen" tabindex="0" aria-label="${it[1]}"><img src="${dir}${it[0]}" alt="${it[1]}" loading="lazy"></div></div><div class="lt-base"></div></div><figcaption data-i18n="lt.cap"></figcaption></figure>`).join('')}</div>`;
    if (b.kind === 'phone') return head + `<div class="c-phone">${b.items.map(it =>
      `<figure class="c-fig rv"><div class="phone"><img src="${dir}${it[0]}" alt="${it[1]}" loading="lazy"></div><figcaption data-i18n="${cap}.${it[2]}"></figcaption></figure>`).join('')}</div>`;
    return head + `<div class="c-grid c-${b.kind}">${b.items.map(it => fig(it, b.kind === 'wide' ? 'par' : '')).join('')}</div>`;
  };

  const heroMedia = c.hero.video
    ? `<video src="${c.hero.video}" poster="${c.hero.src}" autoplay muted loop playsinline preload="metadata" aria-label="${c.hero.alt}"></video>`
    : `<img src="${c.hero.src}" alt="${c.hero.alt}"${c.hero.pos ? ` style="object-position:${c.hero.pos}"` : ''}>`;

  main.className = 'case';
  main.innerHTML = `
  <section class="c-hero">
    <div class="wrap">
      <a class="back" href="work.html"><i aria-hidden="true">←</i> <span data-i18n="ui.backWork">All work</span></a>
      <p class="eyebrow"><span>(${n2(i + 1)}/${n2(CASES.length)})</span> <span data-i18n="${c.tag}"></span> <span>· ${c.year}</span></p>
      <h1 class="c-title">${c.title.split(' ').map(w => `<span class="ln"><span>${w}</span></span>`).join(' ')}</h1>
      <div class="c-intro">
        <p class="c-lead rv" data-i18n="${k}.lead"></p>
        <dl class="c-meta rv">
          <div><dt data-i18n="case.client">Client</dt><dd data-i18n="${k}.clientV"></dd></div>
          <div><dt data-i18n="case.service">Services</dt><dd data-i18n="${k}.serviceV"></dd></div>
          <div><dt data-i18n="case.year">Year</dt><dd>${c.year}</dd></div>
        </dl>
      </div>
    </div>
    <figure class="c-cover par">${heroMedia}</figure>
  </section>

  <section class="sec light c-story">
    <div class="wrap">
      <ol class="c-tsr">
        ${['task', 'solution', 'result'].map((s, j) =>
          `<li class="rv" style="--i:${j}"><span class="n">${n2(j + 1)}</span><h2 data-i18n="case.${s}"></h2><p data-i18n="${k}.${s}P"></p></li>`).join('')}
      </ol>
      <div class="c-blocks">${c.blocks.map(block).join('')}</div>
    </div>
  </section>

  <section class="sec dark c-end">
    <div class="wrap">
      <div class="c-cta rv">
        <h2 class="big" data-i18n="case.next">Want a project like this?</h2>
        <div class="c-cta-row">
          <a class="btn" href="index.html#contact"><span data-i18n="ui.cta">Discuss a project</span><i>↗</i></a>
          ${c.link ? `<a class="link" href="${c.link.href}" target="_blank" rel="noopener"><span data-i18n="${c.link.key}"></span> <i>↗</i></a>` : ''}
        </div>
        ${c.note ? `<p class="c-note" data-i18n="${k}.note"></p>` : ''}
      </div>
      <a class="c-next" href="${next.id}.html">
        <span class="eyebrow"><span>→</span> <span data-i18n="alt.nextCase">Next case</span></span>
        <span class="c-next-t">${next.title}</span>
        <span class="c-next-img"><img src="${next.hero.src}" alt="" loading="lazy"></span>
      </a>
    </div>
    <footer class="foot wrap">
      <span>© <span class="year">2026</span> SOLO STUDIO</span>
      <a href="index.html" data-i18n="alt.home">Home</a>
    </footer>
  </section>`;

  addCalc(main);

  // та же единственная закреплённая кнопка «Розрахувати вартість», что и на главной, и окно калькулятора
  function addCalc(el) {
  el.insertAdjacentHTML('afterend', `<button class="fab btn" type="button" data-open-calc aria-hidden="true" tabindex="-1"><span data-i18n="calc.open">Estimate the cost</span><i>→</i></button>
<dialog class="calc" id="calc" aria-labelledby="calcH">
  <button class="calc-x" type="button" data-close-calc aria-label="Close">×</button>
  <p class="eyebrow" id="calcStep"></p>
  <div class="calc-bar"><i id="calcBar"></i></div>
  <h2 id="calcH"></h2>
  <div class="calc-body" id="calcBody" aria-live="polite"></div>
  <div class="calc-nav" id="calcNav">
    <button class="calc-back" type="button" id="calcBack"><span data-i18n="calc.back">← Back</span></button>
    <button class="btn" type="button" id="calcNext"><span data-i18n="calc.next">Next</span><i>→</i></button>
  </div>
</dialog>`);
  }
})();
