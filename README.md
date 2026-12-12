# Devilian'z Gaming Zone

A responsive, single-page gaming-zone website built with plain HTML, CSS, and vanilla JavaScript. No build step or framework is required. The supplied `image.png` is used as the brand mark.

## Run locally

Open `index.html` in a modern browser. For local testing with a web server, run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. The static files can also be deployed as-is to GitHub Pages or Netlify.

## Before publishing

Search the project for `TODO:` and replace each placeholder with verified venue information:

- Confirm pricing in `js/main.js`. The booking estimate uses the sample hourly rates there.
- Confirm hardware specifications and game/platform availability in `index.html` and `js/main.js`.
- Add the exact address and update the Karachi map embed in `index.html`.
- Replace the upcoming event dates, format, age policy, payment methods, and group-room details.
- Replace sample testimonials and leaderboard data with approved information.
- Add approved venue photographs to `assets/images/` and replace the gradient gallery placeholders in `index.html` / `css/style.css`.
- Verify the “Karachi's first” marketing claim before keeping it live.

Use the real brand asset at `image.png`. Do not replace it with third-party game artwork or logos without permission.

## Deploy free

**GitHub Pages:** Create a repository, upload the site files to its root, then enable Pages in the repository settings and choose the desired branch.

**Netlify:** Create a new site from the project folder (or connect its Git repository). Publish the project root; no build command or output directory is needed.

The site loads Google Fonts and the map embed remotely. The rest of the site is static and has no runtime package dependencies.
