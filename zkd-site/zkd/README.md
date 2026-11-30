# ZKD (Zach King Designs) website

Astro + Tailwind. Static, fast, set up for Netlify.

## Run it on your computer
```
npm install
npm run dev
```
Then open http://localhost:4321

## Put it on Netlify
1. Push this folder to a GitHub repo.
2. In Netlify: Add new site → Import from Git → pick the repo.
3. Netlify reads `netlify.toml` automatically (build: `npm run build`, publish: `dist`). Hit Deploy.
4. Turn on the mockup form (one time):
   - Site configuration → Forms → **Enable form detection**, then redeploy (Deploys → Trigger deploy).
   - The form shows up as **mockup-request** under Forms. Every submission lands there.
   - Forms → Form notifications → **Add notification → Email** so each request hits your inbox.
   - Free plan covers 100 submissions a month.
   - Test it: submit the form on your live site and check the Forms tab.
5. Add your domain under Domain management.

## Where to edit things
| What | File |
|---|---|
| All text, prices, FAQ, email, IG | `src/data/site.ts` |
| Work grid (swap in real pieces) | `work` list in `src/data/site.ts` + images in `public/work/` |
| Colors and fonts | `src/styles/global.css` (the `@theme` block) |
| Each section's layout | `src/components/` (Hero, Work, Services, Process, About, Faq, Contact, Footer) |
| Concept pieces in the work grid | `src/components/samples/` |
| Your domain | `site` in `astro.config.mjs` |

## Before you launch
- [ ] No prices on the site by design. Quote each job after the free mockup.
- [ ] Phone is set to 301-204-6231 in `brand`. Add `email` / `instagram` there when you have them and they show up automatically.
- [ ] Swap concept pieces for your real work: add `image: "/work/file.jpg"` to a work item
- [ ] Update `site` in `astro.config.mjs` to your domain
