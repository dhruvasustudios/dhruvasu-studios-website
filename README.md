# DVS Artificial Intelligence Simulations — Cinematic Website

Responsive static website built with HTML, CSS, vanilla JavaScript, SVG and locally stored visual assets.

## Brand
- Company name: **DVS Artificial Intelligence Simulations**
- Premium cinematic + corporate identity using deep navy, electric blue, platinum and champagne gold.
- One shared master DVS logo is used consistently across the site.
- The supplied MedySim Learnings logo is retained unchanged.

## Homepage structure
1. Cinematic hero with written company introduction and generated visual.
2. Who We Are.
3. Educational Content: MedySim Learnings, EduSim Learnings and EngySim Learnings — each marked Coming Soon.
4. Specialised Divisions: AutoSim, then EnterSim.
5. YouTube-ready demonstration showcase.
6. New Frontiers: NewSim (news simulations), RealSim, SocSim and future opportunities.

EngySim Learnings is listed only within Educational Content (own page: `engysim.html`)..

## Pages
- `index.html` — corporate homepage.
- `autosim.html`, `entersim.html`, `medysim.html`, `edusim.html` — division pages.
- `contact.html`, `privacy.html`, `terms.html` — contact and legal pages.

## Visual assets
- `assets/dvs-hero-universe.jpg` — generated cinematic multi-domain hero visual.
- `assets/*-cinematic.jpg` / `*-anatomy.jpg` / `*-discovery.jpg` — supporting visual crops used in homepage and division pages.
- `assets/dvs-artificial-intelligence-simulations-logo.svg` — shared parent-company logo.
- `assets/medysim-learnings-logo.webp` — supplied MedySim Learnings logo, retained.
- Division logos are stored in `assets/` and reused consistently on cards and pages.

## Interaction
- Division and future-venture cards enlarge, rise above neighbouring cards and bring their imagery forward on hover/focus.
- Subject-specific custom desktop cursors are retained. Touch devices use the native pointer/touch interaction.
- Reduced-motion preferences are respected for the new photographic effects.

## Video hosting
The website is prepared for YouTube embeds. Add approved YouTube video IDs to the relevant showcase area when each demonstration is ready. Do not upload large video files to the GitHub Pages repository.

## Publish checklist
- Preview locally before replacing the live GitHub Pages files.
- Add approved YouTube IDs as projects become ready.
- Test mobile layout, navigation, contact forms and image loading.
- Contact forms currently use `mailto:` and do not store submissions.
- Privacy Policy and Terms are starter drafts and should be reviewed before public launch.

## Homepage v4 (futuristic edition)
- `index.html` now loads only `assets/home.css` + `assets/main.js` + `assets/home.js`. Other pages still use `styles.css`.
- Fonts are self-hosted in `assets/fonts/` (works offline).
- Logo: `dvs-artificial-intelligence-simulations-logo.svg` shows DVS with "Artificial Intelligence Simulations" on one line. `entersim-logo.svg` was invalid XML (unescaped &), which is why it never displayed; fixed. AutoSim logo redesigned, no longer cropped.
- New images: see `IMAGE-PROMPTS.md`.
- Adding YouTube videos: in `index.html`, paste a video ID or link into `data-youtube-id` (main stage) or `data-video-id` (each category button). Works over http(s), i.e. on GitHub Pages; embeds may not play when opened from a local folder.


## Version 2 changes
- Navigation now opens dedicated pages: `educational.html`, `autosim.html`, `entersim.html`, `ventures.html`, `work.html`, `contact.html`. No Contact Us button on the Contact page.
- New pages: `educational.html`, `engysim.html`, `ventures.html` (NewSim, RealSim, SocSim), `work.html`.
- AutoSim, EnterSim and EduSim heroes carry a looping 6-second-per-slide reel (`assets/reel-*.jpg`, `reel.css`, `reel.js`). These are animated image sequences, not video.
- The homepage globe now rotates (`assets/globe.js`, canvas over the hero image; honours reduced-motion).
- Website domain removed from all footers.
- YouTube: paste an ID or link into `data-youtube-id` / `data-video-id` on `index.html` or `work.html` (`assets/video.js`).
- NewSim covers only court-proven, sourced matters – legal review is recommended before launch.
## Version 3 changes
- Hero reels are now full-bleed animated backgrounds behind the page titles on every sub-page (Educational Content, EduSim, MedySim, EngySim, AutoSim, EnterSim, Future Ventures, Our Work, Contact), 6 seconds per slide, each with its own transition (wipe / iris / slide) and effect (speed streaks, scan lines, film flicker, focus pull).
- Interactive: moving the mouse shifts the image (parallax) and a cyan spotlight/grid follows the pointer. Click a progress segment to jump slides.
- EduSim is school-only; MedySim and EngySim have their own reels. New images: `reel-sch-*`, `reel-med-*`, `reel-eng-gears`.
- Hero "Discuss ..." button removed from EduSim, MedySim and EngySim (still at the bottom of each page).
- Cursor: every subject cursor now has a small white pointer arrow at the top-left; the click point is the arrow tip.

## Version 4: private video admin + Web & App Services
- `services.html`: Website Creation and Mobile App Creation, with enquiry form; linked in the menu, footer and homepage.
- Videos are now loaded from a private admin (see `dvs-admin-worker/SETUP.md`, delivered separately). Sections: Showreel, School (EduSim), Medical (MedySim), Engineering (EngySim), AutoSim, EnterSim, NewSim.
- Site side: `assets/config.js` (API address), `assets/videos-live.js`. Until the admin is set up, the "coming soon" placeholders stay.

## Version 6 changes
- Homepage shortened: hero, vision (reimagining education with AI simulations), clickable "Concepts in motion" tiles linking to division pages, and "Have an idea?".
- Removed: Our Work page/section, New Frontiers, Web & App band, Educational Content/Divisions sections from the homepage.
- "Web & App" is now **More Services** (Website Creation, App Development, Trainings on AI Simulations). New **Careers** page.
- Admin: Showreel section removed (the Our Work page no longer exists) – redeploy the worker.

## Version 7
- EngSim renamed EngySim (engysim.html, assets/engysim-*). Delete the old engsim.html and work.html from the repository.
- Homepage hero made slightly shorter.

## Version 8
- Home hero simplified (vision headline, one line, three pillars); globe moved down clear of the menu; buttons, duplicate paragraph and ticker removed.
- Child-page banners shortened and section spacing tightened.

## Version 9
- 'Experience it in motion' now sits directly above the About section on AutoSim, EnterSim, EduSim, MedySim and EngySim.

## Version 10
- Menu: Home, Catalogue (Educational Content, AutoSim, EnterSim, Future Ventures), Society First, More Services, Careers, Contact.
- New Society First section (`society.html` + five campaign pages `society-*.html`), each with its own animated banner and its own YouTube video area. Images: `assets/soc-*.jpg`.
- Homepage tiles are now the catalogue (5 tiles).
- The small arrow added to the mouse pointer in v2 has been removed; pointers are back to the original subject icons.
- Interactive 3D Heart (EduSim) pages are preserved untouched.

## Version 11
- Pointer is now a single blue arrow on every page (no subject icons).
- 3D Heart page embeds learnanatomy3d.com inside the page (iframe + attribution link) instead of opening their site.

## Version 12
- 3D Heart page: full-width viewer, credit strip/links/back button removed.
- Free member registration + sign-in (User ID and password) gates the 3D viewer: assets/auth.js, assets/auth.css, reusable on any page with a data-protected element.
- Requires the updated admin worker: set AUTH_SECRET, then wrangler deploy (see dvs-admin-worker/SETUP.md). Members are managed in the admin page.
- Note: the LearnAnatomy3D embed itself is public, so this sign-in is a registration gate, not a paywall. A paid version needs your own 3D models hosted behind the login.
- v12.1: logo emblem now reads DVS.
