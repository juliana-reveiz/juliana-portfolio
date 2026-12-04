# Juliana Reveiz · Portfolio

Static website: plain HTML, images and videos. No build step, no server code. It works on any free static host.

## Put it online with GitHub Pages (free)

1. Create a free account at github.com if you don't have one.
2. Click **New repository**.
   - Name it `YOURUSERNAME.github.io` (for example `julianareveiz.github.io`) to get the address `https://YOURUSERNAME.github.io`.
   - Any other name also works; the address then becomes `https://YOURUSERNAME.github.io/REPO-NAME/`.
   - Set it to **Public** (Pages is free for public repositories) and click **Create repository**.
3. Upload the files. The site has about 750 files and the GitHub website only takes 100 files per upload, so use **GitHub Desktop** (free, desktop.github.com):
   - In GitHub Desktop: File → Clone repository → pick the new repository → choose a folder on your Mac.
   - Unzip this package and copy everything inside it (including the hidden `.nojekyll` file; press Cmd+Shift+. in Finder to see it) into that folder.
   - Back in GitHub Desktop, type a summary like "First upload", click **Commit to main**, then **Push origin**.
4. On github.com, open the repository → **Settings** → **Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait one or two minutes, refresh that page, and click **Visit site**.

To update the site later, replace the changed files in the same folder, then commit and push again in GitHub Desktop.

## Use your own domain (alreveiz.com), optional

1. In the repository → Settings → Pages → **Custom domain**, type `alreveiz.com` and save. GitHub adds a file called `CNAME`.
2. Where the domain is registered (Wix → Domains → Manage DNS records), set:
   - Four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. Remove any other A records for `@`.
   - One **CNAME** record for `www` pointing to `YOURUSERNAME.github.io`.
3. DNS changes can take up to 24 hours. When the domain works, tick **Enforce HTTPS** on the Pages settings.

## What's inside

- `index.html`: home page. Also `work.html`, `career.html`, `about.html`, `contact.html`, and one page per case study.
- `assets/`: images, videos, fonts and scripts.
- `runtime/`: small scripts some case studies need.
- `.nojekyll`: tells GitHub to serve the files exactly as they are.
