# Whiskers & Wags Pet Resort

A homely boarding and daycare website for dogs and cats, built from the Jamstacks Next.js starter.
It is a **sample for the Jamstacks gallery** (`next-pet-boarding`): the business, people, address,
phone, prices and guest book notes are fictitious. The design concept is a country guesthouse: suites
are brass key fobs on a wooden key rack, the daily routine is a handwritten guest register, and the
house is drawn at dusk under the Flatirons. It is a static Next.js export with no server or database,
and no application code depends on the starter or portal repositories.

## Preview locally

Requires Node 24 or later and npm.

```sh
npm ci
npm run build && npm start     # static export served at http://localhost:3000/
npm run dev                    # development server
```

The planning brief lives in `plan/PLAN.md` during the initial build. After reviewing the finished site,
run `/cleanup-plan` or delete `plan/` and `.claude/skills/` by hand.

## Pages

| Route | Nav label | Purpose |
| --- | --- | --- |
| `/` | (wordmark) | Porch hero, two ways to stay, featured key rack, day teaser, first-stay steps, yard cam, guest book, address and hours; LocalBusiness JSON-LD |
| `/suites/` | Suites & daycare | All suites as key fobs with a Dogs/Cats filter, room cards, what every stay includes, daycare passes, room-service extras |
| `/day/` | A day here | The daily schedule as a guest register with a Dogs/Cats filter and a "happening now" marker, quiet hour, overnight checks |
| `/requirements/` | Before you stay | Vaccinations by species, house rules, packing list, check-in times, yard cam policy |
| `/contact/` | Contact | Hosted enquiry form when configured, otherwise an email fallback; email always visible, plus phone, address and hours when supplied |
| `/404.html` | | "This room's empty" with key-fob links home |

## Make it yours

Page copy (headings, introductions, calls to action) is written directly in each route's `page.tsx`,
in the order visitors see it, as children of named components such as
`<Hero.Heading>A home from home for dogs and cats.</Hero.Heading>`. The backing components in
`components/` own the markup, styles and behaviour. Values the site reads programmatically live in
typed files in `content/`, each documented field by field.

| File | Owns | Most frequent edits |
| --- | --- | --- |
| `content/business.ts` | Homepage headline and introduction, email, phone, address, directions, front desk hours (`deskHours`), Contact copy and "useful to include" tips | Phone, address and hours |
| `content/suites.ts` | Suites: `id`, room `number`, `name`, `species`, `sizeFeet`, `bestFor`, `features`, `nightlyUsd`, `extraPetUsd`, `maxPets`, `availability`, `featured`, `fob` colour | `nightlyUsd`, `availability`, `featured` |
| `content/daycare.ts` | Daycare passes (`priceUsd`, `unit`, `note`, card `days`) and daycare hours | Prices |
| `content/extras.ts` | Room-service add-ons and prices | Prices |
| `content/schedule.ts` | The daily routine (`time` HH:MM, `title`, `description`, `for`, `icon`, `teaser`) and the overnight check times | Times and descriptions |
| `content/requirements.ts` | Vaccinations by species (required or recommended), house rules, records notice, packing list | Vaccination timing, rules |
| `content/webcam.ts` | Yard cam `available`, `hours`, `hoursSummary`, location and privacy notes | `available`, hours |
| `content/guestbook.ts` | Guest book notes on Home (sample quotes; replace with real, permitted ones) | Quotes |
| `app/page.tsx`, `app/<route>/page.tsx` | Page composition, copy and metadata | Headings and introductions |
| `components/site-header.tsx` | Navigation labels (`NAV`), wordmark, header actions | Nav labels |
| `app/tailwind.input.css` | Colour tokens (light, automatic dark, explicit dark), fonts, textures, fob swing, print styles | |
| `components/art/` | Bespoke inline SVG artwork: key fobs and rack, quilt pieces, clock faces, vignettes, icons, 404 room; the yard cam window and daycare lead wrap the painted `public/yard-cam.jpg` and `public/daycare-lead.jpg` | |
| `lib/structured-data.ts` | LocalBusiness schema derived from content | |
| `app/sitemap.ts` | Public routes; update when adding a page | |
| `site.config.json` | Public name, description, domain, time zone and Jamstacks integration only | |

Common edits:

- **Change a suite's price or availability.** In `content/suites.ts`, set `nightlyUsd: 78` or
  `availability: 'waitlist'` on the suite. The fob on Home and `/suites/`, the room card, the
  "from $38 a night" note (lowest price among suites that are not closed) and the structured data all
  update on the next build. `availability` is `'taking-enquiries'`, `'waitlist'` or `'closed'`
  ("Resting this season"); closed suites hang turned on the rack and are left out of the schema offers.
- **Change opening hours.** Edit `frontDesk` in `content/business.ts` (seven same-day records).
  The header status, footer, hours plaques and schema follow.
- **Pause the yard cam.** Set `available: false` in `content/webcam.ts`. The site then says the cam is
  resting and shows no live status. Never put the feed link in content; a test rejects it.
- **Move a routine entry.** Edit its `time` in `content/schedule.ts` and keep the list in time order.

Run `npm test` after editing content. Validation failures name the collection and item to fix, for
example `suites "hearth-suite": nightlyUsd must be a positive whole number of dollars`, and the build
runs the same checks. Set the name, search description and time zone in `site.config.json`.
The homepage headline and introduction, public contact details and front desk hours are in
`content/business.ts`. Leave the phone, postal address or desk schedule empty to hide it. Leave the
time zone empty to omit live status text and keep any posted hours visible.
Do not add business content to `site.config.json`: the Jamstacks provisioner replaces that file wholesale.

## Appearance

- **Fonts** (self-hosted npm packages, all SIL Open Font License 1.1): Corben (`@fontsource/corben`) for
  the wordmark, headings and room numbers; Kumbh Sans (`@fontsource-variable/kumbh-sans`) for text;
  Nanum Pen Script (`@fontsource/nanum-pen-script`), used only for register entries, guest book signatures
  and pencilled notes. They are imported in `app/layout.tsx`.
- **Palette.** Daylight wallpaper in light mode (buttercream paper, raspberry-brick `#A23E48`, brass,
  quilt blue, mustard). Dark mode is the same house after hours with the lamps on: cocoa night
  `#1E1613`, glowing windows and brass. The primary fill carries white button text in both modes.
  Colours live only as tokens in `app/tailwind.input.css`; artwork reads the same tokens, so it
  changes with the theme.
- **Textures and signature element.** A sprig wallpaper pattern, paper grain, running-stitch borders,
  ruled ledger paper, wood grain and a patchwork quilt trim. Fobs swing gently on hover or focus;
  motion stops under reduced-motion settings.
- **Accessibility and print.** Skip link, visible focus, semantic headings, status text alongside
  colour, and print styles that drop the artwork.

## Interactions

All time-dependent text is computed in the browser in `America/Denver` (`site.config.json`
`timeZone`) and refreshed every minute; static and no-JS pages make no claim about the current time.

- **Front desk status** (Home hero, hours plaques, footer): "Front desk open until 6:30 pm" or
  "Front desk opens tomorrow at 7 am", always beside "Pets are looked after around the clock."
- **Yard cam status** (Home): "Yard cam is on now" lights the REC lamp; otherwise "back at 8 am
  on Monday". Without JavaScript the neutral hours line remains. No feed is embedded or linked.
- **Dogs / Cats filters** on `/suites/` and `/day/`: buttons with `aria-pressed` and a live count.
  Without JavaScript they are not shown and everything is listed.
- **Happening now** on `/day/`: highlights the latest routine entry whose time has passed.

Hours must be same-day intervals; overnight intervals fail validation. The overnight checks on `/day/`
are text only. Logic lives in `lib/status.ts` and is covered by `tests/status.test.ts`, including both
DST changes.

## Public configuration

```json
{
  "name": "Business name",
  "description": "Public description",
  "domain": "next-business-minimal.jamstacks.net",
  "timeZone": "America/New_York",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

This sample uses `next-pet-boarding.jamstacks.net` and `America/Denver`. Gallery templates use their
folder name plus `.jamstacks.net`; customers replace the demo domain with their own. Do not invent canonical URLs when
the deployed address is unknown.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config timeZone |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Copy .env.example to .env.local for Next.js local work. All listed values are public. Never add tokens,
SMTP credentials or publishing keys. Newer dependencies should stay within reviewed majors; update
package.json and package-lock.json together, then run the full checks.

## Contact contract

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only
on Contact when configured. Without a site ID there is no embed host/request. Email remains visible
in either case. The hosted runtime owns name/email/message fields, validation, submission and results.
Never register the element locally, substitute a form or intercept submission. Contact navigation uses
full document loads via SiteLink because the runtime has no remount API. Copy must describe an enquiry,
not a confirmed booking/order/payment; no attachments or extra input fields.

For local Jamstacks development, configure an explicit local CDN URL and
`JAMSTACKS_ALLOW_LOCAL_CDN=1`; remote builds reject localhost. A locally loaded component does not prove
real message delivery. Test delivery separately against a configured site/backend.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Tests cover config/provisioner compatibility, embed state, content validation (IDs, prices, pets,
availability, schedule order, vaccinations, the yard cam note), enquiry wording, front desk and yard cam
status including DST, the schedule marker and structured data. Typecheck uses Next's generated route types.
When changing the Contact integration, base paths or canonical URLs, check the exported HTML and
sitemap. Verify both configured and unconfigured Contact with the corresponding build settings.
Test light/dark at desktop and mobile widths, keyboard navigation, unknown routes, repeated Contact
navigation and any added browser interactions. Return to a normal build before capturing final assets.

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Publishing assets and structure

`app/`, `components/`, `content/`, `lib/` and `types/` are the website. `scripts/` includes static
preview and verification, `tests/` covers customer behavior, and `.github/` supplies deployment.
`jamstacks/` is removable gallery-only source metadata. Ordinary builds, tests and Pages work after
it is deleted. To publish a gallery template, create [its manifest](jamstacks/README.md) and capture
genuine screenshots before running its separate publishing test:

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template /path/to/next-type-style --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

Before publication: replace neutral content and shell; validate industry data/schema and all links;
choose licensed fonts; verify both themes/base-path/embed states; create a neutral 1200×630 public/og.png
from the finished design and wire metadata; replace the icon; generate gallery captures and validate;
confirm domain/Pages settings and HTTPS; remove `plan/` and `.claude/skills/` after review. The website must not import or
link the planning folder. No stock screenshot or OG image is supplied as if it were final.
