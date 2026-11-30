# Amal & Mrudula — Wedding Invitation

A digital wedding invitation for **Sunday, 13 December 2026**, built with Next.js.
It's a static site with no backend or database, so it's free to host on Vercel.

## What's inside

| Path | What it is |
| --- | --- |
| `lib/wedding.js` | **Every detail shown on the site**: names, families, date, muhurtham, venue, map link. Edit this file to change content. |
| `app/page.jsx` | Layout of the invitation sections |
| `app/globals.css` | All styling (colours are defined at the top) |
| `components/` | Cover and opening animation, countdown, music button, ornaments |
| `app/amal-mrudula-wedding.ics/` | Generates the "Add to Calendar" file |
| `public/og-image.jpg` | The preview image WhatsApp shows (1200×630) |
| `scripts/og-image.html` | Source design of that preview image |
| `public/audio/` | Optional background music (see the README there) |

## Run it on your computer (optional)

Requires Node.js 20.9 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # open http://localhost:3000
```

## Deploy to Vercel

1. **Put the project on GitHub.** Create a new *private* repository at
   https://github.com/new, then from this folder:
   ```bash
   git init
   git add .
   git commit -m "Wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. **Import into Vercel.** Sign in at https://vercel.com with GitHub, click
   **Add New… → Project**, choose the repository and click **Deploy**. No
   settings need changing; Vercel detects Next.js automatically.
3. **Get the public URL.** When the build finishes (about a minute), Vercel
   shows a link like `https://amal-mrudula-wedding.vercel.app`. You can rename
   it under **Project → Settings → Domains** (for example
   `amal-weds-mrudula.vercel.app`) or attach your own domain there.

   The preview image link is filled in automatically from that production URL.
   If you add a custom domain, also set **Settings → Environment Variables →**
   `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` and redeploy.

## Test the WhatsApp preview

1. Open `https://<your-site>/og-image.jpg` in a browser. The image should load.
2. Paste the site link into https://www.opengraph.xyz (or the Facebook Sharing
   Debugger, https://developers.facebook.com/tools/debug/) to see the
   title, description and image.
3. Send the link to yourself on WhatsApp. Wait for the preview card to appear
   before pressing send.

WhatsApp caches previews. If you change the image later, rename the file
(e.g. `og-image-v2.jpg`) and update `url: '/og-image.jpg'` in `app/layout.jsx`,
or share the link with `?v=2` at the end so WhatsApp fetches it fresh.

## Updating details later

1. Edit `lib/wedding.js` (or any other file).
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update details"
   git push
   ```
3. Vercel redeploys automatically within a minute. The link stays the same.

If you change the names or date, also update the text in
`scripts/og-image.html` and run `sh scripts/generate-og.sh` (macOS with
Google Chrome) to regenerate the preview image.

## Background music

See `public/audio/README.md`. In short: add a licensed or royalty-free
`wedding-music.mp3` to `public/audio/`, then push. Without a file, a softly
generated tanpura drone plays after the guest taps "Open Invitation".
Music never autoplays, and the round button at the bottom right pauses it.
