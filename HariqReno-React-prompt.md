# Task: build HariqReno as a React site

Work only inside `~/Documents/projects/moyo-hariqreno` (create it if missing, then `cd` into it first). Do not touch files outside it, except to read the 8 photos listed below from `~/Downloads`.

## Skills to use
Before writing UI code, look for the installed skills in `.claude/skills`, `~/.claude/skills` and `.agents/skills`, and read each SKILL.md:
- `unslop`: one bright visual moment, quiet chrome, one accent color, 4px spacing grid, no emoji, no gradients or glows, no trailing periods in headlines, no invented claims or stats.
- `apple-design` (WWDC-based): clear hierarchy, 44px minimum touch targets, press feedback, motion with a cause, respect `prefers-reduced-motion`, visible focus states.
- `stageshow`: it is a React skill, so use it directly where it helps: one focal object with a smaller card straddling its edge (the hero), real words only, simplified real-product feel, every motion has a cause.
If a skill is missing, say so and continue with the rules above.

## Stack
Vite + React + TypeScript, React Router, plain CSS with CSS variables (no UI kit). Google Fonts: Bricolage Grotesque (headings, 600) and Figtree (body). Accessible semantic HTML throughout. Mobile first, works from 360px to 1440px.

## Business
HariqReno, a home-renovation business. Services (slug, name, one-line):
1. drywall, Drywall, "Hanging, patching, taping and finishing"
2. painting, Painting, "Walls, ceilings and trim"
3. flooring, Flooring, "Installation and replacement"
4. bathroom, Bathroom renovation, "Tile, fixtures, vanities and tubs"
5. full-home, Full home renovation, "Whole-home projects, room by room"
6. tv-mounting, TV mounting, "Secure wall mounting and setup"
7. furniture, Furniture assembly (form value "Furniture assembly and installation"), "Assembly and installation"
8. emergency, Damage restoration (form value "Emergency damage restoration"), "Emergency restoration and reconstruction"

Put all of this in typed data files (`src/data/services.ts`, `src/data/site.ts`), not hard-coded in components.

## Config placeholders (keep as obvious placeholders, never invent)
`PHONE = "[YOUR PHONE]"`, `WHATSAPP_NUMBER`, `CHAT_LINK` (will later be a WhatsApp chat link or a chatbot integration), `SERVICE_AREA = "[YOUR SERVICE AREA]"`. Every "WhatsApp" link uses `CHAT_LINK` if set, otherwise `https://wa.me/<WHATSAPP_NUMBER>`. Read these from `src/data/site.ts` and `.env` (`VITE_CHAT_LINK` etc.). Build the chat link in one `ChatLink` component so a chatbot widget can replace it later.

## Design system
Colors: page `#f5f7fa`, card `#ffffff`, ink `#111827`, secondary text `#4b5565`, field border `#6b7487`, accent blue `#1f4fd1` (the only accent), footer `#111827`, text on footer `#c5cbd8`.
Paint chips (used as small color strips, swatches and the footer strip): Sky `#c4d9e4`, Sage `#bccbb2`, Clay `#dcb49b`, Butter `#ecd99c`, Plaster `#e8dfd2`, Harbor `#6f879f`.
Per-service chip colors: drywall `#e4ddd0`, painting `#c4d9e4`, flooring `#dcc3a0`, bathroom `#c9dcd8`, full-home `#bccbb2`, tv-mounting `#c9cfda`, furniture `#ecd99c`, emergency `#dcb49b`.
Shape: cards radius 20px, photos radius 12px, buttons radius 12px and min-height 48px, primary button blue with white text, secondary button white with 1px `#6b7487` border. H1 `clamp(40px, 5vw, 80px)` line-height 1.05 letter-spacing -0.025em; H2 36 to 44px. Page container max-width 1152px, side padding 24px.
Motion: buttons scale to .97 on press; service cards lift 4px with a soft shadow on hover while their photo scales 1.04; wall color change is a 420ms fill transition; smooth scroll. All disabled under `prefers-reduced-motion`.
Contrast: all text at least 4.5:1, visible `:focus-visible` outline in blue (white on the dark footer).

## Shared layout
- **Header** (sticky, translucent white with blur, bottom hairline): logo link "HariqReno" left; right: Services, Emergency, Call [PHONE] (`tel:`), WhatsApp, and a blue "Get a quote" button. On mobile collapse to a menu button with a full-width panel; keep Call and Get a quote always reachable.
- **Footer** (dark): 12px strip of the six paint chips on top; large line "Ready when your home is" with white "Get a quote" and outlined "Book an appointment" buttons; then three columns (brand + one-line description "Home renovation, installation and emergency damage restoration"; Services links to all eight service pages; Contact: Call, Message on WhatsApp, "Serving [SERVICE_AREA]"); bottom row: "© 2026 HariqReno", the photo credit line, "Back to top" link. All footer links at least 40px tall.
<!-- - Photo credit: "Photos from Unsplash by Brian Wangenheim, Theme Photos, Alex Cooper, Clay Banks, Bailey Alexander, Franco Debartolo, Sleepline and Brett Jordan". -->

## Photos
Copy these 8 files from `~/Downloads` into `public/images/` and rename:
- drywall.jpg ← brian-wangenheim-wTHQ-wMorp0-unsplash.jpg
- painting.jpg ← theme-photos-Cl-OpYWFFm0-unsplash.jpg
- flooring.jpg ← alex-cooper-Kq8uV6tZM20-unsplash.jpg
- bathroom.jpg ← clay-banks-Fuguvv3goCA-unsplash.jpg
- full-home.jpg ← bailey-alexander-PE4pFgcYzoQ-unsplash.jpg
- tv-mounting.jpg ← franco-debartolo-0ps-o6iCVf0-unsplash.jpg
- furniture.jpg ← sleepline-nvY2UmZI_Vg-unsplash.jpg
- emergency.jpg ← brett-jordan-CNkOUScVCqE-unsplash.jpg
Use `width`/`height`, `loading="lazy"` (not on the hero) and descriptive alt text. Alt text: drywall "Room with taped and mudded drywall"; painting "Roller laying blue paint on a white wall"; flooring "Herringbone wood floor"; bathroom "Bathroom with marble shower, plant and round mirror"; full-home "Open living room and kitchen with wood floors"; tv-mounting "Television mounted on a marble wall"; furniture "Hand fixing a bracket with a screwdriver"; emergency "Ceiling with fallen plaster and exposed lath".

## Routes
`/` Home, `/services`, `/services/:slug` (8 pages), `/quote`, `/appointment`. Unknown route: simple not-found page. Scroll to top on route change. Page `<title>` per route.

### Home (`/`)
1. Hero, two columns (stack on mobile). Left: H1 "Give your home a fresh start", subtitle "Painting, drywall, floors, bathrooms, full renovations and the small installs in between", buttons "Get a quote" (to `/quote`) and "Book an appointment" (to `/appointment`). Right, the focal object: the `full-home.jpg` photo (aspect 800/533, radius 24px, soft large shadow) with an SVG overlay on top (`mix-blend-mode: multiply`, `preserveAspectRatio="none"`, viewBox `0 0 800 533`) containing one path filled with the selected wall color; the path marks the back wall so the wall appears repainted. Path `d` (use exactly, `fill-rule="evenodd"`, class with 420ms fill transition):
`M367 179 L500 160 L742 149 L742 369 L586 354 L583.3 350.0 L582.5 340.8 L569.2 337.5 L551.7 338.3 L554.7 330.0 L555.0 310.8 L553.3 305.0 L547.5 303.7 L545.3 301.0 L510.0 301.3 L481.7 300.3 L479.2 298.0 L449.2 296.2 L446.7 295.0 L429.2 295.3 L406 295.3 L406 323.5 L403.3 323.7 L391.7 323.7 L381.7 323.0 L367.5 322.5Z M406 213 L456 213 L456 296 L406 296Z M551.5 184.5 L701.5 173 L701 318 L553 309Z`
   Straddling the bottom edge of the photo (negative top margin of about 40px, inset 24px each side) a white satellite card: text "Try a wall color: <strong>{name}</strong>", six swatch buttons (48px wide, 64px tall, `aria-pressed`, `aria-label="<Name> wall color"`, selected one has blue 2px border), and a dark "Quote this color" button. Choosing a swatch repaints the wall. "Quote this color" navigates to `/quote` with service "Painting" preselected and the line "Wall color: <Name>" added to details (use router state or a query param).
2. "Pick your project": H2 plus subline "Choose a card to see the job and ask for a quote". Grid of the 8 service cards (4 columns desktop, 2 tablet, 1 phone). Card: white, 8px padding, photo 4:3, a 8px chip-color strip under the photo, name (Bricolage 20px 600) and one-liner. Each card links to `/services/:slug`.
3. Emergency band (dark): "Emergency property damage restoration and reconstruction", Call and WhatsApp buttons, and a text link "What to do first" to `/services/emergency`.
4. Quote section with the shared form (see Form).
5. Footer.

### Services (`/services`)
Breadcrumb Home / Services. H1 "What do you need done?", lead "Choose a service to see what it covers and ask for a quote". The same card grid. Then a white panel "Not sure which one?" with "Describe the job in the chat and send a photo" and a blue "Message on WhatsApp" button.

### Service page (`/services/:slug`)
Breadcrumb Home / Services / <name>. Hero two columns: H1 headline, lead, buttons "Get a quote" and "Book an appointment" (scroll to the form below and set its type), and on the right a white framed card (12px padding, radius 28px) with the photo and a 12px chip-color strip. Then "What the job can include": four tiles (56px chip-colored block on top, title, line). Then the form section: left column H2 "Get your quote", text "The service is already selected. WhatsApp opens with your details filled in, and you press send there.", and "Helpful to send" with a blue-check list. Then "Other services": four other service cards. Then footer.
Per-service copy (headline | lead | tiles | helpful to send):
- drywall | "Smooth walls, ready for paint" | "New board, repairs and finishing for walls and ceilings" | Hanging: New drywall for walls and ceilings; Patching: Holes, cracks and damaged sections; Taping: Joints and corners taped and mudded; Finishing: Sanded and ready for primer | Photos of each wall or ceiling; Rough size of the area or hole; Whether you also want it painted
- painting | "Try the color, then book the painter" | "Walls, ceilings and trim, inside your home" | Walls: One accent wall or whole rooms; Ceilings: Fresh coats overhead; Trim: Doors, frames and baseboards; Preparation: Filling, sanding and covering first | Number of rooms and rough sizes; Colors you are considering; Photos of any stains or peeling. This page replaces the hero photo with the interactive wall-color preview from Home.
- flooring | "A new floor underfoot" | "Installation and replacement, room by room" | Removal: Lifting the old floor; Subfloor: Checking and leveling underneath; Installation: Laying your new flooring; Finishing: Baseboards and transitions | Room sizes; The flooring type you want, if you know; Photos of the current floor
- bathroom | "A bathroom you enjoy using" | "From a fixture swap to a full renovation" | Tile: Floors, walls and shower surrounds; Fixtures: Toilets, taps and shower heads; Vanities: Cabinets, counters and mirrors; Tubs and showers: Replacement and conversion | Photos from the doorway and each wall; What stays and what goes; Any leaks or soft spots
- full-home | "Your whole home, planned room by room" | "One request for the whole project" | Walls and ceilings: Drywall and paint; Floors: Replacement throughout; Bathrooms: Tile, fixtures and vanities; Installs: TV mounting and furniture assembly | List of rooms and what each needs; When you would like to start; Whether you will be living there during work
- tv-mounting | "Your TV, level and on the wall" | "Secure wall mounting and setup" | Mounting: Fixed to suit your wall type; Placement: Height and position agreed with you; Cables: Tidied around the screen; Setup: Screen connected and checked | TV size and model; Wall type, if you know it; Whether you already have a bracket
- furniture | "Flat pack to finished" | "Assembly and installation for home furniture" | Beds and wardrobes: Frames, doors and drawers; Tables and desks: Assembled and leveled; Shelving: Fitted and fixed to the wall; Installation: Placed where you want it | Product links or photos of the boxes; How many pieces; Anything that must be fixed to a wall
- emergency | "Water, fire or storm damage at home" | "Emergency property damage restoration and reconstruction" | Assessment: Looking at what was damaged; Removal: Taking out ruined material; Drying and cleanup: Making the space ready to rebuild; Reconstruction: Drywall, floors and paint | Photos of the damage; What happened and when; Whether water or power is off. Emergency page differences: hero buttons are "Call [PHONE]" (blue) and "Send photos on WhatsApp"; add a dark "First, stay safe" band under the hero with an ordered list: If anyone is in danger, there is a fire or you smell gas, leave and call emergency services; Turn off water or power only if you can reach the controls safely; Stay out from under sagging ceilings; Take photos of the damage for your records and your insurer. Form heading "Tell us about the damage".
These tile and tip texts are placeholders written by the designer. Keep them in the data file so the owner can edit them.

### Quote (`/quote`) and Appointment (`/appointment`)
Breadcrumb, H1 ("Get a quote" or "Book an appointment"), intro text (quote: "Tell us what needs doing. WhatsApp opens with your details filled in, and you press send there."; appointment: "Suggest a date and the address. This sends a request, and the time is confirmed with you in the chat."), a "Have ready" blue-check list, Call and WhatsApp outline buttons, and the form on the right. Appointment opens with the Appointment toggle selected.

## Form (one shared component)
White card, radius 20px, with a two-option segmented control "Quote" / "Appointment". Fields, each with a visible `<label>`: Service (select of the 8 services), Your name, Phone number, Preferred date and Property address (both only in Appointment mode), Details (optional, textarea). Primary button "Continue on WhatsApp". No fake submission: the button is a link to `https://wa.me/<number>?text=<encoded message>` (or `CHAT_LINK` with the text appended when it supports it) with a message like: "Hello HariqReno, I would like a quote for <Service>. Name: <name>. Phone: <phone>. Details: <details>" (add date and address for appointments). Validate name and phone before enabling the link and show inline errors. Preselect the service from the page or card the user came from.

## Done means
1. `npm run build` and `npm run lint` pass, no TypeScript errors.
2. Every link and button above works; keyboard navigation and focus states are visible; no horizontal scroll at 360px.
3. Run it, open each route at 1280px and 390px, and check it against this brief. Fix mismatches.
4. Write a short README: how to run, where to edit the data, where the three placeholders live, and where to plug in a chatbot later.
Do not add features, pages or marketing claims that are not listed here. Report anything you had to guess.
