# Ash Lab website

Static site (plain HTML/CSS/JS, no build step) for GitHub Pages.

```
index.html          single scrolling page: Home, Research, People, Publications, News
projects/           one page per research project (linked from the Research cards)
accessibility.html  accessibility page (required by UCSF policy)
assets/style.css    all styling; colors live in :root at the top
assets/main.js      footer year + active-tab highlighting
assets/fonts/       Staatliches (title, tabs) + Libre Franklin (everything else), OFL licensed
images/             photos (placeholders for now)
```

## Editing
- **Person photo:** drop a square image in `images/` (e.g. `ryan-ash.jpg`, ~400×400) and change that person's `src`.
- **News post / project:** copy one `<li class="card">` block in `index.html`, newest first.
- **Publication:** add an `<li>` to `<ol class="pubs">`; numbering is automatic.
- Fill in `CONTACT_EMAIL@ucsf.edu` (index.html footer and accessibility.html).
- Replace the text "UCSF | Ash Lab" lock-up with the official UCSF logo lock-up (request from UCSF Brand; don't make a custom logo).

## Deploy to GitHub Pages
1. Create a repo (e.g. `ashlab-ucsf/ashlab.github.io` or `ashlab-website`) and push these files to `main`.
2. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Site appears at `https://<owner>.github.io/<repo>/`.

## Custom domain (ashlab.ucsf.edu)
1. Confirm with UCSF IT that an official `ucsf.edu` site may be hosted on GitHub Pages.
2. Verify the domain in GitHub first (account/org Settings → Pages → Verified domains) to prevent subdomain takeover.
3. Ask UCSF IT to change the DNS record for `ashlab.ucsf.edu` to a CNAME pointing to `<owner>.github.io`.
4. Add a `CNAME` file containing `ashlab.ucsf.edu` to the repo root, set the custom domain in Settings → Pages, and tick *Enforce HTTPS*.
5. Make sure the site is on the UCSF A-Z Websites List.
