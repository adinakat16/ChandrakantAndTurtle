# Chandrakant Halyal — Portfolio Website

A fully static portfolio site for Chandrakant Halyal, artist and turtle conservationist, Panchgani, Maharashtra. Built with plain HTML, CSS, and vanilla JavaScript — no framework, no build step.

---

## Step 1 — Download images (do this once)

Images are not included in the repository. Run this script to pull them from the original source:

```bash
node scripts/download-images.js
```

This downloads all 26 artwork and contextual photos into `assets/images/`. Node.js 14+ is all you need — no npm install.

After running, verify the folder has files:

```bash
ls assets/images/ | wc -l   # should print 26
```

---

## Step 2 — Deploy to GitHub Pages

### Option A — Push directly (simplest)

1. Create a new GitHub repository (public or private).
2. Add all files and the downloaded `assets/images/` folder:
   ```bash
   git init
   git add .
   git commit -m "Initial deploy"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. In the repository on GitHub: **Settings → Pages → Source → Deploy from branch → main → / (root) → Save**.
4. Site goes live at `https://YOUR_USERNAME.github.io/YOUR_REPO/` within a minute or two.

### Option B — Custom domain (chandrakanthalyal.com)

After the site is live on GitHub Pages:

1. Create a file named `CNAME` at the root of the repo containing just the domain:
   ```
   chandrakanthalyal.com
   ```
2. Push the CNAME file.
3. In your domain registrar, add a CNAME DNS record:
   - **Name:** `www`
   - **Value:** `YOUR_USERNAME.github.io`

   And/or an A record pointing to GitHub's IPs:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
4. In GitHub: **Settings → Pages → Custom domain** — enter `chandrakanthalyal.com` and tick **Enforce HTTPS**.

---

## Folder structure

```
/
├── index.html              Home
├── about.html              About / Story
├── gallery.html            Portfolio / Gallery
├── blog.html               Journal listing
├── conservation.html       Conservation page
├── contact.html            Enquiry form
├── post-studio-diary.html  Blog post 1
├── post-process.html       Blog post 2
├── post-exhibition.html    Blog post 3
├── 404.html                Custom not-found page
├── .nojekyll               Prevents Jekyll processing
├── admin.html              → redirects to index (not used)
│
├── css/
│   └── main.css            Design system + all styles
│
├── js/
│   ├── components.js       Nav + footer injection, lazy load
│   ├── artworks-data.js    ★ Edit this to update artworks
│   ├── media-links-data.js ★ Edit this to update press links
│   ├── gallery.js          Gallery filter + artwork modal
│   └── contact.js          URL param pre-fill for contact form
│
├── assets/
│   └── images/             ★ All artwork + contextual photos (26 files)
│       ├── heroSection3-DFAnl0g3.jpg
│       ├── conservation-CIBnNbgY.jpg
│       ├── artist-C21ThuOH.jpg
│       └── IMG_2080-BGzmSoNf.jpg  … (etc.)
│
└── scripts/
    └── download-images.js  One-time image downloader
```

---

## How to update content

### Add or edit an artwork

Open `js/artworks-data.js` and add/edit an entry in the `ARTWORKS` array:

```js
{ id: 22,
  title: 'New Painting Title',
  medium: 'Oil colour',           // Oil colour | Watercolour | Sculpture
  availability: 'available',      // available | sold | not-for-sale | '' (no badge)
  image: 'assets/images/my-new-image.jpg',
  alt: 'New Painting Title — oil colour painting by Chandrakant Halyal',
  description: 'A few sentences about this work.' },
```

Place the image file in `assets/images/`, then commit and push. GitHub Pages redeploys automatically.

### Add or edit a media / press link

Open `js/media-links-data.js` and add/edit an entry in the `LINKS` array:

```js
{ id: 16, title: 'New press feature', category: 'Press',
  platform: 'Instagram', url: 'https://www.instagram.com/p/…' },
```

### Update the contact form

The form uses [Formspree](https://formspree.io) for email delivery — no backend needed.

1. Sign up at formspree.io and create a form.
2. In `contact.html`, replace `YOUR_FORM_ID`:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

---

## Before going live — checklist

- [ ] `node scripts/download-images.js` ran successfully (26 images in `assets/images/`)
- [ ] Replace `YOUR_FORM_ID` in `contact.html` with real Formspree ID
- [ ] Replace `https://chandrakanthalyal.com` in all `og:url` and `og:image` meta tags if using a different domain
- [ ] Replace `https://chandrakanthalyal.com` in the JSON-LD schema `url` field on each page
- [ ] Add `CNAME` file if using a custom domain
- [ ] Confirm GitHub Pages is set to deploy from `main` branch, root `/`

---

## What changed for GitHub Pages compatibility

| Change | Reason |
|---|---|
| Images moved to `assets/images/` | No external Vercel dependency |
| All image paths converted to relative | Works at any subdirectory URL |
| `artworks-data.js` made purely static | No localStorage; changes committed to repo are visible to all visitors |
| `media-links-data.js` made purely static | Same reason |
| `admin.html` replaced with redirect | No auth flows in static deployment |
| `.nojekyll` added | Prevents GitHub's Jekyll from reprocessing the site |
| `404.html` added | Branded not-found page for broken links |
| `og:image` kept as absolute URLs | Required by Twitter/Facebook for card previews |
