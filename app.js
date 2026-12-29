/* Plowshares Ministries International — frontend application (vanilla JS, no dependencies).
   Structure: 1 configuration and helpers · 2 shared components (header, footer) · 3 page renderers ·
   4 router · 5 interactions (event delegation, bound once). Content lives in content.js. */
(function () {
  'use strict';
  const C = window.PMI_CONTENT, P = C.pages, SITE = C.site;

  /* ---------- 1. Configuration and helpers ---------- */
  // The application base comes from <base href> in index.html: the single place to change when the site moves.
  const basePath = new URL(document.baseURI).pathname.replace(/\/+$/, '');
  const url = route => basePath + (route === '/' ? '/' : route);
  const currentRoute = () => {
    let p = location.pathname;
    if (basePath && p.toLowerCase().startsWith(basePath.toLowerCase())) p = p.slice(basePath.length);
    p = p.replace(/\/+$/, '').toLowerCase();
    return p || '/';
  };
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const link = (route, label, cls = '', attrs = '') => `<a${cls ? ` class="${cls}"` : ''} href="${url(route)}"${attrs}>${label}</a>`;
  const button = (cta, cls = '') => link(cta.route, cta.label, `button ${cls}`.trim());
  const tag = (text = 'Provisional') => `<span class="tag">${text}</span>`;
  const paras = list => list.map(t => `<p>${t}</p>`).join('');
  const pad2 = n => String(n).padStart(2, '0');
  // Labelled placeholder for photography that PMI has not yet supplied. Never presented as real ministry imagery.
  const art = (variant, ratio, cls = '') => `<div class="art art--${variant} art--${ratio} ${cls}" role="img" aria-label="Placeholder: ${SITE.photoLabel.toLowerCase()}"><span class="art__label">${SITE.photoLabel}</span></div>`;
  const photo = (img, ratio, cls = '') => `<figure class="art art--photo art--${ratio} ${cls}"><img src="${url(img.src)}" alt="${esc(img.alt)}" width="604" height="453" fetchpriority="high" decoding="async"><figcaption class="art__credit">${SITE.illustrativeLabel}</figcaption></figure>`;
  // Representative (illustrative) photograph: responsive WebP, reserved dimensions, visibly labelled.
  const illSrc = (slug, w) => url(`/assets/illustrative/${slug}-${w}.webp`);
  const illImg = (slug, sizes, eager, alt) => { const m = C.images[slug]; return `<img src="${illSrc(slug, 800)}" srcset="${illSrc(slug, 800)} 800w, ${illSrc(slug, 1600)} 1600w" sizes="${sizes}" alt="${alt === undefined ? esc(m.alt) : alt}" width="1600" height="${m.h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`; };
  const ill = (slug, ratio, cls = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false) => `<figure class="art art--photo art--${ratio} ${cls}">${illImg(slug, sizes, eager)}<figcaption class="art__credit">${SITE.illustrativeLabel}</figcaption></figure>`;
  // A slot shows an illustrative photograph when one is assigned, otherwise the labelled placeholder.
  const media = (v, ratio, cls = '', sizes) => C.images[v] ? ill(v, ratio, cls, sizes) : art(v, ratio, cls);
  const hands = (cls, sizes) => { const f = w => url(`/assets/reaching-hands-${w}.webp`); return `<img class="${cls}" src="${f(1100)}" srcset="${f(720)} 720w, ${f(1100)} 1100w, ${f(1672)} 1672w" sizes="${sizes}" alt="" aria-hidden="true" width="1672" height="941" fetchpriority="high" decoding="async">`; };
  const heading = (o, light = false) => `<div class="section-heading"><div><p class="eyebrow${light ? ' eyebrow--light' : ''}">${o.eyebrow}</p><h2>${o.heading}</h2></div>${o.lede ? `<p>${o.lede}</p>` : ''}</div>`;
  const notice = `<p class="provisional">${SITE.provisionalNotice}</p>`;
  const jump = page => `<nav class="jump" aria-label="On this page"><div class="jump__inner"><span class="jump__label" aria-hidden="true">On this page</span><div class="jump__scroll"><ul>${page.sections.map(s => `<li><a href="#${s.id}">${s.label}</a></li>`).join('')}</ul></div></div></nav>`;
  const cta = o => `<section class="route-cta"><h2>${o.heading}</h2><div class="route-cta__actions">${button(o.primary)}${o.secondary ? button(o.secondary, 'button--ghost') : ''}</div></section>`;
  const rows = (items, status) => items.map((x, i) => `<div class="story-line"><span>${pad2(i + 1)}</span><h3>${x}</h3><span>${status}</span></div>`).join('');

  /* ---------- 2. Shared components ---------- */
  function header(route) {
    const home = route === '/';
    const navLinks = C.nav.map(n => link(n.route, n.label, n.route === route ? 'nav-link--active' : '', n.route === route ? ' aria-current="page"' : '')).join('');
    return `<header class="site-header ${home ? 'site-header--home' : ''}" data-header>
      <div class="utility"><div class="utility__inner"><span>${SITE.name}</span>${link('/contact', 'Contact us')}</div></div>
      <div class="nav-shell">
        <a class="wordmark" href="${url('/')}" aria-label="${SITE.name} home"><span class="mark" aria-hidden="true">P</span><span>${SITE.wordmark.join('<br>')}</span></a>
        <nav class="desktop-nav" aria-label="Main navigation">${navLinks}</nav>
        <div class="nav-actions">
          ${link('/get-involved', 'Get involved', 'button button--small')}
          <button class="search-toggle" type="button" aria-controls="site-search" aria-expanded="false"><span class="sr-only">Search the site</span></button>
          <button class="menu-toggle" type="button" aria-controls="site-menu" aria-expanded="false"><span class="sr-only">Menu</span><i></i><i></i></button>
        </div>
      </div>
      <form class="search-panel" id="site-search" role="search" hidden>
        <label class="sr-only" for="site-search-input">Search pages and sections</label>
        <input id="site-search-input" type="search" placeholder="Search..." autocomplete="off" aria-controls="site-search-results">
        <ul class="search-results" id="site-search-results" aria-live="polite"></ul>
      </form>
      <div class="menu-panel" id="site-menu" hidden>
        <nav aria-label="Menu"><p class="eyebrow">Explore</p>${navLinks}</nav>
        <div><p class="eyebrow">Connect</p>${link('/get-involved', 'Get involved')}${link('/contact', 'Contact us')}<a href="#footer">Newsletter</a></div>
      </div>
    </header>`;
  }

  function footer() {
    const F = C.footer;
    return `<footer class="site-footer" id="footer" tabindex="-1">
      <section class="footer-subscribe" aria-labelledby="subscribe-heading">
        <div><p class="eyebrow">${F.subscribeEyebrow}</p><h2 id="subscribe-heading">${F.subscribeHeading}</h2></div>
        <form class="footer-subscribe__form" data-proto-form="subscribe" data-success="Preview only — no email has been submitted." novalidate>
          <div class="field field--bare"><label class="sr-only" for="footer-email">Email address</label><input id="footer-email" name="email" type="email" placeholder="Email address" autocomplete="email" required aria-describedby="footer-email-err"><p class="field__error" id="footer-email-err" hidden></p></div>
          <button class="button" type="submit">Subscribe</button>
          <p class="subscribe-status form-status" role="status" tabindex="-1"></p>
        </form>
      </section>
      <div class="footer-nav">
        <div class="footer-brand"><a class="wordmark wordmark--footer" href="${url('/')}" aria-label="${SITE.name} home"><span class="mark" aria-hidden="true">P</span><span>${SITE.wordmark.join('<br>')}</span></a><p>${F.about}</p></div>
        <nav class="footer-links" aria-label="Footer"><p class="eyebrow">Explore</p>${C.nav.map(n => link(n.route, n.label)).join('')}</nav>
        <div class="footer-connect"><p class="eyebrow">Connect</p>${link('/get-involved', 'Get involved')}${link('/contact', 'Contact us')}<p class="footer-status">${F.status}</p></div>
      </div>
      <div class="footer-legal"><span>© ${new Date().getFullYear()} ${SITE.name}</span><a href="#top">Back to top</a></div>
      <div class="footer-watermark" aria-hidden="true"><span class="footer-watermark__desktop">${F.watermark}</span><span class="footer-watermark__mobile">${SITE.shortName}</span></div>
    </footer>`;
  }

  /* ---------- 3. Page renderers ---------- */
  function home() {
    const d = P['/'];
    return `<section class="hero home-hero"><div class="hero-art" aria-hidden="true"><span></span><span></span><span></span></div>${hands('home-hero__hands', '(max-width: 640px) 136vw, (max-width: 1023px) 125vw, min(91vw, 1320px)')}<div class="hero-content"><h1>${d.hero.heading}</h1><p class="hero-copy">${d.hero.intro}</p>${button(d.hero.cta)}</div></section>
    <main id="main" tabindex="-1">
      <section class="section content-wrap">${heading(d.focus)}<div class="split-editorial">${ill('sunlight-trees', 'land')}<div><p class="eyebrow">${d.focus.subEyebrow}</p><h2 class="serif">${d.focus.subHeading}</h2><p>${d.focus.body}</p>${link(d.focus.link.route, d.focus.link.label, 'text-link')}</div></div></section>
      <section class="feature-story"><div class="content-wrap">${heading(d.action)}<div class="program-grid">${d.action.cards.map((x, i) => `<article class="program-card"><p class="eyebrow">Preview ${pad2(i + 1)}</p><h3>${x}</h3><p>${d.action.cardBody}</p>${link(d.action.link.route, `<span>${d.action.link.label}</span><span aria-hidden="true">→</span>`, 'link-row')}</article>`).join('')}</div></div></section>
      <section class="section content-wrap"><div class="split-editorial"><div><p class="eyebrow">${d.story.eyebrow}</p><h2>${d.story.heading}</h2><p class="page-intro">${d.story.body}</p>${link(d.story.link.route, d.story.link.label, 'text-link')}</div>${art('a', 'land')}</div></section>
      <section class="impact-band section"><div class="content-wrap">${heading(d.lives, true)}${button(d.lives.cta)}</div></section>
      <section class="section content-wrap">${heading(d.happening)}<div class="story-line"><span>STATUS</span><h3>${d.happening.status}</h3><span>Preview only</span></div><p class="section-action">${link(d.happening.link.route, d.happening.link.label, 'text-link')}</p></section>
    </main>${cta(d.cta)}`;
  }

  function story() {
    const d = P['/our-story'];
    return `<section class="phero phero--split-dark"><div class="phero__inner">
        <div class="phero__copy"><p class="eyebrow eyebrow--light">${d.hero.eyebrow}</p><h1 class="display display--xl">${d.hero.word}</h1><p class="phero__serif">${d.hero.statement}</p><p class="phero__intro">${d.hero.intro}</p></div>
        ${art('c', 'land', 'phero__media')}
      </div></section>
    ${jump(d)}
    <main id="main" tabindex="-1">
      <section class="section content-wrap" id="who-we-are">${notice}
        <div class="statement"><p class="eyebrow">${d.who.eyebrow}</p><h2 class="statement__text">${d.who.statement}</h2><div class="statement__body">${paras(d.who.paragraphs)}</div></div>
      </section>
      <section class="feature-story" id="founding-story"><div class="content-wrap narrative">
        <div class="narrative__media">${ill('path', 'portrait', '', '(min-width: 1024px) 40vw, 100vw')}</div>
        <div class="narrative__copy"><p class="eyebrow">${d.founding.eyebrow}</p><h2>${d.founding.heading}</h2><div class="prose prose--lead">${paras(d.founding.paragraphs)}</div></div>
      </div></section>
      <section class="band-dark" id="the-name"><div class="content-wrap meaning">
        <div class="meaning__head"><p class="eyebrow eyebrow--light">${d.name.eyebrow}</p><h2>${d.name.heading}</h2></div>
        <figure class="scripture scripture--xl"><blockquote><p>${d.name.scripture.text}</p></blockquote><figcaption>${d.name.scripture.ref}<span>${d.name.also}</span></figcaption></figure>
        <div class="meaning__body">${paras(d.name.paragraphs)}</div>
      </div></section>
      <section class="section content-wrap" id="journey">${heading(d.journey)}
        <ol class="timeline">${d.journey.items.map(x => `<li class="timeline__item"><p class="timeline__when">${x.when}</p><div><h3>${x.title}</h3><p>${x.body}</p>${tag('Sample entry')}</div></li>`).join('')}</ol>
      </section>
      <section class="feature-story" id="founders"><div class="content-wrap">${heading(d.founders)}
        <div class="founders">${d.founders.people.map((p, i) => `<article class="founder">${art(i ? 'c' : 'b', 'portrait')}<div><p class="founder__role">${p.role}</p><h3>${p.name}</h3><p>${p.bio}</p></div></article>`).join('')}</div>
      </div></section>
      <section class="section content-wrap" id="leadership">${heading(d.leadership)}
        <ul class="people">${d.leadership.people.map((p, i) => `<li class="person">${art(['d', 'a', 'c', 'b'][i % 4], 'portrait')}<h3>${p.name}</h3><p>${p.role}</p></li>`).join('')}</ul>
      </section>
      <section class="section content-wrap section--flush-top" id="looking-ahead"><div class="panel panel--ahead"><div><p class="eyebrow">${d.ahead.eyebrow}</p><h2 class="serif">${d.ahead.heading}</h2></div><p>${d.ahead.body}</p></div></section>
    </main>${cta({ heading: d.ahead.ctaHeading, primary: d.ahead.cta })}`;
  }

  function focus() {
    const d = P['/mission-in-focus'];
    const verse = v => `<figure class="scripture"><blockquote><p>${v.text}</p></blockquote><figcaption>${v.ref}</figcaption></figure>`;
    return `<section class="phero phero--type"><div class="phero__inner">
        <div class="phero__copy"><p class="eyebrow">${d.hero.eyebrow}</p><h1><span class="display display--xl">${d.hero.word}</span> <span class="display-serif">${d.hero.serif}</span></h1><p class="phero__intro">${d.hero.intro}</p></div>
        ${ill('open-bible', 'land', 'phero__media', '(min-width: 1024px) 50vw, 100vw', true)}
      </div></section>
    ${jump(d)}
    <main id="main" tabindex="-1">
      <section class="section content-wrap" id="biblical-foundation">${notice}${heading(d.foundation)}
        <div class="foundation"><figure class="scripture scripture--lead"><blockquote><p>${d.foundation.lead.text}</p></blockquote><figcaption>${d.foundation.lead.ref}</figcaption></figure><div class="foundation__more">${d.foundation.verses.map(verse).join('')}</div></div>
      </section>
      <section class="vm" aria-label="Vision and mission">
        <article class="vm__panel vm__panel--vision" id="vision"><h2 class="eyebrow eyebrow--light">${d.vision.eyebrow}</h2><p class="vm__text">${d.vision.text}</p>${tag()}</article>
        <article class="vm__panel vm__panel--mission" id="mission"><h2 class="eyebrow">${d.mission.eyebrow}</h2><p class="vm__text">${d.mission.text}</p>${tag()}</article>
      </section>
      <section class="section content-wrap" id="purpose"><div class="split-editorial split-editorial--top"><div><p class="eyebrow">${d.purpose.eyebrow}</p><h2>${d.purpose.heading}</h2><div class="prose prose--lead">${paras(d.purpose.paragraphs)}</div></div>${ill('bible-outdoors', 'square', '', '(min-width: 1024px) 42vw, 100vw')}</div></section>
      <section class="section content-wrap section--flush-top" id="statement-of-faith"><div class="panel"><div class="panel__head"><p class="eyebrow">${d.faith.eyebrow}</p><h2>${d.faith.heading}</h2><p>${d.faith.lede}</p></div>
        <div class="acc-list">${d.faith.items.map((x, i) => `<details class="acc"><summary><span class="acc__n" aria-hidden="true">${pad2(i + 1)}</span><span class="acc__t">${x}</span><span class="acc__i" aria-hidden="true"></span></summary><div class="acc__body"><p>${d.faith.itemBody}</p>${tag('Awaiting approved text')}</div></details>`).join('')}</div>
      </div></section>
      <section class="section content-wrap section--flush-top" id="core-values">${heading(d.values)}
        <ol class="values">${Array.from({ length: d.values.count }, (_, i) => `<li class="value"><span class="value__n" aria-hidden="true">${pad2(i + 1)}</span><h3>${d.values.itemTitle}</h3><p>${d.values.itemBody}</p></li>`).join('')}</ol>
      </section>
      <section class="feature-story" id="objectives"><div class="content-wrap">${heading(d.objectives)}${rows(d.objectives.items, d.objectives.status)}</div></section>
      <section class="next" aria-labelledby="next-heading"><div class="next__art" aria-hidden="true"></div><div class="next__inner"><p class="eyebrow eyebrow--light">${d.next.eyebrow}</p><h2 id="next-heading">${d.next.heading}</h2><p>${d.next.body}</p>${button(d.next.cta)}</div></section>
    </main>`;
  }

  function action() {
    const d = P['/mission-in-action'], A = d.areas, st = tag(d.overview.status);
    const feature = (x, v, flip) => `<article class="area-feature ${flip ? 'area-feature--flip' : ''}" id="${x.id}">${media(v, 'land')}<div class="area-feature__copy">${st}<h3>${x.title}</h3><p>${x.body}</p></div></article>`;
    const card = (x, v) => `<article class="area-card" id="${x.id}">${media(v, 'tall', '', '(min-width: 1024px) 30vw, (min-width: 641px) 50vw, 100vw')}<div class="area-card__copy">${st}<h3>${x.title}</h3><p>${x.body}</p></div></article>`;
    return `<section class="phero phero--media"><div class="phero__art">${illImg('field-sunrise', '100vw', true)}</div><div class="phero__inner"><p class="eyebrow eyebrow--light">${d.hero.eyebrow}</p><h1 class="display">${d.hero.heading}</h1><p class="phero__intro">${d.hero.intro}</p></div><span class="phero__credit">${SITE.illustrativeLabel}</span></section>
    ${jump(d)}
    <main id="main" tabindex="-1">
      <section class="section content-wrap" id="overview">${notice}${heading(d.overview)}
        <ol class="area-index">${A.map((x, i) => `<li><a href="#${x.id}"><span aria-hidden="true">${pad2(i + 1)}</span>${x.title}</a></li>`).join('')}</ol>
      </section>
      <section class="section content-wrap section--flush-top" aria-label="Ministry areas"><div class="area-features">${feature(A[0], 'bible-in-field', false)}${feature(A[1], 'cupped-hands-shoots', true)}</div></section>
      <section class="feature-story" aria-label="More ministry areas"><div class="content-wrap"><div class="area-cards">${card(A[2], 'bible-on-pew')}${card(A[3], 'b')}${card(A[4], 'hands-candle')}</div></div></section>
      <section class="band-dark band-dark--media" id="${A[5].id}"><div class="band-dark__art" aria-hidden="true"></div><div class="content-wrap missions"><div>${st}<h2>${A[5].title}</h2></div><p>${A[5].body}</p></div></section>
      <section class="section content-wrap" id="projects">${heading(d.projects)}
        <ul class="project-list">${d.projects.items.map((x, i) => `<li class="project">${art(['b', 'a', 'd'][i], 'land', 'project__thumb')}<div><h3>${x.title}</h3><p>${x.meta}</p></div><span class="project__status">${x.status}</span></li>`).join('')}</ul>
      </section>
      <section class="section content-wrap section--flush-top" id="news"><div class="panel"><div class="panel__head"><p class="eyebrow">${d.news.eyebrow}</p><h2>${d.news.heading}</h2><p>${d.news.lede}</p></div>
        <div class="agenda"><p class="agenda__empty">${d.news.empty}</p><ul>${d.news.samples.map(x => `<li class="agenda__item"><div class="agenda__date" aria-hidden="true"><b>${x.day}</b><span>${x.month}</span></div><div><h3>${x.title}</h3><p>${x.meta}</p></div>${tag(d.news.sampleLabel)}</li>`).join('')}</ul></div>
      </div></section>
    </main>${cta(d.cta)}`;
  }

  function lives() {
    const d = P['/lives-transformed'];
    return `<section class="phero phero--quote"><div class="phero__inner"><p class="eyebrow eyebrow--light">${d.hero.eyebrow}</p><h1 class="display-serif display-serif--hero">${d.hero.heading}</h1><p class="phero__intro">${d.hero.intro}</p></div></section>
    ${jump(d)}
    <main id="main" tabindex="-1">
      <section class="section content-wrap" id="impact">${notice}${heading(d.impact)}
        <ul class="indicators">${d.impact.indicators.map(x => `<li class="indicator"><span class="indicator__value" aria-hidden="true">—</span><span class="indicator__label">${x}</span><span class="indicator__note">${d.impact.note}</span></li>`).join('')}</ul>
      </section>
      <section class="feature-story" id="testimonies"><div class="content-wrap">${heading(d.testimonies)}
        <div class="testimonies">${d.testimonies.items.map((x, i) => `<figure class="testimony ${i ? 'testimony--alt' : ''}">${art(i ? 'c' : 'a', 'portrait', 'testimony__portrait')}<div><blockquote><p>${x.quote}</p></blockquote><figcaption><span>${x.by}</span>${tag('Placeholder')}</figcaption></div></figure>`).join('')}</div>
      </div></section>
      <section class="section content-wrap" id="community-stories">${heading(d.community)}
        <div class="stories">${d.community.items.map((x, i) => `<article class="story-card">${art(i ? 'e' : 'd', 'land')}<div class="story-card__copy">${tag('Story pending')}<h3>${x.title}</h3><p>${x.body}</p></div></article>`).join('')}</div>
      </section>
      <section class="band-dark" aria-label="Achievements and completed projects"><div class="content-wrap records">
        <div id="achievements"><p class="eyebrow eyebrow--light">${d.achievements.eyebrow}</p><h2>${d.achievements.heading}</h2>${rows(d.achievements.items, d.achievements.status)}</div>
        <div id="completed-projects"><p class="eyebrow eyebrow--light">${d.completed.eyebrow}</p><h2>${d.completed.heading}</h2>${rows(d.completed.items, d.completed.status)}</div>
      </div></section>
      <section class="section content-wrap" id="media">${heading(d.media)}
        <div class="gallery"><div class="gallery__video art art--f" role="img" aria-label="${d.media.videoLabel}"><span class="gallery__play" aria-hidden="true"></span><span class="art__label">${d.media.videoLabel}</span></div>${art('b', 'fill')}${art('d', 'fill')}${art('a', 'fill')}${art('c', 'fill')}</div>
      </section>
    </main>${cta(d.cta)}`;
  }

  const field = f => {
    const id = f.id, req = f.required ? ' required' : '', mark = f.required ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="opt">(optional)</span>';
    const common = `id="${id}" name="${f.name}" aria-describedby="${id}-err"${req}${f.autocomplete ? ` autocomplete="${f.autocomplete}"` : ''}${f.min ? ` minlength="${f.min}"` : ''}`;
    const control = f.type === 'textarea' ? `<textarea ${common} rows="5"></textarea>` : f.type === 'select' ? `<select ${common}><option value="">Select…</option>${f.options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>` : `<input type="${f.type || 'text'}" ${common}>`;
    return `<div class="field ${f.full ? 'full' : ''}"><label for="${id}">${f.label}${mark}</label>${control}<p class="field__error" id="${id}-err" hidden></p></div>`;
  };
  const protoForm = (name, fields, submit, extra = '') => `<form class="page-form" data-proto-form="${name}" novalidate><p class="form-note full"><span class="req" aria-hidden="true">*</span> Required field</p>${extra}${fields.map(field).join('')}<div class="full form-actions"><button class="button" type="submit">${submit}</button><p class="form-status" role="status" tabindex="-1"></p></div></form>`;

  function involved() {
    const d = P['/get-involved'];
    const chips = `<fieldset class="chips full"><legend>Areas of interest <span class="opt">(optional)</span></legend><div class="chips__list">${d.volunteer.interests.map(x => `<button type="button" class="chip" aria-pressed="false" data-chip>${x}</button>`).join('')}</div><p class="chips__count" aria-live="polite">No areas selected</p></fieldset>`;
    return `<section class="phero phero--hands"><div class="phero__art" aria-hidden="true"></div>${hands('phero__hands', '(max-width: 640px) 130vw, 62vw')}<div class="phero__inner"><p class="eyebrow eyebrow--light">${d.hero.eyebrow}</p><h1 class="display">${d.hero.heading}</h1><p class="phero__intro">${d.hero.intro}</p><a class="button" href="#join">See the pathways</a></div></section>
    ${jump(d)}
    <main id="main" tabindex="-1">
      <section class="section content-wrap" id="join">${notice}${heading(d.join)}
        <ol class="paths">${d.join.paths.map((x, i) => `<li><a class="path" href="#${x.id}"><span class="path__n" aria-hidden="true">${pad2(i + 1)}</span><span class="path__kicker">${x.kicker}</span><span class="path__title">${x.title}</span><span class="path__body">${x.body}</span><span class="path__arrow" aria-hidden="true">↓</span></a></li>`).join('')}</ol>
      </section>
      <section class="feature-story" id="volunteer"><div class="content-wrap form-split"><div><p class="eyebrow">${d.volunteer.eyebrow}</p><h2>${d.volunteer.heading}</h2><p class="form-split__lede">${d.volunteer.lede}</p><p class="provisional">${d.formNotice}</p></div>
        <div class="form-card"><h3>${d.volunteer.formTitle}</h3>${protoForm('volunteer', [{ id: 'vol-name', name: 'name', label: 'Full name', required: true, autocomplete: 'name' }, { id: 'vol-email', name: 'email', label: 'Email address', type: 'email', required: true, autocomplete: 'email' }, { id: 'vol-message', name: 'message', label: 'Anything you would like us to know', type: 'textarea', full: true }], 'Register interest', chips)}</div>
      </div></section>
      <section class="section content-wrap" id="partner"><div class="split-editorial split-editorial--top">${art('d', 'land')}<div><p class="eyebrow">${d.partner.eyebrow}</p><h2>${d.partner.heading}</h2><div class="prose">${paras(d.partner.paragraphs)}</div><ul class="ticks">${d.partner.points.map(x => `<li>${x}</li>`).join('')}</ul>${button(d.partner.cta)}</div></div></section>
      <section class="band-dark" id="prayer"><div class="content-wrap form-split"><div><p class="eyebrow eyebrow--light">${d.prayer.eyebrow}</p><h2>${d.prayer.heading}</h2><p class="form-split__lede">${d.prayer.lede}</p><ul class="prayer-points">${d.prayer.points.map((x, i) => `<li><span aria-hidden="true">${pad2(i + 1)}</span>${x}</li>`).join('')}</ul></div>
        <div class="form-card form-card--dark"><h3>${d.prayer.formTitle}</h3><p class="form-card__note">${d.formNotice}</p>${protoForm('prayer', [{ id: 'pr-name', name: 'name', label: 'Your name', autocomplete: 'name', full: true }, { id: 'pr-request', name: 'request', label: 'Prayer request', type: 'textarea', required: true, min: 10, full: true }], 'Share request')}</div>
      </div></section>
      <section class="section content-wrap" id="support"><div class="panel panel--support"><div><p class="eyebrow">${d.support.eyebrow}</p><h2>${d.support.heading}</h2></div><div><p>${d.support.body}</p><ul class="ticks">${d.support.points.map(x => `<li>${x}</li>`).join('')}</ul>${button(d.support.cta)}</div></div></section>
    </main>`;
  }

  function contact() {
    const d = P['/contact'], pend = `<span class="pending">${SITE.pending}</span>`;
    return `<section class="phero phero--type phero--contact"><div class="phero__inner">
        <div class="phero__copy"><p class="eyebrow">${d.hero.eyebrow}</p><h1><span class="display display--xl">${d.hero.word}</span> <span class="display-serif">${d.hero.serif}</span></h1><p class="phero__intro">${d.hero.intro}</p></div>
        <aside class="quick-card" aria-label="Contact summary"><p class="eyebrow">At a glance</p><dl>${d.details.items.slice(0, 3).map(x => `<div><dt>${x.label}</dt><dd>${pend}</dd></div>`).join('')}</dl><a class="text-link" href="#details">All contact details <span aria-hidden="true">↓</span></a></aside>
      </div></section>
    ${jump(d)}
    <main id="main" tabindex="-1">
      <section class="section content-wrap" id="enquiries">${notice}
        <div class="enquiries">${d.enquiries.map((x, i) => `<article class="enquiry"><span class="enquiry__n" aria-hidden="true">${pad2(i + 1)}</span><h2>${x.title}</h2><p>${x.body}</p><button type="button" class="button button--outline" data-enquiry="${x.type}">Write to us<span class="sr-only"> — ${x.title}</span></button></article>`).join('')}</div>
      </section>
      <section class="feature-story" id="form"><div class="content-wrap form-split"><div><p class="eyebrow">${d.form.eyebrow}</p><h2>${d.form.heading}</h2><p class="provisional">${d.form.notice}</p></div>
        <div class="form-card">${protoForm('contact', [{ id: 'ct-name', name: 'name', label: 'Full name', required: true, autocomplete: 'name' }, { id: 'ct-email', name: 'email', label: 'Email address', type: 'email', required: true, autocomplete: 'email' }, { id: 'ct-phone', name: 'phone', label: 'Telephone', type: 'tel', autocomplete: 'tel' }, { id: 'ct-type', name: 'type', label: 'Enquiry type', type: 'select', required: true, options: d.form.types }, { id: 'ct-message', name: 'message', label: 'Message', type: 'textarea', required: true, min: 10, full: true }], 'Send message')}</div>
      </div></section>
      <section class="section content-wrap" id="details"><div class="section-heading"><div><p class="eyebrow">${d.details.eyebrow}</p><h2>${d.details.heading}</h2></div></div>
        <dl class="details">${d.details.items.map(x => `<div class="detail" id="${x.id}"><dt>${x.label}</dt><dd>${pend}</dd></div>`).join('')}</dl>
      </section>
      <section class="section content-wrap section--flush-top" id="map"><div class="map"><div class="map__canvas" role="img" aria-label="Map placeholder. ${d.map.note}"><span class="map__status" aria-hidden="true">${d.map.status}</span></div><div class="map__copy"><p class="eyebrow">${d.map.eyebrow}</p><h2>${d.map.heading}</h2><p>${d.map.note}</p></div></div></section>
      <section class="section content-wrap section--flush-top" id="social"><div class="social"><div><p class="eyebrow">${d.social.eyebrow}</p><h2>${d.social.heading}</h2><p>${d.social.note}</p></div><ul>${Array.from({ length: d.social.slots }, (_, i) => `<li><span>Channel ${pad2(i + 1)}</span><span class="pending">Link pending</span></li>`).join('')}</ul></div></section>
    </main>${cta({ heading: 'Prefer to take part?', primary: { label: 'Get involved', route: '/get-involved' } })}`;
  }

  function notFound() {
    return `<main id="main" tabindex="-1"><section class="section content-wrap notfound"><p class="eyebrow">Page not found</p><h1 class="display">We could not find that page.</h1><p class="page-intro">The address may be mistyped, or the page may have moved. These pages are available:</p><ul class="notfound__links">${C.nav.map(n => `<li>${link(n.route, n.label, 'text-link')}</li>`).join('')}</ul></section></main>`;
  }

  const views = { '/': home, '/our-story': story, '/mission-in-focus': focus, '/mission-in-action': action, '/lives-transformed': lives, '/get-involved': involved, '/contact': contact };

  /* ---------- 4. Router ---------- */
  const app = document.getElementById('app');
  let observer;
  function render(opts = {}) {
    const route = currentRoute(), known = Object.prototype.hasOwnProperty.call(views, route);
    document.title = `${known ? P[route].title : 'Page not found'} | ${SITE.name} — Design Preview`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', known ? P[route].description : 'Page not found.');
    document.body.dataset.route = known ? route : 'not-found';
    document.body.classList.remove('menu-open');
    app.innerHTML = `<span id="top"></span>${header(known ? route : null)}${known ? views[route]() : notFound()}${footer()}`;
    afterRender(route);
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(() => goTo(target, false));
    else if (opts.navigated) { window.scrollTo(0, 0); const main = document.getElementById('main'); if (main) main.focus({ preventScroll: true }); }
  }
  function afterRender(route) {
    // Enquiry type can be preselected by link, e.g. /contact?type=ministry#form
    const type = new URLSearchParams(location.search).get('type'), select = document.getElementById('ct-type');
    if (route === '/contact' && select && type && [...select.options].some(o => o.value === type)) select.value = type;
    // Gentle section reveal; content is never hidden when motion is reduced or the observer is unavailable.
    const ju = $('.jump ul'); if (ju) { ju.addEventListener('scroll', jumpState, { passive: true }); jumpState(); if (document.fonts) document.fonts.ready.then(jumpState); }
    if (observer) observer.disconnect();
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); observer.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('main > section, .route-cta').forEach(b => { if (b.getBoundingClientRect().top > innerHeight * 0.9) { b.classList.add('reveal'); observer.observe(b); } });
  }
  function goTo(el, smooth = true) {
    // Sections that are waiting to fade in, or are part-way through it, are shown at once: a section measured during its
    // 18px rise would otherwise come to rest that far above the top of the screen.
    const fading = [...document.querySelectorAll('.reveal')];
    fading.forEach(b => { b.style.transition = 'none'; b.classList.add('is-in'); });
    if (fading.length) { void el.offsetHeight; requestAnimationFrame(() => fading.forEach(b => { b.style.transition = ''; })); }
    el.scrollIntoView({ behavior: smooth && !reducedMotion() ? 'smooth' : 'auto', block: 'start' });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  function navigate(href) { history.pushState({}, '', href); render({ navigated: true }); }
  window.addEventListener('popstate', () => render());

  /* ---------- 5. Interactions (delegated; bound once) ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  function setMenu(open) {
    const t = $('.menu-toggle'), p = $('.menu-panel'); if (!t || !p) return;
    // The header scrolls with the page, so the page returns to the top before it is locked: the close control and the whole panel are then on screen.
    if (open) { window.scrollTo(0, 0); p.scrollTop = 0; }
    p.hidden = !open; t.setAttribute('aria-expanded', String(open)); t.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Menu'; document.body.classList.toggle('menu-open', open);
  }
  /* "On this page" strip: shows which edges hide further links, and keeps the focused or chosen link in view. */
  function jumpState() { const u = $('.jump ul'); if (!u) return; const max = u.scrollWidth - u.clientWidth, w = u.parentElement; w.toggleAttribute('data-more-start', u.scrollLeft > 4); w.toggleAttribute('data-more-end', u.scrollLeft < max - 4); }
  function jumpShow(a) { const u = a.closest('ul'), r = a.getBoundingClientRect(), b = u.getBoundingClientRect(); u.scrollTo({ left: u.scrollLeft + r.left - b.left - (b.width - r.width) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' }); }
  function setSearch(open) { const t = $('.search-toggle'), p = $('.search-panel'); if (!t || !p) return; p.hidden = !open; t.setAttribute('aria-expanded', String(open)); if (open) $('input', p).focus(); else { $('input', p).value = ''; $('.search-results', p).innerHTML = ''; } }
  const searchIndex = C.nav.flatMap(n => [{ label: n.label, route: n.route }, ...((P[n.route].sections || []).map(s => ({ label: `${n.label} — ${s.label}`, route: `${n.route}#${s.id}` })))]);

  document.addEventListener('click', e => {
    const menuBtn = e.target.closest('.menu-toggle'), searchBtn = e.target.closest('.search-toggle');
    if (menuBtn) { setSearch(false); setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); return; }
    if (searchBtn) { setMenu(false); setSearch(searchBtn.getAttribute('aria-expanded') !== 'true'); return; }
    if (!e.target.closest('[data-header]')) { setMenu(false); const sp = $('.search-panel'); if (sp && !sp.hidden) setSearch(false); }

    const chip = e.target.closest('[data-chip]');
    if (chip) { chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true')); const set = chip.closest('.chips'), n = set.querySelectorAll('[aria-pressed="true"]').length; $('.chips__count', set).textContent = n ? `${n} ${n === 1 ? 'area' : 'areas'} selected` : 'No areas selected'; return; }
    const enquiry = e.target.closest('[data-enquiry]');
    if (enquiry) { const select = document.getElementById('ct-type'); select.value = enquiry.dataset.enquiry; clearError(select); goTo(document.getElementById('form')); setTimeout(() => document.getElementById('ct-name').focus({ preventScroll: true }), reducedMotion() ? 0 : 450); return; }

    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const raw = a.getAttribute('href');
    if (raw.startsWith('#')) { // in-page anchor (resolved here because <base> would otherwise send it to the home page)
      e.preventDefault(); setMenu(false);
      if (raw === '#top') { window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }); $('.skip-link').focus({ preventScroll: true }); history.replaceState({}, '', location.pathname + location.search); return; }
      const el = document.getElementById(raw.slice(1));
      if (el) {
        history.replaceState({}, '', location.pathname + location.search + raw);
        const inJump = a.closest('.jump'); if (inJump) { inJump.querySelectorAll('[aria-current]').forEach(x => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'location'); jumpShow(a); }
        goTo(el);
      }
      return;
    }
    const dest = new URL(a.href);
    if (dest.origin !== location.origin || !(dest.pathname + '/').toLowerCase().startsWith((basePath + '/').toLowerCase()) || /\.[a-z0-9]{2,5}$/i.test(dest.pathname)) return;
    e.preventDefault(); setMenu(false); setSearch(false);
    if (dest.pathname === location.pathname && dest.search === location.search && dest.hash) { history.replaceState({}, '', dest.href); const el = document.getElementById(dest.hash.slice(1)); if (el) goTo(el); return; }
    navigate(dest.href);
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const mt = $('.menu-toggle'), st = $('.search-toggle');
    if (mt && mt.getAttribute('aria-expanded') === 'true') { setMenu(false); mt.focus(); }
    if (st && st.getAttribute('aria-expanded') === 'true') { setSearch(false); st.focus(); }
  });
  window.addEventListener('resize', () => { if (innerWidth >= 1200) setMenu(false); jumpState(); });
  document.addEventListener('focusin', e => {
    const j = e.target.closest && e.target.closest('.jump a'); if (j) jumpShow(j);
    // Tabbing out of the open menu closes it, so focus never moves onto the locked page behind it.
    const mt = $('.menu-toggle'); if (mt && mt.getAttribute('aria-expanded') === 'true' && !e.target.closest('[data-header]')) setMenu(false);
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'site-search-input') {
      const q = e.target.value.trim().toLowerCase(), list = $('#site-search-results');
      const hits = q.length < 2 ? [] : searchIndex.filter(x => x.label.toLowerCase().includes(q)).slice(0, 6);
      list.innerHTML = q.length < 2 ? '' : hits.length ? hits.map(h => `<li>${link(h.route, h.label)}</li>`).join('') : '<li class="search-results__none">No matching pages or sections.</li>';
      return;
    }
    const f = e.target.closest('[data-proto-form]');
    if (f && e.target.getAttribute('aria-invalid') === 'true') validate(e.target);
  });

  /* Form prototypes: accessible client-side validation only. Nothing is transmitted or stored. */
  function message(el) {
    const label = (el.labels && el.labels[0] ? el.labels[0].textContent : el.name).replace(/\*|\(optional\)/g, '').trim().toLowerCase();
    const v = el.value.trim();
    if (el.required && !v) return el.tagName === 'SELECT' ? `Select an ${label}.` : `Enter your ${label}.`.replace('your your', 'your');
    if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email address in the format name@example.org.';
    if (v && el.type === 'tel' && !/^[+()\d][\d\s()-]{5,}$/.test(v)) return 'Enter a telephone number using digits, spaces and + only.';
    if (v && el.minLength > 0 && v.length < el.minLength) return `Write at least ${el.minLength} characters.`;
    return '';
  }
  function clearError(el) { el.removeAttribute('aria-invalid'); const err = document.getElementById(el.id + '-err'); if (err) { err.hidden = true; err.textContent = ''; } }
  function validate(el) { const m = message(el), err = document.getElementById(el.id + '-err'); if (!m) { clearError(el); return true; } el.setAttribute('aria-invalid', 'true'); if (err) { err.textContent = m; err.hidden = false; } return false; }
  document.addEventListener('submit', e => {
    if (e.target.matches('.search-panel')) { e.preventDefault(); const first = $('#site-search-results a'); if (first) first.click(); return; }
    const form = e.target.closest('[data-proto-form]'); if (!form) return;
    e.preventDefault();
    const controls = [...form.querySelectorAll('input, select, textarea')], bad = controls.filter(c => !validate(c)), status = $('.form-status', form);
    if (bad.length) { status.textContent = `${bad.length === 1 ? 'There is 1 field' : `There are ${bad.length} fields`} to correct.`; status.dataset.state = 'error'; bad[0].focus(); return; }
    form.reset(); form.querySelectorAll('[data-chip]').forEach(c => c.setAttribute('aria-pressed', 'false')); const count = $('.chips__count', form); if (count) count.textContent = 'No areas selected';
    status.textContent = form.dataset.success || 'Preview only — your entries were checked, but nothing was sent or stored.'; status.dataset.state = 'ok'; status.focus();
  });
  document.addEventListener('focusout', e => { const t = e.target; if (t.matches && t.matches('[data-proto-form] input, [data-proto-form] select, [data-proto-form] textarea') && t.value.trim()) validate(t); });

  render();
})();
