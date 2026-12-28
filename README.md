# Pratyush Deoghare · Portfolio

This is a single-page React and Vite portfolio for software engineering, machine learning, data science and analytics. The production build renders the content to HTML first. React activates the project galleries, filters, arcade, mobile menu and contact controls. Sections such as `/#work`, `/#skills` and `/#resume` have direct links.

## Motion and games

Snow is part of the background throughout the site. Small screens display fewer crystals. The crystals stay visible and still when the device requests reduced motion. The achievement cards react to hover and touch. The contact illustration animates while in view.

Select **Play games** on the homepage to open the Arcade. Press Escape or use the close button to leave.

| Game | How to play |
| --- | --- |
| Orbit Hop | Tap, click, or press Space to swap tracks. Collect 12 turquoise crystals while dodging red mines. The quickest finish is saved locally. |
| Cache Match | Flip tiles to find the six matching pairs. |
| Packet Rush | Use the arrow keys, mouse, or touch to catch packets and avoid bugs for 30 seconds. |

The browser stores your best Orbit Hop time locally when storage is available. The game still works with storage disabled.

## Run locally

Use Node 22.12+ or Node 24 and npm. In this directory, run

```sh
npm ci
npm run dev
```

## Standalone preview

```sh
npm run portable
```

Open the resulting `Pratyush-Portfolio.html` in a browser with JavaScript enabled. It includes the illustrations, 20 project images, fonts, games, audio and original PDF. It works offline without a server. Links to external websites require internet access. The contact form in this file prepares a draft in the visitor’s email app.

## Build and deployment

```sh
npm run lint
npm run build
npm run preview
```

For the existing Vercel project, use the Vite preset, build command `npm run build` and output directory `dist`. Serve the contents of `dist/` from the domain root over HTTP or HTTPS. The prebuilt site ZIP contains these files at its root with the public EmailJS browser settings included. The source ZIP excludes local environment files. Use the standalone preview to open the site directly from disk.

## Contact

The copy button and email link work independently of EmailJS. Without configuration the form prepares an email draft. For direct sending, use the existing EmailJS settings. For local development copy `.env.example` to `.env.local`. Set the same variables in Vercel before rebuilding.

| Variable | Value |
| --- | --- |
| `VITE_APP_EMAILJS_SERVICE_ID` | Connected mail service ID |
| `VITE_APP_EMAILJS_TEMPLATE_ID` | Portfolio contact template ID |
| `VITE_APP_EMAILJS_PUBLIC_KEY` | Browser public key |

The template receives `name`, `email`, `message`, `from_name` and `reply_to`. Keep the destination address fixed in the template. Check the allowed origins for the production domain in EmailJS. All `VITE_` values are public browser settings. Never use a private key here.

## Browser checks

```sh
npx playwright install chromium
npm test
```

Alternatively, set `CHROMIUM_PATH` to an installed Chromium executable. The tests use the production build on a local port and cover desktop and phone navigation, the galleries, PDF downloads, filters, games, audio and contact states. Email responses are simulated. Actual delivery depends on the connected service and template.

## Updating the site

- `src/components/Highlights.jsx` holds the four headline metrics and their pixel icons. The five featured case studies are a selection from the full portfolio.
- `src/components/CityMail.jsx` and `city-mail.css` draw the animated city and winged letter. `src/sections/Achievements.css` defines the individual card colors, glints and sparkles.
- `src/projects.js` sets the project order, text, demo and repository links, filters and gallery captions. `public/projects/` has the four supplied images per project, a 960-pixel cover and 192-pixel thumbnails. The main page loads smaller previews. The gallery loads a full-size frame when selected.
- `src/sections/Work.jsx` supports keyboard navigation, swipe, click to zoom and drag to pan. The timeline uses native scrolling and CSS. Unsupported browsers show the same work without the progress effect.
- `src/sections/Arcade.jsx` contains Cache Match and Packet Rush. The third game lives in `src/sections/OrbitHop.jsx`. Both action games run their animation loop only while playing and automatically pause if you leave the tab.
- `src/credentials.js` and `src/sections/Profile.jsx` contain credentials, skills and awards. Credentials with missing or mismatched verification links are shown as text.
- `public/Pratyush_Resume.pdf` is the original supplied SDE résumé, including its contact information and education. Replace this file when the résumé changes.
- `src/index.css` defines the dark palette, responsive layout and motion preferences. `public/art/studio.webp` is the studio illustration. `public/night.mp3` is an original, opt-in instrumental loop. The studio pauses animations when offscreen. Snow density, crystal design and drift are controlled by `src/components/Snow.jsx` and `src/components/snow.css`.
- `index.html` holds the canonical domain and social metadata. Local font and library notices are in `public/third-party-notices.txt`.
