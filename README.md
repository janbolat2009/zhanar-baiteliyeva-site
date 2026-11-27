# Zhanar Baiteliyeva: academic website

Personal academic site of Zhanar Baiteliyeva, Assistant Professor at the Department of Kazakh Language and Turkic Studies, Nazarbayev University (Astana). A static site generated with plain Node.js. There are no runtime dependencies and no framework.

## Pages

| Path | Content |
| --- | --- |
| `/` | Home: introduction, research themes, recent articles, project and monograph, contact |
| `/about/` | Biography, education, career timeline, profiles and metrics |
| `/research/` | Themes, the NU public speaking project (team and roles), grant table, fieldwork |
| `/publications/` | All 74 records with filters by type, year and theme, and a search box |
| `/books/` | Monograph, textbooks, online course, digital materials, encyclopedic work |
| `/conferences/` | Presentations, seminars and workshops, grouped by collapsible year |
| `/teaching/` | Courses, mentoring, peer review, testing, organization, professional development |
| `/awards/` | All 28 awards and letters of appreciation |
| `/media/` | Confirmed talks, interviews and web publications |
| `/contact/` | E-mail, NU profile, meeting request |

## Run and build

```powershell
node build.mjs          # writes the site to dist/
node serve.mjs          # previews dist/ at http://localhost:4173
node scripts/check.mjs  # internal links, anchors, titles, alt text
node scripts/check.mjs --external   # also request every external link
```

Node 18 or newer. Vercel runs `node build.mjs` and serves `dist/` (see `vercel.json`).

## Where the content lives

Everything on the pages comes from `src/data/`:

- `site.mjs`: name, affiliation, e-mail, profile links, navigation, research themes
- `publications.mjs`: journal articles, books, proceedings (one record per item)
- `talks.mjs`: conference presentations and seminar talks
- `service.mjs`: courses, project, grants, fieldwork, service, professional development
- `profile.mjs`: education, employment, awards, media items

Colours, type, touch rules and every animation are documented in `DESIGN.md`.

To correct or add an entry, edit the record and run `node build.mjs`. The build stops if a publication has no authors, title, year or reference line, or if a link is not an `http(s)` URL.

## Settings to complete

- **Booking link.** `bookingUrl` in `src/data/site.mjs` is the Google Calendar appointment page; every “Book a meeting” button opens it in a new tab. If the value is ever set back to `BOOKING_URL_HERE`, the buttons fall back to an e-mail request so that visitors never reach a dead link.
- **Site address.** Set the `SITE_URL` environment variable in Vercel (or edit `site.url`) to the final domain. It feeds canonical URLs, Open Graph tags and `sitemap.xml`.
- **Favicon and share image.** `src/assets/favicon.svg` is a simple placeholder. `src/assets/img/og.png` is the 1200×630 share image.

## Sources and rules used

- Priority: the 2026 CV, then the official Nazarbayev University research profile. ResearchGate, Academia.edu, the publishers’ pages and KazNEB were used to confirm DOIs, titles and bibliographic details.
- Metrics appear only with source and date and are never merged across platforms.
- Not published: the personal mobile number, the CV file itself (it contains that number) and the names of individual students in recommendation-letter entries.
- Facebook and Instagram profiles are not linked because their content could not be confirmed. One public Instagram post that the CV cites is linked as a source for a talk.
- Where a link in the CV no longer works, the site links the current journal page, the DOI or an archived copy, and says so in the record’s details.
