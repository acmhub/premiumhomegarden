# Implement the Premium Home & Garden redesign

Implement the approved redesign of https://premiumhomegarden.ro in this repository: the homepage and all 23 inner pages. This changes the presentation layer only. Content, URLs, integrations and functionality stay as they are.

The handoff folder `premium-home-garden-handoff/` holds everything you need:

- `design/*.dc.html`: the design source, one file per page. **This is the spec.** Exact CSS values, breakpoints, markup, copy and interaction logic are all in there.
- `design/images/`: the images the design files load, for reference only (see "Images").
- `screens/<Page>/<width>-<n>.jpg`: how each page should look at 1440, 820 and 390 px, cut into consecutive slices from top to bottom.

Open a design file in a browser to try its interactions. If the browser blocks local files, serve the folder: `npx serve premium-home-garden-handoff/design`.

## Before you write code

1. Read this repo's CLAUDE.md or README. Identify the framework, routing, styling approach, content source, image pipeline and how the contact form submits.
2. List every existing route and match it to the table below. If a route exists here but not in the table, tell me; don't drop it.
3. Read `design/Main.dc.html` and `design/Despre-noi.dc.html` in full, then each page's file and screenshots before you build that page.
4. Show me a short plan: shared components, page order, and anything in the repo that conflicts with this brief. Then carry on. Stop to ask only if a decision is irreversible or would change content, URLs or integrations.

Work on a new branch. Don't deploy, and don't push to the production branch.

## How to read the design files

They use a small design-tool runtime. Translate them into this project's own stack and conventions. **Don't ship `support.js`, `<x-dc>`, `<sc-for>`, `<sc-if>` or `{{ }}` syntax.**

- `<sc-for>` is a loop, `<sc-if>` a condition, `{{ name }}` a value returned by `renderVals()` in the script at the bottom of the file.
- `.pg` is a size container, so the CSS uses `cqw` and `@container` rules at 1230, 1000 and 640 px. Keep them, or convert them to `vw` and media queries at the same widths. Either is fine if the result matches.
- Each file is one responsive page. Build one responsive page per route, not separate desktop and mobile versions.
- Many styles are inline because of the tool. Move them into the project's normal styling system, and turn repeated patterns into components.
- The CSS contains `!important` overrides that exist only to beat those inline styles. Don't carry them over.
- `aria-*` attributes, focus styles, keyboard handling and reduced-motion rules are intentional. Keep them.

## Routes

| Route | Design file |
|---|---|
| `/` | `Main.dc.html` |
| `/despre-noi` | `Despre-noi.dc.html` |
| `/servicii` | `Servicii.dc.html` |
| `/produse` | `Produse.dc.html` |
| `/portofoliu` | `Portofoliu.dc.html` |
| `/contact` | `Contact.dc.html` |
| `/politica-confidentialitate` | `Politica-confidentialitate.dc.html` |
| `/politica-cookies` | `Politica-cookies.dc.html` |
| `/produse/tamplarie-pvc` | `Tamplarie-pvc.dc.html` |
| `/produse/tamplarie-aluminiu` | `Tamplarie-aluminiu.dc.html` |
| `/produse/tamplarie-lemn` | `Tamplarie-lemn.dc.html` |
| `/produse/usa-metalica` | `Usa-metalica.dc.html` |
| `/produse/usa-antifoc` | `Usa-antifoc.dc.html` |
| `/produse/pergola` | `Pergola.dc.html` |
| `/produse/copertina` | `Copertina.dc.html` |
| `/produse/usa-garaj` | `Usa-garaj.dc.html` |
| `/produse/perete-antivant` | `Perete-antivant.dc.html` |
| `/produse/panel-ornamental` | `Panel-ornamental.dc.html` |
| `/produse/rulou-exterior` | `Rulou-exterior.dc.html` |
| `/produse/rolete-textile` | `Rolete-textile.dc.html` |
| `/produse/plasa-insecte` | `Plasa-insecte.dc.html` |
| `/produse/balustrada` | `Balustrada.dc.html` |
| `/produse/perete-cortina` | `Perete-cortina.dc.html` |
| `/produse/sticla` | `Sticla.dc.html` |

The live site also has a 404 page ("Eroare 404"). It has no design file. Keep its copy and its link to `/`, and give it the shared header, footer, navy title band and button style.

## Links

**The homepage design has placeholder links.** They point to sections of the same page (`#despre`, `#produse` and so on). Don't copy them. Use these destinations:

| Homepage element | Destination |
|---|---|
| Logo; "Acasă" (header, mobile menu, footer) | `/` |
| "Despre noi" (header, mobile menu, footer) | `/despre-noi` |
| "Servicii" (header, mobile menu, footer) | `/servicii` |
| "Produse" (mobile menu, footer) | `/produse` |
| "Portofoliu" (header, mobile menu, footer) | `/portofoliu` |
| "Contact" (header, mobile menu, footer) | `/contact` |
| "Solicită o ofertă de preț. Gratuit!" (top bar) | `/contact` |
| "Solicită ofertă" (header button and mobile menu) | `/contact` |
| Hero button "Produse" | `/produse` |
| Hero button "Servicii" | `/servicii` |
| "Vezi mai mult" (Serviciile noastre) | `/servicii` |
| "Mai multe detalii" (Despre noi) | `/despre-noi` |
| "Portofoliu" and the five project photos (Proiecte realizate) | `/portofoliu` |
| Product names in the header dropdown, "Produsele noastre" and the footer | that product's own route, from the table above |
| "Politica de Confidențialitate" | `/politica-confidentialitate` |
| "Politica de Cookies" | `/politica-cookies` |

Notes:

- In "Produsele noastre" on the homepage, hovering or focusing a product shows its line drawing. In the design file a click only selects the drawing. In production **a click must open the product page**.
- The section ids can stay, but no navigation should depend on them.

**The inner page files already have real links between files.** Convert each `X.dc.html` to its route from the table (`Main.dc.html` becomes `/`). This includes:

- "Vezi mai mult" on Despre noi, to `/servicii`
- the 16 product links on Servicii, and the 16 cards on Produse
- "Solicită o ofertă" in the call-to-action block, to `/contact`

**External links, the same on every page:**

- Phone: `tel:+40767858360`
- Email: `mailto:solution.phg@gmail.com`
- Facebook: `https://www.facebook.com/Premium-Home-Garden-Solutions-107377011425838/`
- Instagram: `https://www.instagram.com/premium_homeandgarden/`
- WhatsApp: `https://wa.me/40767858360`
- "Website realizat de Websightify": `https://websightify.ro`

Use the framework's link component for internal links. If the repo's current URLs differ from this table (trailing slash, locale prefix), **the repo's URLs win**.

## Shared parts

Build these once and use them everywhere:

- **Top bar and header.** Copy on the left, phone and email on the right, same width as the nav. One subtle border below the top bar and none around the nav. The header is sticky. There is exactly one gold underline: it rests under the current page's item, slides to the hovered or focused item, and slides back on leave. It doesn't react to scrolling. On product pages, "Produse" is the current item. On the policy pages, none is.
- **Products dropdown.** Opens on click and closes with Escape. Use the inner page version on all pages, homepage included. It is the same dropdown plus a "Produse" link at the top, without which desktop navigation can't reach `/produse`.
- **Mobile menu**, below 1230 px.
- **Footer.** "Website realizat de Websightify" sits on its own line under the copyright.
- **Title band**, **buttons**, **call-to-action block**, **carousel**, **horizontal gallery**, **tabs**, **palette dialog**, **accordion**, **form field**.

## Visual rules

Take exact values from the CSS in the design files. The essentials:

- Navy `#282B3D`, second navy `#2E3142`, ink `#23263A`, gold `#C6AC8B`, light gold `#D8C1A2`, dark gold `#7D6546`, light grey `#F0F0F1`, body grey `#555969`, white.
- Cinzel for headings, nav and buttons. Alegreya Sans for body text. Alegreya for testimonials only. Load the Latin Extended subset so ă, â, î, ș and ț render in the right font.
- Container: 1288 px including 24 px side padding (20 px on mobile).
- Square corners. No shadows, pills or rounded cards.
- Button hover changes colour only. No sliding fills, arrows or movement.
- No reveal animation on portfolio photos, and no redrawing of icons when a service card is hovered.
- Don't add sections, eyebrow labels, badges, icons or decorative lines that aren't in the design.

## Content

- Copy must match the live site **exactly**: wording, punctuation, capitalisation and diacritics, typos included. Don't correct or rewrite anything. If you find a mistake, list it for me.
- If text already comes from a CMS or data file, keep that source. If a design file and the repo disagree on wording, the repo wins; report the difference.
- Keep page titles, meta descriptions, canonical tags, structured data, sitemap, analytics and redirects as they are.

## Images

- **Use the original images already in this repo or CMS**, at the best available quality, through the project's image pipeline. The copies in `design/images/` were captured from the live site and recompressed. Use one only if the original really is missing, and tell me which.
- Keep every image and its order. Match the crops and proportions in the design.
- `sp1`, `sp2`, `sp3`, `sr1`, `sr2`, `swood` and `slemn` are sprite sheets made for the design tool. Don't ship them. Render the original individual images (ornamental panels, blind fabrics, wood finishes) in the order of the name lists in the design files.
- `win` holds 11 frames of the opening window animation. Prefer the site's existing animation asset if there is one.
- Some product cutouts were cleaned to a white background so they sit well on grey (`colprof`, `wood`, `metal`, `rul1t`, `rul2t`, `cor1t`–`cor3t` and the window system profiles). Try the originals first. If their background shows as a box, use these versions.
- Lazy-load below-the-fold images, set dimensions to avoid layout shift, and don't lazy-load the hero. The galleries are large: 173, 114 and 30 panels; 218, 49 and 18 blinds; 55 portfolio photos.

## Functionality

Reuse existing logic wherever the repo has it, and restyle it. The finished site needs:

- **Contact form** on `/` and `/contact`: keep the current submission endpoint, payload, spam protection and success/error handling. The forms in the design files don't send anything, so don't take that part from them. Validation messages: "Numele trebuie completat.", "Adresa de mail trebuie să fie validă.", "Subiectul trebuie completat.", "Mesajul trebuie completat.". The phone number is optional. Focus the first invalid field.
- **PVC and Aluminiu:** intro carousel with previous/next that advances every 6 s and pauses on hover, on focus and while a palette is open; window systems gallery; the two palette dialogs (40 wood finishes, 213 RAL colours), which close with Escape or by clicking outside and return focus to the button.
- **Ușă de Garaj and Rulou Exterior:** "Personalizare" tabs.
- **Panel Ornamental and Rolete Textile:** horizontal galleries with previous/next buttons and touch scrolling.
- **Contact:** FAQ accordion, one item open at a time, first open by default.
- **Politica de Cookies:** the Refuzate/Acceptate switch must control the site's real cookie consent.
- **Homepage:** testimonials move vertically every 6 s and pause on hover and focus; product drawings; "Cum comand?" drawing animation.
- **Cookie banner and floating "+" contact button:** both exist on the live site but aren't in the design. **Keep both working.** Restyle them with the same colours, type and square corners, and mention them in your summary so I can decide.

All automatic movement must stop under `prefers-reduced-motion`.

## Order of work

1. Tokens, fonts, buttons, header, footer and the other shared parts.
2. Homepage.
3. Despre noi, Servicii, Produse, Portofoliu, Contact.
4. The 16 product pages. They have different layouts on purpose, so follow each file. Don't merge them into one template.
5. Policy pages and 404.
6. Remove styles and components that nothing uses any more.

Commit after each step. Finish all pages; don't stop after a few and ask whether to continue.

## Check before you say it's done

- Build, type check, lint and existing tests pass.
- Compare every page with its screenshots at 1440, 820 and 390 px and fix the differences. No horizontal scrolling at any width from 320 px up.
- Crawl every internal link from every page: no 404s, no leftover `#` placeholders, no `.dc.html` URLs. Check the homepage links against the table above one by one.
- Compare the visible text of each page before and after, and explain any difference.
- Try every interactive part with a mouse, with the keyboard and at mobile width. Test form validation. **Don't submit the form to the live endpoint or inbox**; use a local or mocked one.
- No console errors, and no visible layout shift on load.

Finish with a short summary: what you built, anything that differs from the design and why, content mistakes you noticed but left alone, and decisions you need from me.
