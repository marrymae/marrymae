# Marry Mae — website brand rules

*Kit version: 8 December 2026. Replaces every earlier BRAND.md.*

Read this before building or changing any page. The values live in `brand/tokens.css` (and `brand/tokens.json`); the look of each section is shown in `brand/reference/homepage.html` and `brand/reference/couples.html`. When something here and a reference page disagree, this file wins.

## What the site is

Marry Mae is in-person, embodied erotic education and ritual in Lisbon for singles and couples, led by Marry. The site's job: make the right people feel seen, explain the work and the method clearly, and move them to the intake form and a paid €50 discovery call. It also sells Erotic Ritual Art tickets and the online library.

## Look in one paragraph

Bold blood red, black, white and flesh pink as full-width blocks with square corners. Headlines in DM Serif Display with one italic word or phrase for heat. Everyday text in Hanken Grotesk, small lowercase labels in IBM Plex Mono. Photography in natural colour or black and white, never duotone: real, unposed bodies and quiet still lifes, with the background swapped to a brand colour (black first) where it helps. 2px black lines. Nothing rounded, no shadows, no gradients, no icons, no emoji.

## Colour rules

| Token | Code | Use |
| --- | --- | --- |
| `--blood` | #DB2A14 | Hero sections, recommended price card, primary blocks |
| `--ink` | #000000 | Text on white and pink; black sections; footer |
| `--paper` | #FFFFFF | Reading sections; text on red and black |
| `--flesh` | #FFD3DA | Accent only: pull-quote blocks, the Polaroid frame, the quote panel. Never a large section on the homepage. |
| `--blood-bright` | #F0442A | Red accents on black only |
| `--ink-soft` / `--paper-soft` | #333333 / #D9D9D9 | Secondary text on white / on black |

- Small text on blood red is **white**. Black on red only for headlines 24px and up.
- Never bright red on white; never red body text on pink.
- Rough balance per page: 40% white, 25% red, 25% black, 10% pink.
- Use the ground classes `.on-blood`, `.on-ink`, `.on-flesh`, `.on-paper`: they set text and italic colours correctly.

## Type rules

- Headlines: `.display-xl` (hero only), `.display-l`, `.display-m`, `.display-s`; prices `.price`. One `<em>` per headline for the italic moment.
- Body: Hanken Grotesk 17px, intro `.body-l`. Nothing people read is smaller than 15px.
- Labels: `.label` (mono, lowercase, items separated by " · ").
- Menu and buttons: Hanken Grotesk 700, normal capitals and lowercase. No all-caps text anywhere, including the name: it is always "Marry *Mae*".

## Logo

- Wordmark: "Marry <em>Mae</em>" as live text in `--font-display`, Mae italic. On white: Marry black, Mae blood. On red: Marry black, Mae white. On black: Marry white, Mae bright red.
- Tab icon and social preview: the m*m* monogram (white m, black italic m, on blood red). Exported PNGs come from Marry (512px icon, 1080px avatar).

## Components

- **Menu:** on the homepage it sits on the black hero (wordmark white with Mae in bright red, links white, "Book a call" solid blood red). Everywhere else: wordmark left; links What's possible here · 1:1 · Couples · Events · Library (Erotic Ritual Art lives under Events); a solid "Book a call" button (to /start: the intake form and the €50 discovery call). 2px line under the menu. Below 1080px wide: a square black menu button (44px) opening a full-screen black menu.
- **Buttons:** `.btn.btn--solid` + `.btn.btn--outline` side by side with no gap (`.btn-pair`); the homepage hero has three (solid, outline, outline). Quiet links: `.link-arrow`.
- **Polaroid** (`src/components/Polaroid.astro`): a photo slot inside a flesh-pink frame, square corners, an even border on three sides and a thicker bottom border, with a static tilt of about 2 degrees. Used only for candid portraits of Marry, starting with the portrait in Proof. Never on the hero or on still lifes.
- **Photo slot** (`src/components/PhotoSlot.astro`): one slot for every image. Put the photo in `public/photos/` and pass `src`. Photos keep their own colours (`tone="original"`, the default) or are shown in black and white (`tone="ink"`). No duotone anywhere: remove the old `blood` and `flesh` duotone tones. Photos arrive already edited; never crop, recolour or filter them in CSS. Until a photo exists the slot shows a plain block with a short mono caption describing the shot (from the shoot list below). Every slot has alt text. Above-the-fold slots load straight away; everything else lazy-loads.
- **Timeline** (on hold: it shows the October offer and will be redrawn for the new one): the journey as four stops — a little sniff (4h) → Connecting heart and sex (10h) → Erotic craft (20h) → The deep end (10 or 20h). A 2px line with square nodes (never circles); each stop shows its name in DM Serif Display and its hours as a mono label; the tiles deepen paper → flesh → ink → blood. "credited if you continue" sits between the first two stops; a bracket under the middle two reads "The whole way · 30h". Each stop links to its section. Horizontal on desktop, vertical on phones. Draws in on scroll; still for reduced motion.
- **Method steps:** six steps numbered 01–06 in mono (Slow · Feel · Speak · Meet · Flow · Tend), step names in the display font. On What's possible here they are accordions. On the homepage there is no method section any more: the six step words sit inside journey one in the journeys section.
- **Accordion:** items open one at a time on tap; an open item turns italic, with a small mono open / close on the right. No icons. Used for questions, and on What's possible here for the six steps and the six skills (the first line always shows; the rest opens).
- **Doors** (the deep end, 1:1): the two paths, Power and the Feral and Ritual and the Mystery, side by side as two tall outlined "doors" (stacked on phones), with the one path / both paths prices under them. On blood red they darken to black on hover; on black they fill blood red.
- **Offer cards:** `.card` with a tall photo slot on top, label, title, one line, arrow link. Whole card is one link.
- **Price table:** one outlined box with cards side by side (filled blood red with white text for a recommended card, when there is one). Each card: label, large price, short text, small print. Prices show two columns or rows: Lisbon and Berlin, London, Paris. On phones the recommended card comes first.
- **Price line:** "couples €… · 1:1 €… · …" in bold with a 2px line above, built from the price file using the copy's exact words.
- **Booking steps:** numbered, with a 2px line above each. Five steps: Intake form → Discovery call → Agreement and payment → Questionnaires → Sessions (wording per page). Start here still shows the earlier four.
- **Pull-quote block:** a flesh-pink block inside a white or black section, holding one paragraph or line from the copy in Hanken Grotesk at a larger size, black text. Used on the homepage ("You're stuck in a boring pattern…") and on What's possible here ("You can only be as erotic as you're willing to be real.").
- **Quote panel:** flesh section, one brand phrase, black-and-white photo of Marry, short paragraph, link.
- **Footer:** black; large wordmark; hi@marrymae.com, @marrymae, Lisbon in mono; Speaking, FAQ, About, Privacy. Footer line: "Eroticism that lasts, because it's real."
- **Forms (intake):** labels above fields in Hanken Grotesk 700; fields with 2px black border, square, white, 48px tall; help text in `.body-s`; focus = 3px black outline.

## Page plan

Home · What's possible here (/whats-possible-here; /method forwards there) · 1:1 · Couples · Events (with Erotic Ritual Art at /events/erotic-ritual-art; /events/ritual-theatre forwards there) · Library · About · FAQ · Start here (intake form, then €50 discovery call) · Privacy · Speaking (not in the menu; linked from the homepage and the footer). The deep end has no page of its own yet; it lives on What's possible here and Couples.

All current copy lives in `content/website-copy.md`. Use it word for word. The 1:1 page copy (13 sections, written 4 December) is in there and ready to build.

### Homepage

Copy: `content/homepage-copy.md`, word for word. (The homepage section in `content/website-copy.md` is older; `homepage-copy.md` wins.)

Hero line: **"Eroticism that lasts, because it's real."** (italic: because it's real.) The footer line stays the same.

Top to bottom, then the footer:

1. **Hero:** black, with the still-life photo (an empty chair at a laid table, a dessert waiting) full-bleed behind the menu and the text, about 88% of the screen height. Files: `public/photos/hero-desktop.jpg` above 1100px and `hero-phone.jpg` below, in a `<picture>`, loaded straight away. Above 1100px the photo fills the right 65% of the hero (`object-fit: contain`, anchored bottom right) on a #080808 background that matches the photo's black, so the text always lands on black. Below 1100px the hero stacks: the text on black first, then the photo underneath, cropped 3:2 to the chair and the table (`object-fit: cover`, anchored at the bottom). `brand/reference/homepage.html` shows exactly this. Alt text: "An empty chair at a laid table with a dessert waiting, in low light." The photos are finished: no crop, filter or recolouring. All the text sits in the black space top left and never on the chair or the table, in this order:
   - the menu (see Components);
   - the label "lisbon · erotic education · 1:1 · couples" in mono, `--paper-soft` (#D9D9D9);
   - the headline "Eroticism that lasts, *because it's real.*" in white, the italic in `--blood-bright` (#F0442A);
   - the line "I'm Marry. I want you to know your bed has a door you've never opened. …" in white, max 560px wide;
   - three buttons: Come alone (solid blood red, white text) · Come together · Come watch (2px white outline, white text).
   No Polaroid in the hero.
2. **The idea:** white. The flatness, then what's possible. The headline stays put while the story scrolls on desktop. The paragraph "You're stuck in a boring pattern that no longer turns you on…" sits in its own flesh-pink pull-quote block; that's the only pink in the section.
3. **Image band:** full width (skin, hands, slow light).
4. **The journeys:** black. *(On hold: this section still describes the October offer and gets new copy for the 1:1 initiation, couples coaching and the threesome.)* The timeline (white line, borders and bracket on black; stops link to What's possible here), then the four journey blocks (name and hours in DM Serif Display, text in Hanken Grotesk), "Alone or with a partner, it's the same road.", three buttons and the Library line. The method lives inside this section.
5. **Proof:** white. Label "your guide". Marry's portrait in a pink Polaroid left, text right (Polaroid first on phones), a "Book a call →" button and "Meet Marry →".
6. **Upcoming events:** black. Label "events · lisbon", headline, one atmospheric image and the Erotic Ritual Art note until there are dates, then the date list.
7. **The bedside letter:** blood newsletter sign-up ("Send me the bedside letter").
8. **Speaking teaser:** white, linking to the Speaking page.

**Text layout (homepage):** body text is justified on desktop with `hyphens: auto` (the page is `lang="en"`); under 700px it is left-aligned. Headlines, labels and buttons are always left-aligned. Text columns stay at the brand text width (560px, about 65 characters) so justified lines don't open gaps.

Sections have generous space between them (96px, and 96 + 72px for storytelling sections) so the stories have room to breathe.

## Offers and prices (settled 4 December 2026)

All prices live in one file, `src/data/packages.ts`. Change them there only. They replace every October price (the sniff, Connecting heart and sex, The whole way, Erotic craft and the 10/20-hour deep end are gone as offers). Names for the journeys and formats are still being chosen: until they arrive, use the plain words below.

**Two equal pillars: 1:1 and couples.** Every price is all-inclusive. Two columns wherever prices show: **Lisbon** and **Berlin, London, Paris** (the Lisbon price plus Marry's travel and the room). Never "in your city".

**1:1**

| | Lisbon | Berlin, London, Paris |
| --- | --- | --- |
| First session (3 hours), credited in full if they continue within 14 days | €390 | €390 (online start) |
| The initiation (30 hours: ten 3-hour sessions in Lisbon, or four days in person plus online calls) | €3,600 | €4,900 |
| The deep end, one path (12 hours) | €1,800 | €2,700 |
| The deep end, both paths (24 hours) | €3,400 | €4,700 |
| Extension, per 3-hour session | €450 | by arrangement |

- The initiation's stages: Arriving, Receiving, Giving, Together, Closing. An online integration call after every session.
- The deep end only after the initiation's Closing and a gap of a few weeks. Paths: Power and the Feral, Ritual and the Mystery.

**Couples coaching**

| | Lisbon | Berlin, London, Paris |
| --- | --- | --- |
| One-off (3 hours), credited in full if they continue within 14 days | €450 | €600 (only when Marry is there anyway) |
| Five sessions (15 hours) / the weekend abroad | €2,000 | €2,900 |
| Ten sessions (30 hours) / four days abroad | €3,750 | €5,000 |

**The threesome (couples; Marry joins as the third)**

| | Lisbon | Berlin, London, Paris |
| --- | --- | --- |
| The threesome, one-off (6 hours of contact, hotel included) | €1,500 | €1,800 |
| The threesome journey (13 hours of contact, two hotel stays) | €2,900 | €3,400 |

- Instalments, never with a surcharge: up to six for anything 20 hours or more, three for five sessions. The threesome one-off is paid in full when booking.
- Every ten-session (30-hour) journey includes the online library.
- **On hold until the new offer pages are written:** the homepage journeys section, What's possible here and the Couples page still describe the October offer. Don't rebuild them from the old prices; wait for new copy.

## Images

**Style:** natural colour or black and white, never duotone. Close, unposed, real skin, and quiet still lifes. Backgrounds can be swapped to a brand colour (black first) so the photo sits in the page; warm brown and beige casts are taken out. Black and white for portraits of Marry and for hands, skin and closeness. Real light: window daylight or low evening light; grain is welcome. Marry: direct gaze, mid-laugh, mid-sentence, teaching, unretouched.

**Homepage hero (done):** the still life of an empty chair, a laid table and a dessert in a silver coupe, background turned black: `brand/photos/hero-desktop.jpg` and `hero-phone.jpg` in this kit, `public/photos/` on the site. It replaces `hero-dessert.jpg` (the pink-background version).

**First shoot list:**
- Marry, portrait, direct gaze (About page)
- Marry, laughing, unposed (homepage proof)
- Marry teaching or explaining with their hands (What's possible here, "How I work")
- Two hands meeting on skin (couples)
- A couple, foreheads touching (couples page)
- One body in slow light, shoulder or back (1:1 card and page)
- Performers in low light, bodies in motion (Erotic Ritual Art)
- Details: oil on skin, fabric, a mattress on the floor, a room in daylight (image band, textures)

**Avoid:** stock photos, lotus flowers, chakras, sunsets, incense, Buddha statues, spiritual props, glossy or posed sensuality, lingerie-catalogue looks, candles as the main subject, warm earthy colour grades, anything that breaks Instagram's nudity rules.

Until photos exist, every photo slot shows a plain block with a mono caption naming the shot from this list.

## Words

Follow the Marry Mae Voice Guide: real, direct, bold, cheeky, grounded. First person ("I guide…"), and always speak to "you" when addressing the reader. Past tense for what Marry has lived and seen, present tense for what happens in the room. Never use "It's not X, it's Y" sentences, or the words "satisfaction" and "desire". No spiritual lingo, no clinical language, no wellness clichés. Keep tantra and kink out of headlines. Credentials: trained sex therapist and relationship therapist, trained in tantra and in kink, sex educator, erotic ritualist at heart, about 2,000 people. Never "tantra teacher", "kink educator" or "Shibari educator". They appear in Proof, About and FAQ.

- No comma before "and" or "or".
- Use "hot" sparingly: at most once per page in any microcopy (alt text, labels, captions).
- Never write new marketing copy. Copy is written and approved in the Marry Mae Project and lives in `content/website-copy.md`; use it word for word. Anything missing shows as [COPY TO COME].

Prices are the final amount the client pays. Do not add "+ IVA" or tax wording until confirmed.

## Legal and safety

- Every hands-on offer page and the FAQ make the education framing clear. Mark them `<!-- LEGAL REVIEW -->` in the code. Marry has decided the deep end wording is not checked by a lawyer: no `scope change` marker and no on/off switch on it.
- Never put client names, stories or photos on the site.
- Contact email: hi@marrymae.com.

## Technical

- Accessible: real `<button>`, `<a href>`, `<label>` for every field, alt text on photos, visible focus, text contrast 4.5:1 (3:1 for headlines 24px+), touch targets 44px.
- Fast: system fonts as fallbacks, `font-display: swap`, images in modern formats and sized for their slot.
- Phones first: every section stacks to one column under 700px.
- No cookie banner needed unless analytics or third-party embeds are added; if they are, ask Marry first.
