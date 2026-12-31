(() => {
  const settings = window.PORTFOLIO_SETTINGS;
  const phone = document.querySelector('#phone-link');
  phone.href = 'tel:' + settings.contact.phone;
  phone.textContent = settings.contact.phone;
  const root = document.documentElement;
  root.style.setProperty('--hero-photo', `url("${settings.hero}")`);
  root.style.setProperty('--tree-photo', `url("${settings.tree}")`);
  document.querySelector('.lab-photo img').src = settings.notebook;
  document.querySelectorAll('[data-photo]').forEach(button => {
    button.querySelector('img').src = settings.photos[Number(button.dataset.photo)].src;
  });

  // Fixed-seed illustrative charts keep the drawing stable on every visit.
  const ns = 'http://www.w3.org/2000/svg';
  function svgElement(tag, attrs) {
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }
  function chartBase(selector, width, height) {
    const svg = svgElement('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });
    document.querySelector(selector).append(svg);
    return svg;
  }
  function line(svg, x1, y1, x2, y2, opacity = .65) {
    svg.append(svgElement('line', { x1, y1, x2, y2, stroke: '#efe3d3', 'stroke-width': .8, opacity }));
  }
  function axes(svg, right, bottom) {
    line(svg, 12, 5, 12, bottom);
    line(svg, 12, bottom, right, bottom);
    for (let y = 15; y < bottom; y += 15) line(svg, 8, y, 12, y, .45);
    for (let x = 25; x < right; x += 18) line(svg, x, bottom, x, bottom + 3, .45);
  }
  const histogram = chartBase('.histogram', 190, 145);
  axes(histogram, 185, 135);
  const bars = [2, 5, 9, 18, 34, 53, 78, 108, 110, 94, 72, 49, 32, 21, 14, 8, 4];
  bars.forEach((height, i) => histogram.append(svgElement('rect', {
    x: 19 + i * 9.5, y: 135 - height, width: 9.5, height,
    fill: 'none', stroke: '#efe3d3', 'stroke-width': .65, opacity: .8
  })));
  const scatter = chartBase('.scatter', 210, 120);
  axes(scatter, 204, 110);
  let seed = 24;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let i = 0; i < 440; i++) {
    const t = Math.pow(random(), 2.2);
    const x = 20 + t * 160 + random() * 12;
    const y = 105 - t * 72 - Math.pow(random(), 1.5) * (18 + t * 30);
    scatter.append(svgElement('circle', {
      cx: x, cy: y, r: .65 + random() * .65,
      fill: t > .68 ? '#e0813c' : '#efe3d3', opacity: .55 + random() * .4
    }));
  }

  const dialog = document.querySelector('#detail');
  const content = document.querySelector('#detail-content');
  function openDetail(title, description) {
    content.replaceChildren();
    const heading = document.createElement('h2');
    heading.textContent = title;
    content.append(heading);
    if (description) {
      const p = document.createElement('p');
      p.textContent = description;
      content.append(p);
    }
    if (!dialog.open) dialog.showModal();
  }
  function showPhoto(index) {
    const photo = settings.photos[index];
    openDetail(photo.title);
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.title;
    content.append(img);
    const controls = document.createElement('div');
    controls.className = 'gallery-controls';
    const previous = document.createElement('button');
    previous.textContent = '← Previous';
    previous.onclick = () => showPhoto((index + settings.photos.length - 1) % settings.photos.length);
    const next = document.createElement('button');
    next.textContent = 'Next →';
    next.onclick = () => showPhoto((index + 1) % settings.photos.length);
    controls.append(previous, next);
    content.append(controls);
  }
  document.querySelectorAll('[data-photo]').forEach(button =>
    button.addEventListener('click', () => showPhoto(Number(button.dataset.photo))));
  document.querySelector('#view-photos').onclick = () => showPhoto(0);
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function showProject(project) {
    openDetail(project.title, project.subtitle);
    content.append(element('p', '', project.description));
    if (project.context) content.append(element('p', '', project.context));
    if (project.highlights.length) {
      const list = element('ul', 'detail-list');
      project.highlights.forEach(item => list.append(element('li', '', item)));
      content.append(list);
    }
    content.append(element('p', 'stack-line', project.stack.join(' · ')));
    if (project.url) {
      const link = element('a', 'text-link', 'View repository →');
      link.href = project.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      content.append(link);
    } else {
      content.append(element('p', 'placeholder-note', 'Repository link coming soon.'));
    }
  }
  function projectArt(kind) {
    const svg = svgElement('svg', { viewBox: '0 0 400 130', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' });
    if (kind === 'voice') {
      for (let i = 0; i < 90; i++) {
        const x = i * 4.6;
        const height = 3 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .19)) * 49;
        svg.append(svgElement('line', { x1: x, x2: x, y1: 65 - height, y2: 65 + height, stroke: '#e6a16b', 'stroke-width': 1.5, opacity: .8 }));
      }
    } else {
      for (let i = 0; i < 15; i++) {
        const d = Array.from({ length: 70 }, (_, j) => {
          const x = j * 6;
          const y = 115 - i * 5 - Math.sin(j * .075 + i * .11) * (12 + i * 1.5);
          return `${j ? 'L' : 'M'}${x} ${y}`;
        }).join(' ');
        svg.append(svgElement('path', { d, fill: 'none', stroke: i % 4 === 0 ? '#e0813c' : '#d7c1a7', 'stroke-width': .8, opacity: .7 }));
      }
    }
    return svg;
  }
  window.PORTFOLIO_PROJECTS.forEach((project, index) => {
    const card = element('button', 'portfolio-card' + (project.featured ? ' featured-card' : ''));
    card.type = 'button';
    if (project.featured) {
      const art = element('div', 'project-art ' + project.art);
      art.append(projectArt(project.art));
      card.append(art);
    }
    const copy = element('div', 'portfolio-card-copy');
    copy.append(element('p', 'card-category', project.featured ? 'Featured project 0' + (index + 1) + ' / ' + project.category : project.category));
    copy.append(element('h3', '', project.title));
    if (project.featured) copy.append(element('p', 'card-subtitle', project.subtitle));
    copy.append(element('p', 'card-description', project.description));
    copy.append(element('span', 'card-action', 'Explore project →'));
    card.append(copy);
    card.onclick = () => showProject(project);
    document.querySelector(project.featured ? '#featured-projects' : '#collection-grid').append(card);
  });
  document.querySelector('#view-notes').onclick = () => {
    openDetail('Experiment. Iterate. Learn.', 'A space for technical notes, model evaluations, and the journey behind the results.');
    content.append(element('h3', '', 'SmartBank · Day 1 — April 6, 2026'));
    content.append(element('p', '', 'Created the ASP.NET Core MVC project, set up Entity Framework Core and learned about DbContext and entity relationships. The first migration introduced Customer, Account and AccountType.'));
    content.append(element('h3', '', 'SmartBank · Day 2 — April 15, 2026'));
    content.append(element('p', '', 'Created the seven entity models and explored data annotations, navigation properties and one-to-many relationships.'));
    content.append(element('h3', '', 'SA Banking Transaction Analysis'));
    content.append(element('p', '', 'Applied lapply(), sapply(), apply(), tapply(), vapply() and mapply() to data cleaning, validation, grouping and monthly spending changes.'));
  };
  document.querySelector('#learn-more').onclick = () =>
    openDetail('More than just models.', 'A student, a creator, a dreamer — driven by curiosity, community and a love for technology.');
  document.querySelectorAll('[data-contact]').forEach(button => {
    button.onclick = () => {
      const key = button.dataset.contact;
      if (settings.contact[key]) {
        window.location.href = settings.contact[key];
      } else {
        const name = { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' }[key];
        openDetail(name, 'This contact link is a placeholder. Add your link in settings.js.');
      }
    };
  });
  document.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
})();
