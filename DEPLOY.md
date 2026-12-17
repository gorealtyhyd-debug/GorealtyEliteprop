# Putting the site on Hostinger

The site is published as plain files, so it works on any Hostinger plan, including shared web hosting with no Node.js.

## 1. Build

In the `gorealty-next` folder:

```powershell
npm run build:static
```

This makes two things:

- `dist/`: the whole website as plain files.
- `gorealty-dist.zip`: the same files in one zip, which is easier to upload.

The build leaves out the brochure tools (review screen, tracer, 3D maker), because they only work on this computer.

## 2. Upload

1. In Hostinger's hPanel, open **Websites → Manage → File Manager**, then open `public_html`.
2. Delete what is already there, such as Hostinger's `default.php` or an older version of the site.
3. Upload `gorealty-dist.zip` into `public_html`.
4. Right-click the zip, choose **Extract**, and extract it into `public_html` itself, not into a new folder.
   `index.html` must end up directly inside `public_html`.
5. Delete the zip.

If the File Manager refuses a file that large, upload the contents of `dist/` with FTP (for example FileZilla) instead.
Hostinger shows the FTP details under **Files → FTP Accounts**. Make sure the hidden `.htaccess` files are uploaded too.

## 3. Turn on HTTPS

In hPanel, open **Security → SSL**, install the free SSL certificate if it isn't there yet, then turn on **Force HTTPS**.

## What the `.htaccess` file does

`scripts/build-static.mjs` writes it on every build, so edit the script, not the file.

- **Clean addresses:** `/about` serves `about.html`, and `/about/` redirects to `/about`.
- **Old addresses:** links to the old static site, like `cinq-by-raghava.html` or `apartments.html?q=3 bhk`, redirect permanently to the new ones.
- **Missing pages:** addresses that don't exist show the site's 404 page with a real 404 status.
- **Caching:** pictures and films are cached for 30 days, and the site's script and style files for a year.
  Those files get new names whenever they change, so visitors always get updates.

## After a change

Whenever pages change, or a new brochure project is built with the brochure kit:

1. Run `npm run build:static` again.
2. Upload the new zip the same way, replacing everything in `public_html`.

## Two ways to build

| Command | What it is for |
|---|---|
| `npm run dev` | Working on the site on this computer, at http://localhost:3000. The brochure tools work here. |
| `npm run build:static` | The files for Hostinger. |
| `npm run build` then `npm start` | Only for a host that runs Node.js, such as a VPS. |

Files ending in `.live.js` (the brochure tool routes and one project-page setting) are left out of the static build on purpose.
