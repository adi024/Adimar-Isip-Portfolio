# AI Automation Portfolio

A single-page portfolio for an aspiring AI Automation Specialist (n8n workflow automation).
Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Lucide icons. No database, no
API keys, no environment variables required.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
npm run build      # production build
npm run start      # serve the production build
```

## Personalise it

| What                                   | File                                          |
| -------------------------------------- | --------------------------------------------- |
| Name, monogram, email, LinkedIn, WhatsApp number, availability message, profile photo | `lib/site-config.ts` |
| Page title and meta description        | `lib/site-config.ts` (`siteMeta`)             |
| Projects, status, screenshots, links   | `data/projects.ts`                            |
| Skills and levels                      | `data/skills.ts`                              |
| Services                               | `data/services.ts`                            |
| "How I Work" steps                     | `data/process.ts`                             |
| Learning focus areas                   | `data/learning.ts`                            |
| Colours and motion                     | `app/globals.css`                             |

Values starting with `REPLACE_` are treated as "not set". Their buttons show as disabled (and
are hidden in the footer) instead of becoming broken links. The email button becomes a real
`mailto:` link as soon as you enter a valid address.

### Add your photo
Put the image in `public/` (for example `public/profile.jpg`) and set `profileImage` in
`lib/site-config.ts`.

### Update a project honestly
1. Build the workflow in n8n.
2. In `data/projects.ts`, change `status` to `"in-development"` or `"completed-demo"`.
3. Add `evidence`: a screenshot saved in `public/projects/`, implementation notes, and a demo or
   notes link. Never add a link or screenshot that does not exist.
4. Skill labels in `data/skills.ts` automatically become "Applied in Demo Projects" for skills linked
   to a project that is `"completed-demo"`.

### Add a new project
Copy an object in `data/projects.ts`, give it a unique `slug`, and edit it. The grid and the
detail panel pick it up automatically.

## Deploy to Vercel through GitHub

1. Create an empty repository on GitHub.
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. Go to <https://vercel.com/new>, sign in with GitHub, and import the repository.
4. Keep the detected settings (Framework Preset: Next.js). No environment variables are needed.
5. Click **Deploy**. Every push to `main` redeploys automatically.
6. Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) in the Vercel
   project settings so social preview links use your final domain.

## Notes
- The contact section uses a direct email button. There is deliberately no contact form, because a
  form needs a real backend or a form service to work.
- Animations respect `prefers-reduced-motion`.
