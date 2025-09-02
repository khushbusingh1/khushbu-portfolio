## Khushbu Singh — Portfolio

A modern, responsive, and dynamic personal portfolio built with HTML, CSS, and JavaScript. Content is fully data-driven via a single `content.js` file for easy updates. Designed to be fast, recruiter-friendly, and deployable on GitHub Pages.

### Live Preview
- After deployment, your site will be available at: `https://<your-username>.github.io/khushbu-portfolio/`

### Features
- **Responsive UI**: Mobile-first, works on all screen sizes
- **Dynamic content**: Update skills, experience, projects, etc. in `content.js`
- **Sticky navigation** with active section highlighting
- **Smooth animations** on scroll and card hover
- **Light/Dark mode** with preference saved in `localStorage`
- **SEO meta tags** for sharing on LinkedIn/GitHub
- **Contact form** via Formspree (optional)

---

## 1) Quick Start

1. Clone this repository or copy the folder contents
2. Open `index.html` in your browser to preview
3. Edit `content.js` to customize your information
4. Optionally add your photo at `assets/profile.jpg` and your resume as `resume.pdf`

File structure:

```
khushbu-portfolio/
  index.html        # SEO-ready shell; sections rendered via JS
  styles.css        # Styles (light/dark theme, layout, animations)
  content.js        # Your portfolio data (edit me!)
  script.js         # Renders sections from content.js
  assets/           # Put images here (profile, project screenshots)
  README.md         # This file
  .nojekyll         # Ensures GitHub Pages serves as static site
```

---

## 2) Update Your Content

All content lives in `content.js`. Replace placeholders with your real data.

- **Profile**: name, headline, summary, photo, email, LinkedIn, GitHub, resume URL
- **Skills**: `technical`, `analytical`, `soft` arrays
- **Experience**: array of `{ title, company, location, startDate, endDate, achievements[] }`
- **Projects**: array of `{ title, description, technologies[], github, demo, image }`
- **Education**: array of `{ degree, institution, location, startDate, endDate, gpa, coursework[] }`
- **Certifications**: array of `{ name, issuer, date, url }`

Images:
- Place your profile photo at `assets/profile.jpg`
- For project images, put files in `assets/` and reference them in `content.js` (e.g., `assets/my-project.png`)

Contact form (Formspree):
- Create a form at `https://formspree.io/`
- Replace `formspreeEndpoint` in `content.js` with your unique endpoint (e.g., `https://formspree.io/f/abcxyz`)

---

## 3) Customize Look and Feel

- Colors and layout are defined via CSS variables in `styles.css`
- Dark mode is toggled by the button in the header and persisted in `localStorage`
- Font is `Inter` from Google Fonts; change in `index.html` and `styles.css` if desired

---

## 4) Deploy to GitHub Pages

Option A — Deploy from `main` branch:
1. Push this folder to a GitHub repository (e.g., `khushbu-portfolio`)
2. In GitHub, go to Settings → Pages
3. Source: **Deploy from a branch**
4. Branch: `main` (or `master`) • Folder: `/ (root)`
5. Save. Your site will be published in a few minutes at `https://<your-username>.github.io/khushbu-portfolio/`

Option B — User site repository:
1. Rename the repository to `<your-username>.github.io`
2. Push the code to the default branch
3. Visit `https://<your-username>.github.io`

Notes:
- `.nojekyll` is included so assets and paths are served as-is
- If you add large images, compress them for faster load times

---

## 5) SEO Tips

- Update the `<meta>` tags in `index.html` (title, description, og:image, og:url)
- Add a high-quality `assets/profile.jpg` to improve social previews
- Use descriptive project titles and include GitHub/Live links

---

## 6) Local Development Tips

You can use a simple local server to test (helps with caching, etc.):

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173` in your browser.

---

## 7) License

You own your content. Use this template freely.


