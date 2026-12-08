# Prudhvi Nalla — Portfolio

A responsive, dark-themed developer portfolio built with plain HTML5, CSS3 and JavaScript. No frameworks, no backend, no build step.

## Folder structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── icons/favicon.svg
    ├── images/            <- put profile.jpg here
    └── resume/Nalla_prudhvi_resume.pdf
```

## Personalising

1. **Profile photo** – save a portrait as `assets/images/profile.jpg` (about 840 x 1040 px, under 200 KB works well). It appears in the hero automatically. Until then, the "PN" initials are shown.
2. **Projects** – the first three project cards are shown by default; select **View more projects** to expand the additional card. GitHub buttons are configured in `PROJECT_LINKS` in `script.js`.
3. **Certificate links** – the Schmersal, Apex Planet and ICEI-2026 cards each have a button that opens the corresponding certificate in Google Drive. Update `CERTIFICATE_LINKS` in `script.js` if those links change.

## Run locally in VS Code

1. Open the `portfolio` folder in VS Code (**File > Open Folder**).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**. The site opens at `http://127.0.0.1:5500` and reloads as you edit.

Alternative without an extension: open a terminal in the folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Push to your existing GitHub repository

Repository: `https://github.com/Nallabobby16/<your-repo-name>`

**If the repo is empty or you want these files to replace its contents:**

```bash
cd portfolio
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/Nallabobby16/<your-repo-name>.git
git push -u origin main
```

If the repo already has commits and the push is rejected, either pull first:

```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

or clone the repo, copy these files into the clone, then `git add .`, `git commit` and `git push`.

For later changes: `git add .` then `git commit -m "Update portfolio"` then `git push`.

## Deploy

### Option A: GitHub Pages (free)

1. On GitHub open the repo, then **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Choose branch `main`, folder `/ (root)`, and click **Save**.
4. After a minute your site is live at `https://nallabobby16.github.io/<your-repo-name>/`.
   (If the repo is named `Nallabobby16.github.io`, the URL is `https://nallabobby16.github.io/`.)

### Option B: Vercel (free)

1. Sign in at vercel.com with your GitHub account.
2. Click **Add New > Project** and import your repository.
3. Framework Preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**. You get a `*.vercel.app` URL, and every `git push` redeploys automatically.

## Notes

- The contact form uses `mailto:`, so it opens the visitor's email app with the message pre-filled. No server is required.
- Content comes from your resume. Update `index.html` if your details change.
- Animations respect the visitor's "reduce motion" setting.
