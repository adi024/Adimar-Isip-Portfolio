# Adimar Isip: portfolio

Portfolio site for an AI Automation & Web Specialist (n8n backend workflows, Next.js, design and motion graphics).
Next.js 15 (App Router), TypeScript, Tailwind CSS 4 and Lucide icons. Deployed on Vercel from this repository:
every push to `main` redeploys the live site.

## Run it on your computer

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # check code style
npm run typecheck  # check types
npm run build      # production build (run this before pushing)
```

## Where everything lives

| To change                                              | Edit                   |
| ------------------------------------------------------ | ---------------------- |
| Name, title, headline, intro, email, LinkedIn, WhatsApp, photo, availability | `lib/site-config.ts` |
| Page title and description for Google                  | `lib/site-config.ts` (`siteMeta`) |
| Projects, workflow diagrams, statuses, links, screenshots | `data/projects.ts`  |
| "Next builds" ideas                                    | `data/projects.ts` (`nextBuilds`) |
| Services                                               | `data/services.ts`     |
| Tools and technologies                                 | `data/tools.ts`        |
| Tool logos                                             | `public/logos/` (see the README there) |
| Graphic design gallery                                 | `data/designs.ts` + images in `public/designs/` |
| Motion graphics (films)                                | `data/films.ts` + films, previews and pictures in `public/films/` |
| Colours (graphite, ivory, gold) and fonts             | `app/globals.css`, `app/layout.tsx` |

Empty values (or values starting with `REPLACE_`) are hidden instead of showing broken links.

## Add a new project

1. Open `data/projects.ts` and copy an existing project object.
2. Give it a new, unique `slug` (this becomes `/projects/your-slug`).
3. Fill in the text fields. Set `status` honestly:
   - `live`: running for real and verified
   - `paused`: ran and verified, but the n8n server is off (set `n8nOnline` in `data/projects.ts` to bring back `live`)
   - `tested`: built and test-run, not switched on
   - `built`: built but not re-checked on your current setup
   - `concept`: not built yet (or add it to `nextBuilds` instead)
4. For an automation, describe the workflow in `flow`: a list of stages, left to right. One node per stage is a
   single step; several nodes in a stage are a split (give each a `branch` label like `"Spam"`) or several tools.
   Node `kind` sets the colour: `trigger`, `app`, `ai`, `logic`, `human`, `output`.
5. For a website, add a screenshot (see below) and the live link in `links`.

The project card, its detail page, the sitemap and the "Next project" link all update automatically.

**Never put credentials, webhook URLs, Telegram chat IDs, private sheet links or API keys in these files.**
They are published to everyone.

## Add website screenshots

Take a screenshot of the site's homepage at 1440 × 900 (or larger in the same shape, such as 2160 × 1350), save it as a
JPG and put it at the path in that project's `screenshot.src`, with its size in `width` and `height`. More screenshots go in
`gallery`:

- `public/screenshots/brightkey-properties.jpg`
- `public/screenshots/sample-furniture-assembly.jpg`

Until a file exists, the site shows a styled preview card instead of a broken image.

## Add graphic design work

1. Export the design (JPG or PNG, about 1080–1600 px wide) and put it in `public/designs/`.
2. Add an entry to `data/designs.ts` with the file path, title, type, a one-paragraph description,
   alt text describing what the image shows, and the image width and height in pixels.

## Update your CV

Replace `public/Adimar-Isip-CV.pdf` with the new PDF, keeping the same file name. If the number of pages changes, update
"PDF, 2 pages" in `components/Contact.tsx`. To hide every CV link, set `cvPath` to `""` in `lib/site-config.ts`.

## Contact form

The form posts to `app/api/contact/route.ts`, which validates the input, blocks bots (hidden field, too-fast
submissions, rate limit) and forwards the message to an n8n webhook.

It needs two environment variables in Vercel (Project → Settings → Environment Variables → Production):

| Name                     | Value                                                   |
| ------------------------ | ------------------------------------------------------- |
| `CONTACT_WEBHOOK_URL`    | The **production** URL of your n8n contact webhook       |
| `CONTACT_WEBHOOK_SECRET` | A long random string. n8n must check it in the `x-webhook-secret` header |

### Backup when n8n is off (optional)

Add `RESEND_API_KEY` in the same place. If n8n can't be reached or doesn't accept a message, the site emails the
inquiry to `email` in `lib/site-config.ts` through [Resend](https://resend.com). Create the Resend account with that
same email address: without a verified domain, Resend only delivers to the account owner. Backup messages are not
scored or saved to the Google Sheet.

With neither n8n nor the backup set, the form doesn't pretend to send: it tells the visitor and offers a pre-filled
email instead. After adding or changing any of these, redeploy.

## Deploy

Push to `main` on GitHub. Vercel builds and deploys automatically. Check the deployment in the Vercel
dashboard; if a build fails, run `npm run build` locally to see the same error.
