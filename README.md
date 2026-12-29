# Workbench Portfolio

Yashraj Rastogi · Full-Stack & Applied AI Engineer · Lucknow, India

A retro desktop portfolio built with React and esbuild. Wake the CRT for shortcuts, pick a floppy disk for an interactive case study or explore the desk as folders, cassettes or a compact list. The keyboard playground uses Matter.js to turn tools into draggable keys.

## Local development

Use Node.js 22 or newer and npm. Development happens directly on `main`.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. Refresh after edits to see changes. The server compiles JavaScript on request. No API keys or database are required.

## Checks and deployment

```sh
npm run check
```

This runs the component and content tests and builds the static site in `dist/`. Use `npm run format` to format the source. On Vercel, use the Other preset, build with `npm run build` and serve `dist`. A static host can serve the same directory.

For browser tests, install Chromium once with `npx playwright install chromium`, then run `npm run test:e2e`. Set `CHROMIUM_PATH` to use an existing Chromium executable.

## Personalize

| File | What to change |
| --- | --- |
| `src/profile.jsx` | Contact details, highlights, skill examples, case study copy and project links |
| `src/app.jsx` | Introduction, bio, animated desktop, search, navigation and footer |
| `src/objects.jsx` | Profile photograph, reverse ID card and résumé printer |
| `src/feedback.jsx` | Sound switch and mechanical Web Audio effects |
| `src/trace.jsx` | Step-by-step explanations linked to each demo’s current state |
| `src/lamp.jsx` | Theme switch and persisted night mode |
| `src/shortcuts.jsx` | Keyboard navigation, key guide and browser preferences |
| `src/drive.jsx` | Disk shelf, pointer input and Drive A insertion animation |
| `src/desk.jsx` | CRT shortcuts, project views and the project inspector |
| `src/archive.jsx` and `src/archive.json` | Awards, credentials and software catalog |
| `src/window.jsx` | Shared title bar, window bounds, keyboard movement and expand controls |
| `src/case.jsx` | Interactive project examples and the project window |
| `src/console.jsx` | Portfolio commands, history and GitHub commit snapshots |
| `src/showcase.jsx` | Screenshot tours and project architecture |
| `src/sandbox.jsx` | Keyboard layout, drag behavior, gravity and collisions |
| `public/style.css` | Colors, type, responsive layout, reduced motion and hardware details |
| `public/index.html` | Page title, search snippet and link preview metadata |
| `public/assets/` | Original computer artwork, profile photo and project screenshots |
| `public/Yashraj-Rastogi-Resume.pdf` | One-page résumé |
| `build.mjs` | Static asset copying, JavaScript bundles, code splitting and dependency notices |

Before sharing a public version, review the displayed email address, availability, profile photo, credentials, résumé and project URLs. A link copied on a private deployment keeps the access restrictions of that deployment.

## Explore

- Choose Recruiter view or open `?view=recruiter` for a shareable summary. The main portfolio remains the default.
- At `#awards`, inspect a trophy or filter the searchable credential drawer by badges and certificates.
- Try chai in the terminal to discover its alternate color scheme.
- Each featured case includes a nine-second silent WebM with three captioned states captured from the local interactive example. These use sample data. Playback starts on request and pauses when collapsed.

- Search for Terminal in Quick Find or visit `#terminal`. Type help, about, projects, skills, resume, contact or clear. Up and Down recall commands. Commands are local and never execute shell code.
- The GitHub panel links to saved commits in four featured repositories. Refresh queries the public GitHub API for the latest commit by yashraj-rastogi on each default branch. A failed refresh keeps the last complete result.
- Choose a screen in the MuneemJi or RevGuard tour to inspect it. Open the image to see the original capture.

- Use the speaker beside Quick Find to enable mechanical sound effects for this visit. The page starts silent and generates the sounds locally after you opt in.
- Scroll to reveal the section titles and disk labels. The transitions use native scroll timelines where supported. Reduced motion keeps the artwork still.
- Click the desk lamp in the header to switch between daylight and night mode. The browser remembers the setting.
- Hover over the illustrated keyboard for P (Projects), A (About), R (Résumé) and C (Contact). Turn off single-key navigation in Quick Find. Try clicking the smile sticker on the case.
- Click the computer to open the desktop. Choose Find or use Ctrl/⌘ + K. Try “Java”, “payments”, “AI” or “Planlyyy”. Use the arrow keys, Enter and Escape to navigate.
- Drag a disk to Drive A or tap it to load a case study. Escape cancels the animation. Enter, reduced motion and the List layout open the project immediately.
- Switch between the disk shelf and the text list. Each case has a direct URL, for example `#work/muneemji`, `#work/revguard`, `#work/crisis-os` or `#work/medeasy`.
- On desktop, drag a title bar or focus the move button and use arrow keys. Click that button or press Home there to center. Double-click the project title bar to expand or restore it.
- Try a stock reversal, replay a payment notification, change a room’s status or toggle preference memory in MedEasy. Each example keeps sample state locally while its window is open. No real orders, payments, emergency messages, recordings or model requests are generated.
- Open **Trace this example** inside a case study and follow the three steps. Leave it open while changing the sample to see how the result changes.
- Flip the photo in About for the developer ID. Click the printer in Contact to download the one-page résumé.
- In Playground, click, tap or keyboard-select a key for a real use case. Drag a key or use Shuffle, Drop, Pause and Reset to explore the physics. Motion only starts on interaction. The page respects the operating system’s reduced motion setting.

## Evidence and scope

The [MuneemJi engineering notes](https://github.com/yashraj-rastogi/muneemji/blob/main/docs/ENGINEERING.md) describe an in-memory stock calculation benchmark. The [RevGuard test notes](https://github.com/yashraj-rastogi/RevGuard/blob/main/docs/PORTFOLIO.md) describe a local emulator replay test. These measurements do not represent production traffic. VoiceGuard’s ranking refers to the competition. The certificate records Top 2%.

## Design references and libraries

- [Awwwards portfolio gallery](https://www.awwwards.com/websites/portfolio/), [Clawfolio](https://www.awwwards.com/sites/clawfolio) and [Zuppo](https://www.awwwards.com/sites/zuppo) inspired the emphasis on tactile objects and discovery.
- [Yuliia Porokhniava’s portfolio on Dribbble](https://dribbble.com/shots/27963606-Yuliia-Porokhniava-UX-UI-Designer-Portfolio-Website) informed the large type and restrained layout.
- [21st.dev command palette](https://preview.21st.dev/%40uvain/components/command-menu-palette), [dock](https://preview.21st.dev/%40ruixen.ui/components/dock) and [Aceternity 3D Card](https://ui.aceternity.com/components/3d-card-effect) provided interaction references. The computer, animated pixel face, disk artwork and keyboard are custom to this site.
- React, Radix UI Dialog, Tabs and Tooltip, cmdk, Motion for React, Matter.js and Lucide React power the interface. Anton, DM Sans, Geist Mono and Caveat are served locally. The build writes dependency notices to `dist/vendor/licenses.txt`.


## Production configuration

The default build is a private, noindex preview. Set `SITE_URL` to the public HTTPS origin on production only, or let the Vercel production build use `VERCEL_PROJECT_PRODUCTION_URL`. Check canonical and preview image URLs after building. Rebuild when changing environment settings.

- Contact opens the visitor’s email app by default. For direct delivery deploy `api/contact.js` on Vercel, set `CONTACT_ENABLED=true`, `CONTACT_FROM` to a verified Resend sender and `RESEND_API_KEY` as a server secret. Set a request limit for POST /api/contact in the hosting firewall before enabling public traffic. The recipient is fixed in the function. A 202 means accepted by the provider. Mailbox delivery still needs checking.
- Analytics is off by default. To enable Vercel Web Analytics, enable it in the production project and set `ANALYTICS_PATH` to the same-origin script path provided by that project. The script is omitted on builds without a public origin and skipped for Do Not Track or Global Privacy Control. No contact fields are passed to analytics.
- On the homepage, the keyboard physics bundle loads near Playground. Quick Find and case windows load on demand. The four sample videos are in `public/assets/`. Keep their filenames and update the displayed duration and captions when replacing them.

## Launch checks

Vercel uses the repository root and the checked-in `vercel.json`. Leave manual build and output overrides disabled. The build runs tests, generates both pages and checks the packaged résumé, project links, videos, share image and indexing rules. An inherited SITE_URL is ignored on Vercel preview builds. A robots directive does not restrict access. Use deployment protection for confidential previews.

For a local production rehearsal and a read-only check after launch, substitute the final domain below.

```sh
SITE_URL=https://example.org npm run check
npm run verify:launch -- https://example.org
```

Use the homepage for the full experience and `/recruiter/` for applications. The latter renders at build time and works without JavaScript. Older `?view=recruiter` links remain supported. Test email delivery separately when enabled. The launch check never submits a message.
