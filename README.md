# Data Kona · site redesign

A redesign of the Data Kona SharePoint site that uses the layout ideas from the PACE site and follows the DIRA PRO design language. Static HTML, open `index.html` in a browser.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hub page (sections below) |
| Products | `products.html` | Product catalogue with search, segment filter and a detail panel (overview, set-up, known issues) |
| Find a solution | `find-a-solution.html` | Three-step troubleshooting wizard: product, symptom, checklist, then solved or escalate. `?p=<product>` preselects a product |
| Incidents | `incidents.html` | 30-day service health per category, incident table with filters, side drawer with timeline and the customer update |
| System links | `system-links.html` | Tools directory by category with search; pinned tools are saved in the browser |
| TL schedule | `tl-schedule.html` | Team leader on shift now and next, weekly roster, escalation ladder |
| Documents | `documents.html` | Document library with recently updated, categories, file type filter and sort |
| Feedback | `feedback.html` | Feedback form with validation, upload, anonymous option and a success state |

Names, numbers, statuses and system names on the inner pages are sample values or placeholders, and each page says so.

## How it is built

- `src/<page>.html` holds each page's main content (first line: title, nav label, description) and `src/<page>.js` its script.
- `css/dira-kona.css` holds the DIRA PRO tokens and home page styles; `css/pages.css` the inner page components.
- `python3 tools/build.py` wraps every page in the shared suite bar, header, nav and footer and writes the HTML files to the repo root. Edit `src/`, then rebuild.

## Home page sections

1. Split hero with search, primary actions and a live-incident card
2. Dark status band with headline numbers (sample values)
3. Quick access as numbered cards (Products, Manuals, Operations, System links, TL schedule, Help and feedback)
4. Product knowledge hub as a Home / Enterprise matrix, with open incidents flagged
5. "Find a solution" in four steps, with an Operations foundation bar
6. Current incidents table that fits without sideways scrolling, with category filters
7. News and events with DIRA PRO empty states
8. Help and community (Manuals, Documents, Feedback, Communities, Viva Engage)

## DIRA PRO

Tokens come from the DIRA PRO CSS used in the Staff Segmentation and CEE Overtime builds: brand `#35A839`, Untitled UI greys, 8 and 12px radii, Proxima Nova with an Inter fallback, semibold headings.
The deep greens `#0F2417` and `#163322` used for the dark bands are an addition to match PACE and are not DIRA PRO tokens yet.

## Links

- Figma (editable, auto layout): https://www.figma.com/design/V7wh2LooyQuLjpDcT8daYh
- Hosted preview: https://claude.ai/artifact/3Aa3W4ZMsCAnrm7gUDTJJV (private until shared from its page)
