/* Альтернативная главная: язык, превью работ за курсором, FAQ, появление при скролле. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Статистика: события уходят в Google Analytics 4, если на странице есть gtag (подключается в <head>).
  // Без счётчика вызовы просто ничего не делают.
  const track = (name, params = {}) => {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, { page_path: location.pathname, ...params }); } catch (e) {}
  };

  // Новые строки, которых нет на основном сайте
  const ALT = {
    en: {
      'alt.kicker': 'Independent digital designer',
      'alt.lead': 'Websites, landing pages and online stores for entrepreneurs, public figures and events.',
      'alt.approach': 'Approach',
      'alt.workH': 'Work that sells',
      'alt.process': 'Process',
      'alt.faqH': 'Questions before we start',
      'alt.slideKick': '(Solo Studio)',
      'alt.slideH1': 'Ideas', 'alt.slideH2': 'that', 'alt.slideH3': 'sell.',
      'alt.slideP': 'I turn your business into a clear website that people remember and want to contact.',
      'alt.slideBtn': 'See work',
      'alt.st1': 'Design', 'alt.st2': 'that sells',
      'alt.nextCase': 'Next case', 'alt.home': 'Home',
      'hz.case': 'Case study', 'wk.metaTitle': 'All work — SOLO STUDIO', 'hz.all': 'See all cases', 'lt.cap': 'Desktop version',
      // заявка прямо из калькулятора
      'cl.h': 'Get an exact quote',
      'cl.p': 'Leave your name and how to reach you. I’ll send the exact price within a day, free and with no obligation.',
      'cl.how': 'How should I contact you?', 'cl.phone': 'Phone',
      'cl.ph.tg': '@username or phone number', 'cl.ph.wa': '+1 555 000 0000', 'cl.ph.vb': '+380 00 000 0000', 'cl.ph.mail': 'name@email.com', 'cl.ph.phone': '+1 555 000 0000',
      'cl.send': 'Send the estimate',
      'cl.done': 'Thank you! Your estimate is with me. I’ll get in touch within a day.',
      // кейс Lumen Villas
      'lumen.metaTitle': 'Lumen Villas — SOLO STUDIO case study',
      'lumen.lead': 'A dark, premium website concept for a Phuket real estate agency: villas and apartments to live in, rent out or invest in.',
      'lumen.clientV': 'Real estate agency, Phuket (concept)',
      'lumen.serviceV': 'Concept, naming, English copy, web design, responsive layout',
      'lumen.taskP': 'Show villas and apartments on Phuket to foreign buyers so that the site feels premium from the first screen. The visitor should quickly find the right type of home, understand how the deal works and leave a request.',
      'lumen.solutionP': 'I built the concept on a dark background with a warm orange accent: large photos of the homes do the selling, and the orange leads the eye to the buttons. Right under the first screen the visitor chooses between villas and apartments, then sees five reasons to trust the agency, a catalog preview, services, a three-step process, FAQ and a short request form. I came up with the Lumen Villas name and logo and wrote all the copy in English.',
      'lumen.resultP': 'A finished homepage concept for desktop and mobile: calm, expensive-looking and easy to scan. Every block leads to one action, a request for a personal selection of homes.',
      'lumen.a1': 'Property catalog in a browser window', 'lumen.a2': 'Mobile version',
      'lumen.g1': 'Homepage: first screen, categories and benefits', 'lumen.g2': 'Catalog, services and how it works', 'lumen.g3': 'FAQ, request form and footer'
    },
    uk: {
      'alt.kicker': 'Незалежна діджитал-дизайнерка',
      'alt.lead': 'Сайти, лендинги та інтернет-магазини для підприємців, публічних людей і подій.',
      'alt.approach': 'Підхід',
      'alt.workH': 'Роботи, що продають',
      'alt.process': 'Процес',
      'alt.faqH': 'Питання перед стартом',
      'alt.slideKick': '(Solo Studio)',
      'alt.slideH1': 'Ідеї,', 'alt.slideH2': 'що', 'alt.slideH3': 'продають.',
      'alt.slideP': 'Перетворюю ваш бізнес на зрозумілий сайт, який запам’ятовують і з якого хочеться написати.',
      'alt.slideBtn': 'Дивитись роботи',
      'alt.st1': 'Дизайн,', 'alt.st2': 'що продає',
      'alt.nextCase': 'Наступний кейс', 'alt.home': 'Головна',
      'hz.case': 'Дивитись кейс', 'wk.metaTitle': 'Усі роботи — SOLO STUDIO', 'hz.all': 'Дивитись усі кейси', 'lt.cap': 'Версія для комп’ютера',
      'cl.h': 'Отримати точний розрахунок',
      'cl.p': 'Залиште ім’я та як з вами зв’язатися. Протягом дня надішлю точну ціну — безкоштовно й ні до чого не зобов’язує.',
      'cl.how': 'Як з вами зв’язатися?', 'cl.phone': 'Телефон',
      'cl.ph.tg': '@username або номер телефону', 'cl.ph.wa': '+380 00 000 0000', 'cl.ph.vb': '+380 00 000 0000', 'cl.ph.mail': 'name@email.com', 'cl.ph.phone': '+380 00 000 0000',
      'cl.send': 'Надіслати розрахунок',
      'cl.done': 'Дякую! Ваш розрахунок у мене. Зв’яжуся з вами протягом дня.',
      'lumen.metaTitle': 'Lumen Villas — кейс SOLO STUDIO',
      'lumen.lead': 'Темна преміальна концепція сайту для агентства нерухомості на Пхукеті: вілли й апартаменти, щоб жити, здавати чи інвестувати.',
      'lumen.clientV': 'Агентство нерухомості, Пхукет (концепція)',
      'lumen.serviceV': 'Концепція, нейминг, тексти англійською, вебдизайн, адаптив',
      'lumen.taskP': 'Показати вілли й апартаменти на Пхукеті іноземним покупцям так, щоб сайт виглядав преміально з першого екрана. Відвідувач має швидко знайти потрібний тип житла, зрозуміти, як проходить угода, і залишити заявку.',
      'lumen.solutionP': 'Побудувала концепцію на темному тлі з теплим помаранчевим акцентом: продають великі фото будинків, а помаранчевий веде погляд до кнопок. Одразу під першим екраном відвідувач обирає між віллами та апартаментами, далі бачить п’ять причин довіряти агентству, прев’ю каталогу, послуги, процес у три кроки, FAQ і коротку форму заявки. Придумала назву Lumen Villas і логотип, написала всі тексти англійською.',
      'lumen.resultP': 'Готова концепція головної для десктопа й мобільного: спокійна, дорога на вигляд і легка для перегляду. Кожен блок веде до однієї дії — заявки на персональну добірку житла.',
      'lumen.a1': 'Каталог об’єктів у вікні браузера', 'lumen.a2': 'Мобільна версія',
      'lumen.g1': 'Головна: перший екран, категорії та переваги', 'lumen.g2': 'Каталог, послуги й процес роботи', 'lumen.g3': 'FAQ, форма заявки й підвал'
    }
  };

  const shot = /[?&]shot\b/.test(location.search);
  if (shot) document.documentElement.classList.add('shot');
  else addEventListener('load', () => document.documentElement.classList.add('smooth'));
  const q = new URLSearchParams(location.search).get('lang');
  let lang = (q || localStorage.getItem('lang')) === 'uk' ? 'uk' : 'en';
  const t = k => {
    const d = window.I18N || {};
    const v = ALT[lang][k] ?? (d[lang] || {})[k] ?? ALT.en[k] ?? (d.en || {})[k];
    return typeof v === 'string' ? v.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1') : v;
  };

  // Без висячих предлогов: короткие слова (1–2 буквы, а также для/від/без/під/про/що/та/або, the/and/for…)
  // склеиваются со следующим словом неразрывным пробелом; перед тире — тоже неразрывный пробел.
  const SHORT = /(?<=^|[\s(«"“„'])([A-Za-zА-Яа-яЁёЇїІіЄєҐґ’']{1,2}|для|від|без|над|під|про|при|через|що|та|або|чи|не|the|and|for|with|from|your|our)[ \t\n]+/gi;
  const typo = s => {
    s = s.replace(SHORT, '$1 ');
    return s.replace(/ (—|–)/g, ' $1');
  };
  function typoAll(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest('script, style') || !n.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    for (let n; (n = walker.nextNode());) { const v = typo(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  }

  function buildFaq() {
    const items = t('faq.items') || [];
    if (!$('#faq')) return;
    $('#faq').replaceChildren(...items.map((it, i) => {
      const d = document.createElement('details');
      d.style.setProperty('--i', i);
      if (i === 0) d.open = true;
      d.innerHTML = `<summary><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="q"></span><i aria-hidden="true"></i></summary><p></p>`;
      $('.q', d).textContent = it.q.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
      $('p', d).textContent = it.a.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
      return d;
    }));
  }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';
    $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-alt]').forEach(el => { const v = t(el.dataset.i18nAlt); if (v) el.alt = v; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    buildFaq();
    typoAll();
    localStorage.setItem('lang', lang);
    document.dispatchEvent(new Event('langchange'));
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  applyLang(lang);

  $$('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Появление при скролле
  // Элементы, которые проявляются из-под маски (clip-path), до появления полностью скрыты —
  // браузер не считает их видимыми, поэтому за ними следим через родителя.
  const MASKED = '.big.rv, .about-photo.rv';
  const watchFor = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    (watchFor.get(e.target) || [e.target]).forEach(el => el.classList.add('in'));
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  $$('.rv').forEach(el => {
    if (!el.matches(MASKED)) return io.observe(el);
    const host = el.parentElement;
    if (!watchFor.has(host)) { watchFor.set(host, []); io.observe(host); }
    watchFor.get(host).push(el);
  });
  // порядковый номер в списке — для появления по очереди
  $$('.svc li, .steps li, .who-list li, .stats > div').forEach(el => el.style.setProperty('--i', [...el.parentElement.children].indexOf(el)));

  // Цифры «7+», «50+» считаются от нуля, когда блок появился
  const countIo = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    countIo.unobserve(e.target);
    $$('dt', e.target).forEach(dt => {
      const m = dt.textContent.match(/^(\d+)(.*)$/);
      if (!m || shot) return;
      const to = +m[1], rest = m[2], t0 = performance.now(), dur = 1600;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        dt.textContent = Math.round(to * e) + rest;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }), { threshold: 0.4 });
  $$('.stats').forEach(el => countIo.observe(el));

  // Гигантская надпись в футере — по буквам, чтобы поднимать их волной
  $$('.giant').forEach(g => {
    g.setAttribute('aria-label', g.textContent);
    g.replaceChildren(...[...g.textContent].map(c => {
      const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; return s;
    }));
  });

  // Плавный скролл колесом мыши (только компьютер): страница догоняет цель с инерцией,
  // поэтому быстрое кручение разгоняет её, а остановка — мягкая. Клавиатура, полоса прокрутки и якоря работают как обычно.
  if (!shot && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const root = document.documentElement;
    let target = scrollY, cur = scrollY, raf = 0, last = 0;
    // внутри прокручиваемого блока (калькулятор, телефон в кейсе) колесо крутит сам блок
    const inner = (el, dy) => {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY) || el.scrollHeight <= el.clientHeight + 1) continue;
        if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
      }
      return false;
    };
    const step = now => {
      const dt = Math.min(50, now - (last || now)); last = now;
      cur += (target - cur) * (1 - Math.exp(-dt / 120));
      if (Math.abs(target - cur) < 0.5) cur = target;
      scrollTo({ top: cur, behavior: 'instant' });
      raf = cur === target ? 0 : requestAnimationFrame(step);
      if (!raf) last = 0;
    };
    addEventListener('wheel', e => {
      if (e.ctrlKey || $('dialog[open]')) return;
      let d = e.deltaY;
      // горизонтальный жест тачпада над лентой работ тоже двигает ленту
      if (Math.abs(e.deltaX) > Math.abs(d)) { if (!e.target.closest('.hz')) return; d = e.deltaX; }
      if (inner(e.target, d)) return;
      if (e.deltaMode === 1) d *= 40; else if (e.deltaMode === 2) d *= innerHeight;
      e.preventDefault();
      if (!raf) cur = target = scrollY;
      target = Math.max(0, Math.min(root.scrollHeight - innerHeight, target + d));
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: false });
    addEventListener('scroll', () => { if (!raf) cur = target = scrollY; }, { passive: true });
  }

  // Ноутбук в кейсе: сайт на экране плавно листается вниз, пауза, обратно наверх — пока ноутбук виден.
  // Навели мышь или коснулись — прокрутка останавливается, страницу можно листать самому.
  if (!shot && !matchMedia('(prefers-reduced-motion: reduce)').matches) $$('.lt-screen').forEach(s => {
    let vis = false, hold = false, dir = 1, wait = 1200, pos = 0, last = 0, raf = 0;
    const step = now => {
      const dt = Math.min(50, now - (last || now)); last = now;
      const max = s.scrollHeight - s.clientHeight;
      if (!hold && max > 0) {
        if (wait > 0) wait -= dt;
        else {
          // вниз — спокойно (около 15% высоты экрана в секунду), наверх — втрое быстрее
          pos += dir * s.clientHeight * (dir > 0 ? 0.15 : 0.45) * dt / 1000;
          if (pos >= max) { pos = max; dir = -1; wait = 1800; }
          else if (pos <= 0) { pos = 0; dir = 1; wait = 1800; }
          s.scrollTop = pos;
        }
      }
      raf = vis ? requestAnimationFrame(step) : 0;
      if (!raf) last = 0;
    };
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(step); }, { threshold: 0.35 }).observe(s);
    // пауза, пока человек сам что-то делает с экраном (двигает мышь, крутит колесо, касается);
    // через 2.5 с без действий прокрутка продолжается с того места, где он остановился
    let tm = 0;
    const go = () => { hold = false; pos = s.scrollTop; wait = 600; };
    const touchy = () => { hold = true; clearTimeout(tm); tm = setTimeout(go, 2500); };
    ['mousemove', 'wheel', 'touchstart', 'touchmove'].forEach(ev => s.addEventListener(ev, touchy, { passive: true }));
    s.addEventListener('mouseleave', () => { clearTimeout(tm); go(); });
    s.addEventListener('focus', () => { hold = true; }); s.addEventListener('blur', go);
  });

  // Видео-превью в карточках работ: играет, только пока карточка на экране (при «уменьшении движения» — стоит обложка)
  if (!shot && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const vio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.2 });
    $$('.hz-img video').forEach(v => vio.observe(v));
  }

  // Лента работ (компьютер и телефон): секция закрепляется, прокрутка вниз ведёт карточки влево;
  // дошли до последней — сайт листается дальше вниз. Картинки внутри рамок отстают от карточек — лёгкий параллакс.
  const hz = $('.hz');
  if (hz) {
    const pinBox = $('.hz-pin', hz), view = $('.hz-view', hz), track = $('.hz-track', hz), bar = $('.hz-bar i', hz);
    const frames = $$('.hz-img', hz);
    const still = shot || matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dist = 0;
    const update = () => {
      const x = Math.min(dist, Math.max(0, -hz.getBoundingClientRect().top));
      track.style.setProperty('--x', x.toFixed(1));
      bar.style.setProperty('--k', (dist ? x / dist : 0).toFixed(4));
      if (still) return;
      const vw = innerWidth;
      frames.forEach(f => {
        const r = f.getBoundingClientRect();
        if (r.right > -100 && r.left < vw + 100) f.firstElementChild.style.setProperty('--px', Math.max(-4, Math.min(4, ((r.left + r.width / 2) / vw - 0.5) * -6)).toFixed(2));
      });
    };
    let lastW = 0;
    const layout = () => {
      // на телефоне resize срабатывает и когда прячется адресная строка — пересчитываем, только если сменилась ширина
      if (innerWidth === lastW && hz.style.height) return update();
      lastW = innerWidth;
      view.scrollLeft = 0;
      dist = Math.max(0, track.scrollWidth - view.clientWidth);
      hz.style.height = pinBox.offsetHeight + dist + 'px';
      update();
    };
    let queued = false;
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update(); }); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', layout);
    addEventListener('load', () => { lastW = 0; layout(); });
    // Tab по карточкам: прокручиваем страницу так, чтобы карточка в фокусе оказалась на экране
    hz.addEventListener('focusin', e => {
      const card = e.target.closest('.hz-card');
      if (!card) return;
      view.scrollLeft = 0;
      const x = Math.min(dist, Math.max(0, card.offsetLeft - view.clientWidth / 3));
      scrollTo({ top: hz.getBoundingClientRect().top + scrollY + x, behavior: 'instant' });
    });
    layout();
  }

  // Эффекты скролла: панель на первом экране (--p) и движение крупной фразы (--q)
  if (!shot && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('fx');
    const pin = $('.pin'), st = $('.statement'), stA = $('.st-a'), mani = $('.pin .manifesto');
    const aboutPh = $('.about-photo'), giantCh = $$('.giant .ch'), parImgs = $$('.par');
    const clamp = v => Math.min(1, Math.max(0, v));
    // Панель: целевое положение берётся из скролла (выезд растянут на 1.7 экрана, плавный старт и финиш),
    // а фактическое догоняет его с инерцией — движение мягкое, без рывков колесика.
    const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    // v от 0 до 2: 0→1 панель въезжает, пауза, 1→2 уезжает влево
    let pTarget = 0, pNow = 0, last = 0, raf = 0;
    const glide = now => {
      const dt = Math.min(64, now - (last || now)); last = now;
      pNow += (pTarget - pNow) * (1 - Math.exp(-dt / 220));
      if (Math.abs(pTarget - pNow) < 0.0004) pNow = pTarget;
      pin.style.setProperty('--p', Math.min(1, pNow).toFixed(4));
      pin.style.setProperty('--o', Math.max(0, pNow - 1).toFixed(4));
      raf = pNow === pTarget ? 0 : requestAnimationFrame(glide);
      if (!raf) last = 0;
    };
    let ticking = false, revealWords = null;
    const tick = () => {
      ticking = false;
      if (revealWords) revealWords();
      const vh = innerHeight;
      if (pin) {
        const s = -pin.getBoundingClientRect().top / vh; // сколько экранов прокручено внутри .pin
        pTarget = easeInOut(clamp(s / 1.3)) + easeInOut(clamp((s - 1.7) / 1.1));
        if (!raf) raf = requestAnimationFrame(glide);
      }
      // картинки кейса: лёгкий параллакс внутри рамки
      parImgs.forEach(f => {
        const r = f.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) f.style.setProperty('--py', (((r.top + r.height / 2) / vh - 0.5) * -8).toFixed(2));
      });
      // текст первого экрана едет вверх вместе с блоком 01 (1:1 со скроллом) и гаснет ближе к верху
      if (mani) {
        const up = Math.max(0, vh - mani.getBoundingClientRect().top);
        pin.style.setProperty('--up', up.toFixed(1));
        pin.style.setProperty('--m', clamp(up / vh).toFixed(3));
      }
      // фото «Обо мне»: картинка внутри рамки едет медленнее страницы
      if (aboutPh) {
        const r = aboutPh.getBoundingClientRect();
        // снизу экрана фото опущено на 8%, к верху экрана поднимается до своего места (0) — голова всегда целиком
        if (r.bottom > 0 && r.top < vh) aboutPh.style.setProperty('--py', (clamp((r.top + r.height / 2) / vh) * 8).toFixed(2));
      }
      // гигантская надпись: буквы поднимаются волной, пока футер выезжает снизу
      if (giantCh.length) {
        const r = giantCh[0].parentElement.getBoundingClientRect();
        // финиш — самый низ страницы: тогда надпись стоит на месте целиком
        const endTop = r.top + (document.documentElement.scrollHeight - vh - scrollY);
        const g = clamp((vh - r.top) / Math.max(1, vh - endTop));
        const n = giantCh.length, spread = 4;
        giantCh.forEach((c, i) => c.style.setProperty('--g', clamp((g * (n + spread) - i) / spread).toFixed(3)));
      }
      if (st) {
        const r = st.getBoundingClientRect();
        st.style.setProperty('--q', clamp((vh - r.top) / (r.height + vh)).toFixed(4));
        const next = st.nextElementSibling;
        if (stA && next) stA.style.setProperty('--edge', (next.getBoundingClientRect().top - stA.getBoundingClientRect().top).toFixed(1));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
    // Текст 01 проявляется по словам вслед за скроллом: из размытого и прозрачного — в чёткий белый
    let words = [];
    const splitMani = () => {
      const el = mani && $('.mani', mani);
      if (!el) return;
      el.classList.remove('rv'); el.classList.add('split');
      // делим только по обычным пробелам: неразрывные (короткое слово + следующее) остаются в одном куске
      const parts = el.textContent.trim().split(/[ \t\n]+/);
      el.replaceChildren(...parts.flatMap((w, i) => {
        const s = document.createElement('span'); s.className = 'w'; s.textContent = w;
        return i < parts.length - 1 ? [s, document.createTextNode(' ')] : [s];
      }));
      words = $$('.w', el);
      onScroll();
    };
    document.addEventListener('langchange', splitMani);
    splitMani();
    revealWords = () => {
      if (!words.length) return;
      const el = words[0].parentElement, r = el.getBoundingClientRect(), vh = innerHeight;
      // старт — текст появился снизу экрана, финиш — текст стоит по центру
      const prog = clamp((vh * 0.95 - r.top) / (vh * 0.45 + r.height / 2));
      const spread = 5, n = words.length;
      words.forEach((w, i) => w.style.setProperty('--w', clamp((prog * (n + spread) - i) / spread).toFixed(3)));
    };

    // хвост: сколько ещё держать фото после того, как блок 01 выехал целиком, чтобы его текст встал по центру экрана
    const maniText = mani && $('.mani', mani);
    const setTail = () => {
      if (!maniText) return;
      const textCenterFromBottom = mani.offsetHeight - (maniText.offsetTop + maniText.offsetHeight / 2);
      document.documentElement.style.setProperty('--tail', Math.max(0, innerHeight / 2 - textCenterFromBottom).toFixed(0));
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { setTail(); onScroll(); });
    addEventListener('load', setTail);
    setTail();
    tick();

    // Объёмное фото «Про мене», как обои на iPhone: рамка чуть наклоняется, портрет внутри смещается
    // в обратную сторону, по поверхности скользит блик. Компьютер — от мыши, телефон — от наклона (гироскоп).
    if (aboutPh) {
      let tx = 0, ty = 0, cx = 0, cy = 0, live = false, raf3d = 0;
      const step = () => {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        aboutPh.style.setProperty('--tx', cx.toFixed(3));
        aboutPh.style.setProperty('--ty', cy.toFixed(3));
        raf3d = live || Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(step) : 0;
      };
      const kick = () => { if (!raf3d) raf3d = requestAnimationFrame(step); };
      // считаем эффект только пока фото на экране
      new IntersectionObserver(([e]) => { live = e.isIntersecting; if (!live) { tx = ty = 0; } kick(); }).observe(aboutPh);
      // мышь: позиция курсора относительно центра фото, -1…1
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        addEventListener('mousemove', e => {
          if (!live) return;
          const r = aboutPh.getBoundingClientRect();
          tx = clamp((e.clientX - (r.left + r.width / 2)) / innerWidth * 2 * 0.5 + 0.5) * 2 - 1;
          ty = clamp((e.clientY - (r.top + r.height / 2)) / innerHeight * 2 * 0.5 + 0.5) * 2 - 1;
          kick();
        }, { passive: true });
        document.addEventListener('mouseleave', () => { tx = ty = 0; kick(); });
      }
      // телефон: фото поворачивается от прокрутки (работает всегда, без разрешений),
      // а наклон самого телефона (гироскоп) добавляется сверху, если доступен
      const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
      let sx = 0, sy = 0, gx = 0, gy = 0;
      const mix = () => { tx = Math.max(-1, Math.min(1, sx + gx)); ty = Math.max(-1, Math.min(1, sy + gy)); kick(); };
      if (touch) {
        const fromScroll = () => {
          if (!live) return;
          const r = aboutPh.getBoundingClientRect();
          const p = Math.max(-1, Math.min(1, ((r.top + r.height / 2) / innerHeight - 0.5) * 2)); // -1 вверху экрана … 1 внизу
          sy = p * 0.9; sx = p * -0.6;
          mix();
        };
        addEventListener('scroll', fromScroll, { passive: true });
        new IntersectionObserver(([e]) => { if (e.isIntersecting) fromScroll(); }).observe(aboutPh);
      }
      // наклон влево-вправо (gamma) и к себе-от себя (beta) относительно положения, в котором держат телефон
      let base = null;
      const onTilt = e => {
        if (e.gamma == null || !live) return;
        if (base === null) base = e.beta;
        gx = Math.max(-1, Math.min(1, e.gamma / 20));
        gy = Math.max(-1, Math.min(1, (e.beta - base) / 20));
        base += (e.beta - base) * 0.01; // медленно подстраиваемся под новое положение руки
        mix();
      };
      if (window.DeviceOrientationEvent) {
        if (typeof DeviceOrientationEvent.requestPermission === 'function') {
          // iPhone спрашивает разрешение на датчики только после касания — просим при касании фото
          aboutPh.addEventListener('click', () => DeviceOrientationEvent.requestPermission()
            .then(s => { if (s === 'granted') addEventListener('deviceorientation', onTilt); }).catch(() => {}), { once: true });
        } else addEventListener('deviceorientation', onTilt);
      }
    }
  }

  // Форма заявки → Cloudflare Worker → Telegram (тот же обработчик, что на основном сайте)
  const FORM_ENDPOINT = 'https://solo-studio-form.dsg-pustovaya.workers.dev/';
  const form = $('#form');
  if (form) {
    const fields = [{ input: $('#fName'), err: $('#eName') }, { input: $('#fContact'), err: $('#eContact') }];
    const check = f => {
      const bad = !f.input.value.trim();
      f.input.setAttribute('aria-invalid', String(bad));
      f.err.classList.toggle('show', bad);
      return !bad;
    };
    fields.forEach(f => f.input.addEventListener('input', () => { if (f.input.getAttribute('aria-invalid') === 'true') check(f); }));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      $('#eSend').classList.remove('show');
      if (!fields.map(check).every(Boolean)) { fields.find(f => f.input.getAttribute('aria-invalid') === 'true').input.focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      const done = () => { form.classList.add('sent'); form.reset(); $('.done', form).focus({ preventScroll: true }); };
      if (data.website) { done(); return; } // поле-ловушку заполнил бот
      Object.assign(data, { lang, page: location.pathname, createdAt: new Date().toISOString() });
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      try {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        track('generate_lead', { lead_source: 'form', service: data.service || '' });
        done();
      } catch (err) {
        $('#eSend').classList.add('show');
      } finally {
        btn.disabled = false;
      }
    });
  }

  // Калькулятор стоимости (как на основном сайте): 6 вопросов → вилка и срок.
  // «Отримати точний розрахунок» закрывает окно, выбирает услугу в форме и вписывает ответы в сообщение.
  const PRICES = {
    en: { base: { landing: [900, 1600], website: [2000, 4000], store: [3000, 6000], deck: [600, 1200] },
      size: { landing: [1, 1.25, 1.5], website: [1, 1.4, 1.9], store: [1, 1.2, 1.5], deck: [1, 1.4, 1.9] },
      content: [1, 1.1, 1.25], lang: 0.22, anim: 0.12, pay: [150, 300], fill: 50, urgent: 0.25,
      budget: [[0, 1000], [1000, 3000], [3000, 6000], [6000, Infinity]] },
    uk: { base: { landing: [500, 900], website: [1000, 2000], store: [1800, 3500], deck: [250, 500] },
      size: { landing: [1, 1.25, 1.5], website: [1, 1.4, 1.9], store: [1, 1.2, 1.5], deck: [1, 1.4, 1.9] },
      content: [1, 1.1, 1.25], lang: 0.22, anim: 0.12, pay: [100, 200], fill: 30, urgent: 0.25,
      budget: [[0, 500], [500, 1500], [1500, 3000], [3000, Infinity]] }
  };
  const calc = $('#calc');
  if (calc) {
    const TYPES = ['landing', 'website', 'store', 'deck'];
    const RESULT = 6; // шаги 0–5 — вопросы, 6 — итог
    const cs = { step: 0, type: null, size: null, content: null, extras: new Set(), urgent: null, budget: null };
    const extrasFor = type => ({ landing: ['lang', 'anim', 'pay'], website: ['lang', 'anim', 'pay'], store: ['lang', 'anim', 'fill'], deck: ['lang', 'anim'] })[type] || [];
    const P = () => PRICES[lang] || PRICES.en;
    const money = v => '$' + v.toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-US');
    const range = (lo, hi) => `${money(lo)}–${money(hi).slice(1)}`;
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

    const estimate = () => {
      const p = P(), f = p.size[cs.type][cs.size] * p.content[cs.content];
      let [lo, hi] = p.base[cs.type].map(v => v * f);
      const share = (cs.extras.has('lang') ? p.lang : 0) + (cs.extras.has('anim') ? p.anim : 0);
      lo *= 1 + share; hi *= 1 + share;
      if (cs.extras.has('pay')) { lo += p.pay[0]; hi += p.pay[1]; }
      // наполнение каталога: сколько блоков по 50 товаров при выбранном объёме
      if (cs.extras.has('fill')) { const b = [[1, 1], [2, 6], [6, 12]][cs.size]; lo += b[0] * p.fill; hi += b[1] * p.fill; }
      if (cs.urgent) { lo *= 1 + p.urgent; hi *= 1 + p.urgent; }
      const r = v => Math.round(v / 50) * 50;
      return [r(lo), r(hi)];
    };
    const option = (label, pressed, onPick, note) => {
      const b = el('button', 'calc-opt');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(pressed));
      b.append(el('span', '', label));
      if (note) b.append(el('small', '', note));
      b.addEventListener('click', onPick);
      return b;
    };

    const render = () => {
      const body = $('#calcBody'), h = $('#calcH');
      const go = n => {
        // воронка калькулятора: до какого вопроса дошли и сколько увидели итог
        if (n > cs.step) {
          if (n === RESULT) { const [lo, hi] = estimate(); track('calc_result', { service: cs.type, value_low: lo, value_high: hi, currency: 'USD' }); }
          else track('calc_step', { step: n + 1, service: cs.type || '' });
        }
        cs.step = n; render();
      };
      const typeN = TYPES.indexOf(cs.type) + 1;
      body.replaceChildren();
      calc.classList.toggle('is-result', cs.step === RESULT);
      $('#calcStep').textContent = cs.step < RESULT ? t('calc.step').replace('{n}', cs.step + 1) : t('calc.res');
      $('#calcBar').style.width = `${Math.min(cs.step, RESULT) / RESULT * 100}%`;
      $('#calcBack').hidden = cs.step === 0;
      $('#calcNext').hidden = cs.step !== 3; // «Далі» нужна только там, где можно выбрать несколько опций
      $('#calcNav').hidden = cs.step === RESULT;

      if (cs.step === 0) {
        h.textContent = t('calc.q1');
        TYPES.forEach((k, i) => body.append(option(t(`svc.${i + 1}.t`), cs.type === k, () => {
          if (cs.type !== k) { cs.size = null; cs.extras.clear(); }
          cs.type = k; go(1);
        })));
      } else if (cs.step === 1) {
        h.textContent = t(`calc.q2.${typeN}`);
        t(`calc.s.${typeN}`).forEach((label, i) => body.append(option(label, cs.size === i, () => { cs.size = i; go(2); })));
      } else if (cs.step === 2) {
        h.textContent = t('calc.q3');
        t('calc.c').forEach((label, i) => body.append(option(label, cs.content === i, () => { cs.content = i; go(3); })));
      } else if (cs.step === 3) {
        h.textContent = t('calc.q4');
        body.append(el('p', 'calc-hint', t('calc.q4hint')));
        extrasFor(cs.type).forEach(k => {
          const b = option(t(`calc.x.${k}`), cs.extras.has(k), () => {
            cs.extras.has(k) ? cs.extras.delete(k) : cs.extras.add(k);
            b.setAttribute('aria-pressed', String(cs.extras.has(k)));
          }, k === 'fill' ? t('calc.x.fillNote') : '');
          body.append(b);
        });
      } else if (cs.step === 4) {
        h.textContent = t('calc.q5');
        t('calc.u').forEach((label, i) => body.append(option(label, cs.urgent === !!i, () => { cs.urgent = !!i; go(5); })));
      } else if (cs.step === 5) {
        // бюджет спрашиваем последним, чтобы он не влиял на ответы об объёме
        h.textContent = t('calc.q6');
        t('calc.b').forEach((label, i) => body.append(option(label, cs.budget === i, () => { cs.budget = i; go(RESULT); })));
      } else {
        const [lo, hi] = estimate();
        h.textContent = t('calc.resH');
        const nodes = [
          el('p', 'calc-sum', range(lo, hi)),
          el('p', 'calc-time', `${t('calc.time')}: ${t(`svc.${typeN}.time`)}${cs.urgent ? ' · ' + t('calc.faster') : ''}`)
        ];
        // вписывается ли вилка в бюджет: если нет — подсказываем меньший объём или этапы
        const b = P().budget[cs.budget];
        if (b) { const ok = b[1] >= lo; nodes.push(el('p', 'calc-fit' + (ok ? ' ok' : ''), t(ok ? 'calc.fit' : 'calc.low'))); }
        nodes.push(el('p', 'calc-hint', t(cs.type === 'deck' ? 'calc.inclDeck' : 'calc.incl')), el('p', 'calc-hint', t('calc.note')));
        nodes.push(leadForm(lo, hi));
        const acts = el('div', 'calc-acts');
        const tg = el('a', 'link');
        tg.href = 'https://t.me/dsg_pustova'; tg.target = '_blank'; tg.rel = 'noopener';
        tg.append(el('span', '', t('calc.tg')), document.createTextNode(' '), el('i', '', '↗'));
        const again = el('button', 'calc-back', t('calc.again'));
        again.type = 'button';
        again.addEventListener('click', () => { Object.assign(cs, { step: 0, type: null, size: null, content: null, urgent: null, budget: null, sent: false }); cs.extras.clear(); render(); });
        acts.append(tg, again);
        nodes.push(acts);
        body.append(...nodes);
      }
      $('#calcBack').onclick = () => go(cs.step - 1);
      $('#calcNext').onclick = () => go(4);
      typoAll(calc);
    };

    // Заявка прямо из калькулятора: имя + способ связи + контакт → тот же Worker → Telegram.
    // Все ответы калькулятора уходят в сообщении, чтобы Ольга сразу видела расчёт.
    const WAYS = [['tg', 'Telegram'], ['wa', 'WhatsApp'], ['vb', 'Viber'], ['mail', 'Email'], ['phone', null]];
    const lead = { name: '', way: 'tg', contact: '' };
    const leadForm = (lo, hi) => {
      const box = el('form', 'calc-lead');
      box.noValidate = true;
      if (cs.sent) { box.append(el('p', 'calc-done', t('cl.done'))); return box; }
      const wayName = k => { const w = WAYS.find(x => x[0] === k); return w[1] || t('cl.phone'); };
      const field = (id, label, type, value, ph) => {
        const f = el('label', 'calc-fld');
        const i = el('input');
        Object.assign(i, { id, type, value, placeholder: ph || ' ', autocomplete: id === 'clName' ? 'name' : 'on' });
        f.append(el('span', '', label), i);
        return [f, i];
      };
      const [fN, iN] = field('clName', t('form.name'), 'text', lead.name);
      iN.addEventListener('input', () => { lead.name = iN.value; iN.removeAttribute('aria-invalid'); });
      const ways = el('div', 'calc-ways');
      ways.setAttribute('role', 'radiogroup');
      ways.setAttribute('aria-label', t('cl.how'));
      const phType = k => (k === 'mail' ? 'email' : k === 'tg' ? 'text' : 'tel');
      const [fC, iC] = field('clContact', wayName(lead.way), phType(lead.way), lead.contact, t(`cl.ph.${lead.way}`));
      iC.addEventListener('input', () => { lead.contact = iC.value; iC.removeAttribute('aria-invalid'); });
      WAYS.forEach(([k]) => {
        const b = el('button', 'calc-way', wayName(k));
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', String(lead.way === k));
        b.addEventListener('click', () => {
          lead.way = k;
          $$('.calc-way', ways).forEach(x => x.setAttribute('aria-checked', String(x === b)));
          $('span', fC).textContent = wayName(k);
          iC.type = phType(k);
          iC.placeholder = t(`cl.ph.${k}`);
          iC.focus();
        });
        ways.append(b);
      });
      const hp = el('input', 'hp');
      Object.assign(hp, { name: 'website', tabIndex: -1, autocomplete: 'off' });
      hp.setAttribute('aria-hidden', 'true');
      const err = el('p', 'calc-err');
      const send = el('button', 'btn');
      send.type = 'submit';
      send.append(el('span', '', t('cl.send')), el('i', '', '↗'));
      box.append(el('h3', '', t('cl.h')), el('p', 'calc-hint', t('cl.p')), fN, el('p', 'calc-how', t('cl.how')), ways, fC, hp, err, send);
      box.addEventListener('submit', async e => {
        e.preventDefault();
        err.textContent = '';
        const bad = [[iN, !lead.name.trim()], [iC, !lead.contact.trim()]].filter(([, b]) => b).map(([i]) => i);
        [iN, iC].forEach(i => i.setAttribute('aria-invalid', String(bad.includes(i))));
        if (bad.length) { err.textContent = t(bad[0] === iN ? 'form.eName' : 'form.eContact'); bad[0].focus(); return; }
        const done = () => { cs.sent = true; render(); };
        if (hp.value) { done(); return; } // поле-ловушку заполнил бот
        const typeN = TYPES.indexOf(cs.type) + 1;
        const data = {
          name: lead.name.trim(),
          contact: `${wayName(lead.way)}: ${lead.contact.trim()}`,
          service: t(`svc.${typeN}.t`),
          // первая строка — пометка, что заявка из калькулятора (Worker пересылает message как есть)
          message: ['🧮 Калькулятор', ...briefLines(lo, hi)].join('\n'),
          lang, page: location.pathname, createdAt: new Date().toISOString()
        };
        send.disabled = true;
        try {
          const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error(r.status);
          track('generate_lead', { lead_source: 'calculator', service: cs.type, value_low: lo, value_high: hi, currency: 'USD' });
          done();
        } catch (x) {
          err.textContent = t('form.eSend');
          send.disabled = false;
        }
      });
      return box;
    };

    const briefLines = (lo, hi) => {
      const typeN = TYPES.indexOf(cs.type) + 1;
      return [
        `${t('calc.est')}: ${range(lo, hi)}`,
        `${t(`svc.${typeN}.t`)} · ${t(`calc.s.${typeN}`)[cs.size]}`,
        t('calc.c')[cs.content],
        [...cs.extras].map(k => t(`calc.x.${k}`)).join(', '),
        t('calc.u')[cs.urgent ? 1 : 0],
        cs.budget !== null ? `${t('calc.budget')}: ${t('calc.b')[cs.budget]}` : ''
      ].filter(Boolean);
    };

    // откуда открыли калькулятор: первый экран, блок услуг или плавающая кнопка
    const where = b => b.classList.contains('fab') ? 'floating' : b.closest('#services') ? 'services' : b.closest('.hero') ? 'hero' : 'other';
    $$('[data-open-calc]').forEach(b => b.addEventListener('click', () => {
      track('calc_open', { button: where(b) });
      render(); calc.showModal();
    }));
    $$('[data-close-calc]').forEach(b => b.addEventListener('click', () => calc.close()));
    calc.addEventListener('click', e => { if (e.target === calc) calc.close(); });
    document.addEventListener('langchange', () => { if (calc.open) render(); });
  }

  // Одна кнопка «Розрахувати вартість». На главной это кнопка первого экрана: когда красная панель
  // доезжает до неё (или первый экран уходит), она «срывается», падает в угол экрана и едет с нами вниз.
  // Вернулись наверх — улетает обратно на место. У формы заявки прячется (там своя кнопка).
  // На страницах кейсов кнопки на первом экране нет — там она просто появляется со второго экрана.
  const fab = $('.fab'), contact = $('#contact, .c-end');
  if (fab) {
    let nearForm = false, free = false, flight = null;
    const slide = $('.slide'), heroBtn = $('.hero .btn');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const detached = () => {
      if (!heroBtn) return scrollY > innerHeight * 0.9;
      const b = heroBtn.getBoundingClientRect();
      if (b.bottom < 0) return true;                                   // первый экран уже уехал
      const s = slide && document.documentElement.classList.contains('fx') && slide.getBoundingClientRect();
      if (s) return s.left < b.right - 8 || s.top < -2;               // панель «толкнула» кнопку
      return scrollY > innerHeight * 0.5;
    };
    // перелёт между местом на первом экране и углом экрана (FLIP: считаем разницу и анимируем к нулю)
    const fly = (toFree, done) => {
      if (flight) flight.cancel();
      fab.classList.add('on', 'jump');
      const a = heroBtn.getBoundingClientRect(), z = fab.getBoundingClientRect();
      const dx = a.left - z.left, dy = a.top - z.top;
      const home = `translate(${dx}px, ${dy}px)`;
      const frames = toFree
        ? [{ transform: home }, { transform: `translate(${dx + 6}px, ${dy - 18}px) rotate(-5deg)`, offset: .22, easing: 'cubic-bezier(.5,0,.75,0)' },
           { transform: 'translate(0, 6px) rotate(2deg)', offset: .8 }, { transform: 'none' }]
        : [{ transform: 'none' }, { transform: home }];
      requestAnimationFrame(() => fab.classList.remove('jump'));
      flight = fab.animate(frames, { duration: toFree ? 950 : 650, easing: toFree ? 'cubic-bezier(.25,.8,.3,1)' : 'cubic-bezier(.6,0,.2,1)', fill: 'both' });
      flight.onfinish = () => { flight.cancel(); flight = null; done && done(); };
    };
    const sync = () => {
      const wasFree = free;
      free = detached();
      const show = free && !nearForm;
      // над красной панелью кнопка становится белой, иначе красное сливается с красным
      const r = slide && slide.getBoundingClientRect();
      fab.classList.toggle('on-red', !!r && r.left < innerWidth * 0.5 && r.bottom > innerHeight - 40 && r.top < innerHeight);
      if (heroBtn && free !== wasFree && !calm && !nearForm && heroBtn.getBoundingClientRect().bottom > 0) {
        if (free) { heroBtn.classList.add('gone'); fly(true); }
        else fly(false, () => { if (!free) { fab.classList.remove('on'); heroBtn.classList.remove('gone'); } });
      } else {
        if (!flight) { if (heroBtn) heroBtn.classList.toggle('gone', free); fab.classList.toggle('on', show); }
      }
      if (flight && nearForm) { flight.cancel(); flight = null; fab.classList.remove('on'); }
      fab.setAttribute('aria-hidden', String(!show));
      fab.tabIndex = show ? 0 : -1;
    };
    if (contact) new IntersectionObserver(([e]) => { nearForm = e.isIntersecting; sync(); }, { rootMargin: '0px 0px -20% 0px' }).observe(contact);
    // панель доезжает плавно и после остановки скролла, поэтому у первого экрана проверяем каждый кадр;
    // дальше по странице — только на скролл
    let queued = false;
    const loop = () => { if (scrollY < innerHeight * 4) sync(); requestAnimationFrame(loop); };
    if (heroBtn) requestAnimationFrame(loop);
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; sync(); }); } }, { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  // Шапка: тень/фон после первого экрана
  const hdr = $('.hdr');
  addEventListener('scroll', () => hdr.classList.toggle('solid', scrollY > innerHeight * 0.6), { passive: true });
})();
