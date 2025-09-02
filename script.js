/* Render helpers */
function createElementFromHTML(htmlString) {
  const template = document.createElement('template');
  template.innerHTML = htmlString.trim();
  return template.content.firstElementChild;
}

function setThemeFromPreference() {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'slate');
  document.documentElement.setAttribute('data-theme', theme);
  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.textContent = theme === 'dark' ? 'Slate' : 'Dark';
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  // Toggle between dark and slate (lighter)
  const next = isDark ? 'slate' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.textContent = next === 'dark' ? 'Slate' : 'Dark';
}

function renderAbout(section, data) {
  const html = `
    <div class="hero-banner reveal">
      <div class="hero-top-photo">
        <div class="avatar-ring-lg"><img src="${data.photo}" alt="${data.name}" onerror="this.style.display='none'" /></div>
      </div>
      <div class="hero no-photo">
        <div class="hero-left">
          <div>
            <div class="hero-eyebrow">Hi, I'm</div>
            <div class="hero-title"><span class="gradient-text">${data.name}</span></div>
            <p class="lead">${data.summary}</p>
            <div class="links">
              <a class="button cta-dark" href="${data.resumeUrl}" target="_blank" rel="noopener">Resume</a>
              <a class="button" href="mailto:${data.email}">Email</a>
              <a class="button" href="${data.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
              ${data.github ? `<a class="button" href="${data.github}" target="_blank" rel="noopener">GitHub</a>` : ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  section.appendChild(createElementFromHTML(html));
}

function renderSkills(section, data) {
  section.appendChild(createElementFromHTML(`<h2>Skills</h2>`));
  const wrap = createElementFromHTML(`<div class="reveal"></div>`);
  // Visual meters for key tools
  const meters = createElementFromHTML(`<div class="meters"></div>`);
  const keySkills = [
    ['SQL', 95],
    ['Python', 90],
    ['Power BI', 92],
    ['Tableau', 80],
    ['BigQuery', 85],
    ['Excel (Advanced)', 88],
  ];
  keySkills.forEach(([label, pct]) => {
    meters.appendChild(
      createElementFromHTML(
        `<div class="meter"><div class="label"><span>${label}</span><span class="value">${pct}%</span></div><div class="bar"><span style="--w:${pct}%"></span></div></div>`
      )
    );
  });
  wrap.appendChild(meters);

  // Chip clouds for the rest
  const clouds = [
    ['Technical', data.technical],
    ['Analytical', data.analytical],
    ['Soft', data.soft],
  ];
  clouds.forEach(([label, items]) => {
    const group = createElementFromHTML(`<div style="margin-top: 16px"><div class="subtext" style="font-weight:600">${label}</div><div class="chips"></div></div>`);
    const chips = group.querySelector('.chips');
    items.forEach((skill) => chips.appendChild(createElementFromHTML(`<span class="chip">${skill}</span>`)));
    wrap.appendChild(group);
  });
  section.appendChild(wrap);
}

function renderExperience(section, items) {
  section.appendChild(createElementFromHTML(`<h2>Work Experience</h2>`));
  const timeline = createElementFromHTML(`<div class="timeline reveal"></div>`);
  items.forEach((exp) => {
    const dateText = `${exp.startDate} – ${exp.endDate}`;
    const el = createElementFromHTML(`
      <div class="timeline-item card">
        <div class="title">${exp.title} · ${exp.company}</div>
        <div class="meta">${exp.location} • ${dateText}</div>
        <ul>${exp.achievements.map((a) => `<li>${a}</li>`).join('')}</ul>
      </div>
    `);
    timeline.appendChild(el);
  });
  section.appendChild(timeline);
}

function renderProjects(section, items) {
  section.appendChild(createElementFromHTML(`<h2>Projects</h2>`));
  const grid = createElementFromHTML(`<div class="grid reveal"></div>`);
  items.forEach((p) => {
    const preview = p.pdfPreview
      ? `<iframe src="${p.pdfPreview}#page=1&zoom=page-width" class="project-img" title="${p.title} preview"></iframe>`
      : (p.image ? `<img class="project-img" src="${p.image}" alt="${p.title}" />` : '');
    const el = createElementFromHTML(`
      <article class="card">
        ${preview}
        <h3>${p.title}</h3>
        <p class="subtext">${p.description}</p>
        <div class="tech">${p.technologies.map((t) => `<span>${t}</span>`).join('')}</div>
        <div class="links" style="margin-top: 10px">
          ${p.github ? `<a class="button" href="${p.github}" target="_blank" rel="noopener">GitHub</a>` : ''}
          ${p.demo ? `<a class="button" href="${p.demo}" target="_blank" rel="noopener">Demo</a>` : ''}
        </div>
      </article>
    `);
    grid.appendChild(el);
  });
  section.appendChild(grid);
}

function renderEducation(section, items) {
  section.appendChild(createElementFromHTML(`<h2>Education</h2>`));
  const wrap = createElementFromHTML(`<div class="reveal"></div>`);
  items.forEach((edu) => {
    // Map institution to link if present
    const linkMap = {
      'University of the Pacific': 'https://www.pacific.edu/business',
      'Pune University': 'http://sppu.in/',
    };
    const institutionLink = linkMap[edu.institution];
    const institutionHtml = institutionLink
      ? `<a href="${institutionLink}" target="_blank" rel="noopener">${edu.institution}</a>`
      : edu.institution;
    const el = createElementFromHTML(`
      <div class="card">
        <div class="title">${edu.degree} · ${institutionHtml}</div>
        <div class="meta">${edu.location} • ${edu.startDate} – ${edu.endDate} • GPA: ${edu.gpa}</div>
        ${edu.coursework?.length ? `<div class="subtext" style="margin-top:6px">Relevant coursework: ${edu.coursework.join(', ')}</div>` : ''}
      </div>
    `);
    wrap.appendChild(el);
  });
  section.appendChild(wrap);
}

function renderCertifications(section, items) {
  section.appendChild(createElementFromHTML(`<h2>Certifications</h2>`));
  const wrap = createElementFromHTML(`<div class="reveal"></div>`);
  if (!items || items.length === 0) {
    wrap.appendChild(createElementFromHTML('<div class="subtext">Add your certifications in <code>content.js</code>.</div>'));
  } else {
    items.forEach((c) => {
      const imageHtml = c.image ? `<img class="cert-img" src="${c.image}" alt="${c.name}" />` : '';
      const el = createElementFromHTML(`
        <div class="card">
          <div class="title">${c.name}</div>
          <div class="meta">${c.issuer || ''} ${c.date ? '• ' + c.date : ''}</div>
          ${imageHtml}
          ${c.url ? `<div class="links" style="margin-top:8px"><a class="button" href="${c.url}" target="_blank" rel="noopener">Open PDF</a></div>` : ''}
        </div>
      `);
      wrap.appendChild(el);
    });
  }
  section.appendChild(wrap);
}

function renderContact(section, profile) {
  section.appendChild(createElementFromHTML(`<h2>Contact</h2>`));
  const grid = createElementFromHTML(`<div class="grid reveal"></div>`);

  const info = createElementFromHTML(`
    <div class="card">
      <div class="title">Get in touch</div>
      <ul style="margin:6px 0 0 18px">
        <li><a href="mailto:${profile.email}">${profile.email}</a></li>
        ${profile.phone ? `<li><a href="tel:${profile.phone.replace(/[^\d+]/g,'')}">${profile.phone}</a></li>` : ''}
        <li>${profile.location}</li>
        <li><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
        ${profile.github ? `<li><a href="${profile.github}" target="_blank" rel="noopener">GitHub</a></li>` : ''}
      </ul>
    </div>
  `);

  const form = createElementFromHTML(`
    <form class="card" action="${profile.formspreeEndpoint}" method="POST">
      <div class="title">Contact Form</div>
      <input type="text" name="name" placeholder="Your name" required />
      <input type="email" name="email" placeholder="Your email" required />
      <textarea name="message" placeholder="Your message" required></textarea>
      <input type="hidden" name="_subject" value="New portfolio message" />
      <button type="submit" class="button primary">Send</button>
      <div class="subtext">Powered by Formspree. Replace the endpoint in <code>content.js</code>.</div>
    </form>
  `);

  grid.appendChild(info);
  grid.appendChild(form);
  section.appendChild(grid);
}

function setupNavInteractions() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  navToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  // Close menu on link click (mobile)
  navMenu?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => navMenu.classList.remove('open'))
  );
}

function setupActiveLinkTracking() {
  const links = Array.from(document.querySelectorAll('.primary-nav a'));
  const map = new Map(links.map((a) => [a.getAttribute('href'), a]));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = '#' + entry.target.id;
        const link = map.get(id);
        if (link) {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove('active'));
            link.classList.add('active');
          }
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.2, 0.6] }
  );
  document.querySelectorAll('main > section').forEach((s) => observer.observe(s));
}

function setupRevealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('in');
      });
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  setThemeFromPreference();
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('year').textContent = String(new Date().getFullYear());

  // Hide sidebar and expand layout to one column
  const side = document.getElementById('sidebar');
  const layout = document.querySelector('.layout');
  if (side && layout) {
    side.style.display = 'none';
    layout.classList.add('no-sidebar');
  }

  // Render sections from data
  renderAbout(document.getElementById('about'), siteData.profile);
  renderSkills(document.getElementById('skills'), siteData.skills);
  renderExperience(document.getElementById('experience'), siteData.experience);
  renderProjects(document.getElementById('projects'), siteData.projects);
  renderEducation(document.getElementById('education'), siteData.education);
  renderCertifications(document.getElementById('certifications'), siteData.certifications);
  renderContact(document.getElementById('contact'), siteData.profile);

  setupNavInteractions();
  setupActiveLinkTracking();
  setupRevealOnScroll();
});


