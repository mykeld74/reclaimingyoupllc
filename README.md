# Reclaiming You, PLLC

Website for Janel Beidel, LCSW — EMDR and trauma-informed therapy in Wheat Ridge, Colorado.

SvelteKit 3 · Svelte 5 (runes) · Drizzle + Postgres · Better Auth · Netlify.

---

## Running it locally

```bash
pnpm install
```

Then set up `.env` (copy `.env.example`):

| Variable             | What it is                                                               |
| -------------------- | ------------------------------------------------------------------------ |
| `DATABASE_URL`       | Postgres connection string. Neon in production; see the warning below.   |
| `ORIGIN`             | Base URL. `http://localhost:5173` in dev, the real domain in production. |
| `BETTER_AUTH_SECRET` | 32+ random characters. Generate with `openssl rand -base64 32`.          |

The app picks its database driver from the URL: anything matching `neon.tech`
uses Neon's HTTP driver (required on Netlify, where a TCP pool can't stay open),
and anything else uses plain node-postgres. So local development needs no cloud
account:

```bash
brew install postgresql@17 && brew services start postgresql@17
createdb reclaimingyou
```

```bash
pnpm exec drizzle-kit push --force
```

```bash
pnpm admin:create
```

```bash
pnpm dev
```

### Commands

| Command                              | What it does                                   |
| ------------------------------------ | ---------------------------------------------- |
| `pnpm dev`                           | Dev server on :5173                            |
| `pnpm build` / `pnpm preview`        | Production build / preview it                  |
| `pnpm check`                         | svelte-check (types + a11y)                    |
| `pnpm lint` / `pnpm format`          | Prettier + ESLint                              |
| `pnpm exec drizzle-kit push --force` | Apply schema changes to the database           |
| `pnpm admin:create [email] [name]`   | Create an admin account, or reset its password |
| `pnpm db:studio`                     | Browse the database in Drizzle Studio          |

---

## The blog

Janel writes at **`/admin`**. There is no public sign-up — `/admin/login` is
only a door for accounts that already exist, created with `pnpm admin:create`.

What the editor does:

- **Rich text**, built on TipTap. Headings, lists, quotes, bold/italic, links
  and images, with ⌘B / ⌘I and ⌘S to save. The editing surface carries the
  same `.rich` class the published post uses, so it isn't a preview of the
  result — it is the result, in the site's own type.
- **Images** by drag, paste, or file picker. They're downscaled to 1600px and
  converted to WebP in the browser before upload, then stored in Postgres and
  served from `/img/[id]` with a one-year immutable cache header. (Netlify
  functions have no persistent disk, which is why they live in the database.)
- **Drafts** stay invisible to the site until published.
- **Scheduling**: set a publish date in the future and the post appears on its
  own when that time arrives, interpreted in `America/Denver`. No cron job —
  the query simply won't return it until then.
- **Unsaved-change warnings** before navigating away or closing the tab.

Posts appear automatically on `/blog`, on the homepage (the three most recent),
in `sitemap.xml`, and in `rss.xml`.

### Body format

Posts are stored as HTML in `post.body`. Markdown is still read correctly on
the way out: `renderBody` in `src/lib/post-body.ts` detects which it's looking
at, so posts written before the editor changed keep rendering, and the admin
load converts them to HTML so they open properly in the editor and are
upgraded on their first save.

Bodies are rendered with `{@html}`. That's safe **because `/admin` has no
public sign-up** — the only people who can write a post are accounts created
from the command line, and TipTap constrains output to its own schema. If
public authorship is ever added, the output needs sanitising first.

#### Retiring the markdown fallback

The markdown path is temporary, but it can't be removed on a schedule — only
once every row is HTML. A post becomes HTML when it's re-saved through the
editor, so opening each existing post and hitting Save is the whole migration.

Check before removing anything:

```bash
psql "$DATABASE_URL" -c "select count(*) from post where body !~ '^\s*<';"
```

While that is above zero, deleting the fallback would render those posts as
raw markdown on the live site. At zero, there's a `TODO` in
`src/lib/post-body.ts` listing exactly what to delete.

TipTap is ~456 KB and loads only on the post editor route. No public page
pulls that chunk; worth re-checking with `pnpm build` if the editor is ever
imported somewhere else.

---

## Structure

```
src/
├── lib/
│   ├── site.ts            ← address, phone, hours, insurance, nav. Edit here.
│   ├── schema.ts          ← JSON-LD for local search
│   ├── post-body.ts       ← body rendering (HTML + legacy markdown), excerpts
│   ├── content/services.ts ← all copy for the three service pages
│   ├── styles/tokens.css  ← the brand kit as CSS variables
│   └── server/
│       ├── auth.ts        ← Better Auth (public sign-up disabled)
│       ├── posts.ts       ← every blog query, all fail-soft
│       └── db/schema.ts   ← post, image + Better Auth tables
└── routes/
    ├── (site)/            ← the public site (header + footer)
    ├── admin/             ← the blog admin (guarded by +layout.server.ts)
    └── img/[id]/          ← uploaded images out of Postgres
```

**Practice details live in one place.** Phone number, address, hours, insurers,
booking links: all in `src/lib/site.ts`. Change them there and they update
across every page, the footer, and the structured data.

**Service page copy lives in `src/lib/content/services.ts`** — all three pages
side by side in one file, so Janel can review the lot without opening markup.

---

## Design

Everything comes from the brand kit, transcribed into `src/lib/styles/tokens.css`:

- **Colors** — the ten-color palette (Pine Ink, Everteal, Spruce, Tidepool,
  Seafoam, Sea Glass, Adobe, Sandstone, Driftwood, Oatmeal). Every text/background
  pairing used is one the brand kit verified against WCAG; the ratios are noted
  in the file next to each semantic role.
- **Type** — Alice for headings (400, line-height 1.2, tracking −0.02em), Work
  Sans for body and UI (17–18px, line-height 1.5, Medium 500 for buttons), both
  self-hosted via Fontsource. The script in the logo is part of the mark only
  and is never used for type.
- **Buttons** follow the brand kit spec: Oatmeal on Tidepool.

- **Widths** — two, by job: `--container` (72rem) for everything, and
  `--container-narrow` (48rem) for long-form reading (blog posts, legal copy).
  `--measure` (74ch) caps individual elements where a short line is wanted,
  such as a hero lead.

**One content edge per page.** Every section uses the same container, so body
copy starts on the same left edge as the hero and ends flush with the hero
image's right edge. Don't stack a `--measure` cap on body copy that already
sits in a container: two caps at once pull the block narrower than its
neighbours and it reads as a misalignment rather than a choice. A hero image
in a grid column should fill that column (`max-width: none` above the
breakpoint) rather than sitting centred inside it, or its right edge lands
short of the content below.

- **Photography** — two genuine photographs of Janel exist, and they're used
  on different pages: `janel-office.jpg` (seated in the Wheat Ridge office) on
  the home page, `janel-blossom.jpg` (outdoors) on About. Both came off the
  Squarespace site; the office one was stored under a `Gemini_Generated_Image`
  filename, but it is a real photograph of her — compared side by side against
  the other portrait to confirm. The service-page images are not of Janel:
  `service-anxiety.jpg` is a Pexels stock photo and `service-trauma.jpg` is an
  AI-generated illustration from the old site.
- **The mark** — `tree-mark.png` is the full-colour version, for light
  surfaces only. Anything on Everteal or Pine Ink (the footer, the admin bar)
  uses `tree-mark-reversed.png`. The brand kit is explicit about this: on a
  dark field the full-colour mark's slate trunk and roots disappear and the
  leaves are left floating. The reversed file is the artwork's alpha channel
  filled with Oatmeal, so every branch and root survives.

Don't add brand colors; compose from the tokens.

### Motion

The header starts tall with a large logo and shrinks once the page scrolls,
with hysteresis so it can't flicker at the threshold. On phones it stays small
at every position — there isn't the vertical room to give away.

Everything else is **native scroll-driven animation** — `animation-timeline`,
no JavaScript and no observers. Two utilities in `app.css`:

- `.reveal` — fades and rises an element as it enters the viewport
- `.reveal-stagger` — the same for direct children, cascading

Both live inside `@supports (animation-timeline: view())` **and**
`@media (prefers-reduced-motion: no-preference)`. There is deliberately no
"start hidden" state outside that block: a fallback that hid content first
would leave it hidden forever in a browser without scroll timelines.

Ranges are expressed in `entry`, not `cover`. A `cover` percentage is a share
of the element's whole journey across the viewport, so it scales with element
height — a tall section would still be half transparent while sitting in plain
view.

Blog posts also get `.read-progress`, a 2px bar driven by `scroll(root block)`.

Navigation between pages cross-fades through the View Transitions API, started
by `onNavigate` in the root layout. It is opacity only — no movement — and the
new page starts at the top.

Note that `scroll-behavior: smooth` is deliberately **not** set on `html`.
SvelteKit resets the scroll position on navigation, and a global smooth
behaviour turns that reset into an animation: leaving a page scrolled a long
way down and clicking a nav link meant watching it scroll back to the top for
about a second, well after the page itself had changed. In-page anchor links
jump instead of gliding, which is the trade. The site header carries
`view-transition-name: site-header` so the browser treats it as the same
element across the navigation — without that it belongs to the root snapshot
and crossfades with itself, which flickers a bar that never changed. Browsers
without the API navigate normally.

Hero portraits drift inside `.parallax-frame`. Two things there are load-bearing:

- The frame uses `overflow: clip`, **not** `hidden`. `hidden` would make the
  frame a scroll container, and the image's `view()` timeline would resolve
  against the frame — where it cannot move — pinning the drift at 50% forever.
- The clipping and radius sit outside the motion guards. They're layout, not
  motion; inside them, a reduced-motion visitor would get square image corners
  over a rounded frame.

Selectors in `app.css` are plain CSS. `:global(...)` is Svelte component
syntax — used in a normal stylesheet it's an invalid selector and the browser
silently drops the whole rule.

### Legal documents

Terms of Use and the Privacy Policy exist as routes _and_ as a modal in the
footer. The copy lives in one component each
(`src/lib/components/legal/*Content.svelte`) so the two can't drift.

The footer links are real `href`s to real pages — they work without
JavaScript, open in a new tab on cmd-click, and stay crawlable. A plain left
click is intercepted to open a native `<dialog>` instead, which brings focus
trapping, Escape-to-close and an inert background for free. The animation uses
`@starting-style` with `transition-behavior: allow-discrete`, so the dialog
animates both in _and_ out rather than vanishing on close.

---

## The site itself

| Page           | URL                                  |
| -------------- | ------------------------------------ |
| Home           | `/`                                  |
| About          | `/about`                             |
| Services index | `/services`                          |
| Anxiety        | `/anxiety-therapy-wheat-ridge-co`    |
| Trauma & EMDR  | `/trauma-therapy-wheat-ridge-co`     |
| PTSD           | `/ptsd-therapy-wheat-ridge-co`       |
| Blog           | `/blog`, `/blog/[slug]`              |
| Publications   | `/publications`                      |
| Contact        | `/contact`                           |
| Legal          | `/privacy-policies`, `/terms-of-use` |

The three service URLs keep the keyword-rich slugs from the Squarespace site,
because those are what search engines have already indexed. Old URLs
(`/home`, `/services-1`, `/cart`) redirect with 308s from `src/hooks.server.ts`.

**The marketing pages never touch the database.** Every blog query goes through
a wrapper in `src/lib/server/posts.ts` that logs failures and returns an empty
result, so a database outage costs you the blog index, not the homepage.

---

## SEO

What's in place, so it doesn't get undone by accident:

- **Nine pages are prerendered** at build time (`+page.ts` with
  `prerender = true`) and served from the CDN. Anything that reads the
  database — the home page and the blog — stays dynamic, because a published
  post has to appear without a rebuild. Time to first byte is a ranking
  signal, and a serverless cold start is the worst thing for it.
- **Titles are capped at 60 characters** in `Seo.svelte`. The practice name is
  appended only when the title doesn't already carry it _and_ there's room;
  a truncated keyword helps nobody.
- **Structured data** is a connected graph, not loose fragments: `WebSite`,
  `MedicalBusiness`/`ProfessionalService` and `Person` site-wide, plus
  `MedicalWebPage` + `BreadcrumbList` per service page, `FAQPage` on the home
  page and `BlogPosting` on posts. Nodes reference each other by `@id`.
- **Local search** gets `openingHoursSpecification`, `geo`, `areaServed` and
  `healthPlanNetworkId` — the fields that drive "open now" and "accepts
  <insurer>" results.
- **Service URLs keep their original keyword slugs** from the Squarespace
  site, and old URLs 308-redirect. Don't rename them.
- **The three service pages cross-link**, so they're read as a group and
  people who land on the wrong one can move sideways.

Worth doing later, but needing Janel's input rather than code: FAQ sections on
each service page (rich results, but the questions and answers are clinical
copy she should write), and more directory profiles to add to `site.profiles`.

## Deploying

Netlify, via `@sveltejs/adapter-netlify`. Set `DATABASE_URL`, `ORIGIN` and
`BETTER_AUTH_SECRET` in the Netlify environment. `ORIGIN` must be the live
domain — Better Auth signs its session cookies against it, so a stale value
means nobody can stay signed in to `/admin`.

### Database status

The Neon database is provisioned and the schema has been pushed to it: the
`post`, `image`, `user`, `session`, `account` and `verification` tables all
exist. The app picks the Neon HTTP driver automatically from the hostname.

No admin account exists yet. Run this once, and the password is typed straight
into the terminal rather than passed as an argument, so it stays out of shell
history:

```bash
pnpm admin:create
```

### ⚠️ `.env` currently points local development at the live database

`DATABASE_URL` in `.env` is the production Neon URL, so `pnpm dev` reads and
writes the same rows the public site serves. Deleting a post while poking
around locally deletes it for real, and there is no undo.

Before Janel has written anything this is harmless. Once she has, pick one:

- **A Neon branch for development** (what Neon is good at). Create a `dev`
  branch in the Neon console — it's a copy-on-write fork of production — and
  put that branch's URL in `.env`. Production keeps its own URL in Netlify.
- **Local Postgres for development.** `brew services start postgresql@17` and
  point `.env` at `postgres://localhost:5432/reclaimingyou`; the driver switch
  handles the rest. Neon then lives only in the Netlify environment.

Either way, `.env` is gitignored, so the production URL is not committed.

### Before launch

- [ ] **Confirm the opening hours.** `site.openingHours` is taken from the
      business hours in Janel's email signature (Wed/Thu 9-6, Fri 9-4, Sat
      9-1), which is the only precise statement of them anywhere. These are
      what Google will show people, so they need checking. Set the array to
      `[]` to publish none rather than publish wrong ones.
- [ ] **Add any directory profiles** to `site.profiles` — Psychology Today,
      Google Business Profile, LinkedIn. Only the Headway profile is listed,
      and these are what tie the various mentions of Janel to one entity.
- [ ] **Claim the Google Business Profile** if it isn't already. For a local
      practice it outweighs everything on this list.
- [ ] **Confirm the insurance list.** The old site disagreed with itself: the
      homepage FAQ listed six payers, the About page four. `site.ts` currently
      uses the longer list, flagged in a comment.
- [ ] **Fill in the arrival details** on `/contact` — parking, entrance, floor.
      There's a `TODO` in the markup; nothing about the building was known when
      this was built, so nothing was invented.
- [ ] **Check the booking links.** The old site used three different Google
      Calendar links; `site.ts` uses one, plus the Headway link for insurance.
- [ ] **Pick a hero image for the PTSD page.** The old site reused the trauma
      page's artwork there; repeating it would undo the point of giving each
      page its own, so that page currently has a text-only hero. There's a note
      in `ptsd-therapy-wheat-ridge-co/+page.svelte`.
- [ ] **Consider more photos of Janel.** Only two exist. More would let the
      Services and Contact pages carry her as well, rather than stock imagery.
- [ ] The foggy-pier image from the old home page was deliberately **not**
      carried over — it appears to be Squarespace stock, whose licence may not
      cover a self-hosted site. Re-license it or choose another if you want it.
- [ ] **Create Janel's admin account** with `pnpm admin:create` against
      whichever database the live site uses.
- [ ] **Re-save the existing markdown post** through the editor to convert it
      to HTML — it's the only one left, and it's what unblocks retiring the
      markdown fallback. See "Retiring the markdown fallback" above.
- [ ] **Separate the development database from the live one** — see the
      warning above. Do this before Janel writes her first post.
- [ ] Point the domain at Netlify and update `ORIGIN`.
- [ ] Submit `sitemap.xml` in Google Search Console.

```

```
