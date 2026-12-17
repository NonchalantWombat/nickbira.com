# Nicholas P. Bira, PhD — Personal Website & Interactive CV

A zero-build, data-driven static portfolio and interactive technical CV designed for **GitHub Pages** (`nickbira.com`).

## Project Structure

```text
nickbira.com/
├── index.html                    # Clean HTML shell & sticky navigation
├── css/
│   └── styles.css                # Theme tokens (dark/light), timeline, print PDF styles
├── data/                         # <-- EDIT ONLY THESE FILES TO UPDATE CONTENT
│   ├── profile.js                # Bio, profile photo, social links, hero highlight cards
│   ├── education.js              # Degrees, fellowships & institution emblems
│   ├── skills.js                 # Technical competency categories & searchable tags
│   ├── experience.js             # Fleet Robotics (summary + 8 R&D domains) & prior roles
│   ├── publications.js           # Publications, talks & awards
│   └── making.js                 # Instagram post IDs (@nick_makes_stuff & @nick_bakes_stuff) & volunteering
├── js/
│   ├── render.js                 # Dynamically renders all 4 views from data/*.js
│   └── app.js                    # Routing, Ctrl+K search, filters, accordions, carousels, theme
└── .github/
    └── workflows/
        └── static.yml            # Automatic GitHub Pages deployment on push to main
```

## How to Add New Content

Because all content lives in `data/*.js`, you never need to touch HTML or CSS to update your CV. Section counts (e.g. publications, awards, R&D deliverables, Instagram posts) recalculate automatically.

### Add Photos to "Manufacturing as Art and Sculpture"
1. Drop your image file (`.webp`, `.jpg`, or `.png`) into `assets/art/`.
2. Open `data/making.js` and add an entry to `artGallery.photos`:
```js
{
  src: 'assets/art/my-new-piece.webp',
  alt: 'Short description of the piece',
  caption: 'Optional caption' // omit if you want no caption
}
```

### Add an Instagram Post
Open `data/making.js` and add the post shortcode (the ID after `/p/` in the Instagram URL) to `channels.makes.posts` or `channels.bakes.posts`:
```js
posts: [
  'NewPostShortcode',
  'DfKXOhCIaWr',
  ...
]
```

### Add a Publication or Talk
Open `data/publications.js` and append an entry to `window.SITE_DATA.publications`:
```js
{
  year: '2026',
  type: 'journal', // 'journal' | 'conference' | 'thesis' | 'talk'
  venue: 'Journal Name (Month Day, 2026)',
  title: 'Paper Title Here',
  accent: 'teal'   // 'teal' | 'blue' | 'gold' | 'muted'
}
```

### Add a Work Experience Role or Fleet Robotics Deliverable
Open `data/experience.js`:
- Add a bullet string to any domain's `items` array under `featuredRole.domains`, or add a new domain object.
- Add a new role object to the top of `priorRoles`.

### Add a Skill Category or Award
- **Skills**: Append an object to `window.SITE_DATA.skills` in `data/skills.js`.
- **Awards**: Append an object to `window.SITE_DATA.awards` in `data/publications.js`.

## Hosting on GitHub Pages (`nickbira.com`)

This project is pre-configured for GitHub Pages with the custom domain **`nickbira.com`**:

- `CNAME` — declares `nickbira.com` as the custom domain.
- `.nojekyll` — disables Jekyll preprocessing so all static files deploy as-is.
- `.github/workflows/static.yml` — automatically deploys the repository root on every push to `main` (and supports manual runs via **Actions → Workflow dispatch**).

### Deployment Steps
1. Push this folder to your repository's `main` branch.
2. In your GitHub repository, open **Settings → Pages**:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Under **Custom domain**, confirm `nickbira.com` is entered and check **Enforce HTTPS** once DNS verification completes.
3. At your domain registrar, ensure your DNS records point to GitHub Pages:
   - **Apex domain (`@` / `nickbira.com`)** — four `A` records:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **Optional `www` subdomain (`www.nickbira.com`)** — `CNAME` record pointing to `<your-github-username>.github.io`.
4. You can also preview locally by opening `index.html` directly in any browser (no local build or server required).
