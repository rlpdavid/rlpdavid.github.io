# The Island Monkeys – Website

Company website and blog for **The Island Monkeys**, a web design, SEO and digital marketing agency
in Dumaguete City, Philippines, serving businesses across the Visayas.

- **Live site:** https://theislandmonkeys.com
- **Built with:** [Hugo](https://gohugo.io) 0.167.0 extended. No theme: every template, style and script is in this repo.
- **Hosted on:** GitHub Pages, from the repo `rlpdavid/rlpdavid.github.io`
- **Edited on:** a Proxmox LXC container (`hugo-local`, 192.168.1.45) in `/var/www/islandmonkeys`

---

## Contents

1. [How it works](#how-it-works)
2. [Project structure](#project-structure)
3. [Editing the home page](#editing-the-home-page)
4. [Site-wide settings](#site-wide-settings)
5. [Blog](#blog)
6. [Images](#images)
7. [Changing the look](#changing-the-look)
8. [SEO](#seo)
9. [Preview locally](#preview-locally)
10. [Publishing (going live)](#publishing-going-live)
11. [Editing with VS Code](#editing-with-vs-code)
12. [Server notes](#server-notes)
13. [Troubleshooting](#troubleshooting)

---

## How it works

```
Edit files  ──►  Preview locally (hugo server)  ──►  git push to main  ──►  GitHub Actions builds  ──►  Live on theislandmonkeys.com
```

- The site is a set of text files (Markdown, TOML config, HTML templates, CSS). Hugo turns them into a static site.
- **Every push to the `main` branch goes live automatically** through `.github/workflows/deploy.yml`.
  Always check the local preview before pushing.

---

## Project structure

```
assets/
├── css/              styles, combined into one file in this order:
│                     tokens (colours, spacing) · base · layout · components · home · blog · prose · chroma
├── js/               menu.js (mobile menu) · toc.js (blog "On this page" highlight) · carousel.js (mobile carousels)
├── icons/            UI icons (SVG); icons/brands/ = technology logos for the home page (see its README.txt)
└── img/              home page images (hero, industries, customers/, logos, favicon)
config/_default/
├── hugo.toml         site settings, taxonomies, sitemap, Google Analytics ID
├── params.toml       contact details, call-to-action text, footer, blog options, local SEO
├── menus.en.toml     header menu
└── languages.en.toml site title, locale
content/
├── _index.md         ALL home page text (front matter, one block per section)
└── blog/             blog list page (_index.md) + one folder per post
layouts/
├── baseof.html       page shell (head, header, main, footer)
├── home.html         home page: hero + About (first screen), then the sections in order
├── page.html         blog post
├── section.html      blog list · taxonomy.html / term.html = category & tag pages
├── _partials/        header, footer, head (meta/CSS/JS), schema, cards, home/ = one file per home section
└── _shortcodes/      lead, alert, figure, faq, icon, … (used inside posts)
static/               fonts, CNAME (custom domain), favicons
```

---

## Editing the home page

All home page text lives in the front matter of **`content/_index.md`**, one block per section:
`hero`, `about`, `philosophy`, `services`, `industries`, `customers`, `whyUs`, `technology`, `blog`.
Each block has comments explaining its fields. Text fields accept Markdown (`**bold**`, `[links](/blog/)`).

- **Hide a section:** add `hidden: true` under it.
- **Order of sections:** `layouts/home.html`.
- **First screen:** the hero and About together fill the first screen on laptops and desktops
  (About sits just above the bottom edge). On phones the hero image is hidden so About is reached quickly.
- **Industries:** `image` + `imageAlt` per industry. Images show in greyscale and turn to colour on hover.
- **Customers:** `name`, `industry`, `url`, `image` (a homepage screenshot in `assets/img/customers/`) and
  optional `anchor` (which part of the screenshot to keep, default `Top`).
- **Technology:** each item is `name` + optional `logo` (a file name in `assets/icons/brands/`, without extension).
  SVG logos take the site colour automatically; PNG/JPG/WebP logos are greyed and turn to colour on hover.
  Items without a logo show their name as text. The strip scrolls automatically (it stays still for visitors
  whose device has "reduce motion" turned on).
- **From the Blog:** shows the newest posts automatically (`count`, default 3).
- **On phones** the Customers and From the Blog sections become swipeable carousels with dots.

---

## Site-wide settings

In `config/_default/params.toml`:

| Setting | Used for |
|---|---|
| `[contact]` email, phone, whatsapp | Footer icon links (mailto / tel / wa.me), the CTA button, and the LocalBusiness schema. The numbers are not shown as text anywhere |
| `[cta]` | The closing "See how we can help you" band on every page |
| `[footer] services` | Services list in the footer |
| `[article]` | Blog post options: contents box (`tocMinSections`), related posts, share links |
| `[seo]` | Address, areas served and services in the LocalBusiness schema |
| `[verification] google` | Google Search Console HTML-tag verification code |

Header menu: `config/_default/menus.en.toml`. Site title: `config/_default/languages.en.toml`.

---

## Blog

The blog is at `/blog/`. Posts are folders:

```
content/blog/
├── _index.md               the Blog page itself (title, intro)
└── my-post-slug/           one folder = one post; the folder name is the URL (/blog/my-post-slug/)
    ├── index.md            the post text + settings at the top
    └── my-image.jpg        images used by the post
```

`demo-post` is a **template** with `draft: true`: it only shows in the local preview (`hugo server -D`)
and is never published. Keep it for copying.

### Adding a post

1. Copy `content/blog/demo-post/` to `content/blog/<your-post-slug>/` (lowercase, hyphens).
2. In `index.md`, set `title`, `date`, `summary`, `description`, `categories`, `tags`, and `draft: false`.
3. Header image: set `featureimage: "name.jpg"`, `images: ["name.jpg"]` (social-share image) and
   `featureimagealt` (one sentence describing what the image shows; used on the post and on blog cards).
   Optional `featureimagecaption` shows under the header image. Recommended size 1200x630 or larger.
4. Write the article in Markdown. Images inside the article: `{{</* figure src="file.jpg" alt="…" caption="…" */>}}`.
5. Check it in the local preview, then push.

### On a post

- **"On this page"** contents list appears when a post has 4 or more `##` sections. On wide screens it is a
  sticky column to the right of the article and highlights the section being read; on smaller screens it is a
  collapsible box above the article.
- **Related posts** (by shared tags/categories) and share links appear at the end.
- **Shortcodes:** `lead` (intro paragraph), `alert` (tip box), `figure`, `faq`, `icon`.

### Categories and tags

- **Category** = the main topic, one per post. **Tags** = specific keywords, 2-5 per post.
- They are free text; a new name creates its own page (`/categories/<name>/`, `/tags/<name>/`).
  Use the same spelling every time. These pages are live but left out of the sitemap.

### SEO fields for posts

See `content/blog/website-fake-pages-overnight/index.md` for a full example.

| Front matter | Effect |
|---|---|
| `seo_title` | Replaces the browser/Google title (otherwise "Title · The Island Monkeys"). Keep it ≤ 60 characters |
| `summary` | Meta description (Google snippet) and blog card text. Aim for 140–155 characters |
| `description` | Intro line under the post title; also the meta description when there is no `summary` |
| `keywords`, `about`, `breadcrumb` | Go into the post's schema.org graph |
| `faq` (question/answer list) | FAQPage schema; show it on the page with `{{</* faq */>}}` (schema must match visible content) |
| `focus_keyphrase`, `keyphrase_synonyms` | Notes only, not output |

The author is not shown anywhere.

---

## Images

Hugo resizes and converts images to WebP at build time, so upload good-quality originals and never
pre-shrink them.

| Image | Recommended original |
|---|---|
| Hero (`assets/img/hero.jpg`) | At least 1600 px wide, JPG. Never cropped; served at 800/1200/1600 px |
| Industries | About 1900 px wide, wide strip, JPG |
| Customers screenshots | At least 1600 px wide, top of the homepage visible |
| Blog header image | 1200x630 or larger, JPG |
| Technology logos | SVG preferred; otherwise a square PNG/WebP at least 128 px tall |

Every meaningful image needs alt text: `imageAlt` (home page), `featureimagealt` (post header) or
`alt="…"` in `figure`. Use `alt=""` only for purely decorative images.

---

## Changing the look

- **Colours, spacing, fonts:** `assets/css/tokens.css`. The palette is five greens
  (`--green-50` … `--green-900`) plus white; all other colours refer to these.
- **Home page sections:** `assets/css/home.css`. **Blog:** `assets/css/blog.css`. **Article text:** `assets/css/prose.css`.
- **Font:** Inter, self-hosted in `static/fonts/`.
- There is no dark mode.

---

## SEO

- **Titles:** home page `seoTitle` in `content/_index.md` (also used as the social-share title);
  posts `seo_title`.
- **Structured data:** Organization/WebSite on every page, LocalBusiness on the home page,
  BlogPosting graph on posts (`layouts/_partials/schema.html`, `blog-schema.html`, `local-business.html`).
- **Sitemap:** `/sitemap.xml` lists the home page, the blog page and the posts only.
- **Google Analytics 4:** only included in production builds (ID in `hugo.toml`).

---

## Preview locally

On the server, in `/var/www/islandmonkeys`:

```bash
hugo server --bind 0.0.0.0
```

Open **http://192.168.1.45:1313/** (or the Tailscale address http://100.76.139.98:1313/). The page
reloads every time you save a file. Stop the server with `Ctrl+C`. Add `-D` to also show drafts.

To do a full production build and check it for errors:

```bash
hugo --gc --minify
```

---

## Publishing (going live)

> ⚠️ Pushing to `main` publishes to the live site within a couple of minutes. Check the local
> preview first.

```bash
cd /var/www/islandmonkeys
git add -A
git commit -m "Describe what changed"
git push origin main
```

Then watch the build under **GitHub → repo → Actions**. When it shows green, the site is live.

**GitHub Pages / domain setup (already done):** repo **Settings → Pages** uses Source = **GitHub Actions** and
custom domain `theislandmonkeys.com` (kept by `static/CNAME`). DNS points the apex at the GitHub Pages
A records and `www` at `rlpdavid.github.io`.

---

## Editing with VS Code

1. Install the **Remote - SSH** extension on your computer.
2. Press F1, choose **Remote-SSH: Connect to Host**, and enter `root@192.168.1.45`.
3. Open the folder `/var/www/islandmonkeys`.
4. In VS Code's terminal, run `hugo server --bind 0.0.0.0` and preview at http://192.168.1.45:1313/.

Avoid VS Code's Git **Sync/Push** buttons unless you mean to publish, because a push goes live.

---

## Server notes

- **Container:** Proxmox LXC 109, Debian 12, Intel N100.
- **No Go, ImageMagick or Python imaging libraries are installed.** Hugo does all image processing.
- **History:** the site started on the HugoBlox "Landing Page" starter, moved to the Blowfish theme (v1),
  and was rebuilt without a theme (v2, December 2026) with the same page URLs.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Build hangs with no output | Another `hugo server` holds the build lock. Stop it, or build with `hugo --noBuildLock` |
| Preview shows "Hugo Server: Error" after a save | Read the error; fix the file. If it persists after fixing, restart `hugo server` |
| Custom domain lost after deploy | Check that `static/CNAME` still contains `theislandmonkeys.com` |
| Port 1313 already in use | Another `hugo server` is running. Stop it, or use `hugo server --bind 0.0.0.0 -p 1314` |
| Page changes don't appear | Hard-refresh the browser (Ctrl+F5). If that doesn't help, restart `hugo server` |
| Logo strip doesn't move | The device has "reduce motion" turned on; this is intentional |
