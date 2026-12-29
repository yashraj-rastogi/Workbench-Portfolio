# The Workbench · Yashraj Rastogi

A portfolio built around the objects on a developer’s desk. The smiling computer opens a keyboard-accessible finder, the disks hold project case studies and the keyboard turns the technical stack into a physics playground.

## Preview the finished build

The ready-to-serve website is in `dist/`. From the extracted directory, run the following with Python 3 and open [the preview](http://localhost:8080/).

```sh
python -m http.server 8080 --directory dist
```

Use an HTTP server so the browser can load JavaScript modules. There are no application credentials, paid APIs, background jobs or database connections to configure.

## Edit and rebuild

Use Node.js 22 or newer and npm. The dependency lockfile is included.

```sh
npm ci
npm run build
```

After editing the source, build again. Run `npm run format` to format the editable code. To deploy on Vercel, select the Other preset, run `npm run build`, and set the output directory to `dist`. A static file host can also serve the contents of this directory directly. Keep the chunks, assets, fonts, licenses and résumé together.

## Personalize

| File | What to change |
| --- | --- |
| `src/profile.jsx` | Contact details, highlights, skill examples, case study copy and project links |
| `src/app.jsx` | Introduction, bio, animated desktop, disk view, search, navigation and footer |
| `src/case.jsx` | Interactive project examples and the project window |
| `src/sandbox.jsx` | Keyboard layout, drag behavior, gravity and collisions |
| `public/style.css` | Colors, type, responsive layout, reduced motion and hardware details |
| `public/index.html` | Page title, search snippet and link preview metadata |
| `public/assets/` | Original computer artwork, profile photo and project screenshots |
| `public/Yashraj-Rastogi-Resume.pdf` | One-page résumé |
| `build.mjs` | Static asset copying, JavaScript bundles, code splitting and dependency notices |

Before sharing a public version, review the displayed email address, availability, profile photo, credentials, résumé and project URLs. A link copied on a private deployment keeps the access restrictions of that deployment.

## Explore

- Click the computer or use Ctrl/⌘ + K. Try “Java”, “payments”, “AI” or “Planlyyy”. Use the arrow keys, Enter and Escape to navigate.
- Switch between the disk shelf and the text list. Each case has a direct URL, for example `#work/muneemji`, `#work/revguard`, `#work/crisis-os` or `#work/voiceguard`.
- Try a stock reversal, replay a payment notification, change a room’s status or compare two generated waveform drawings. Each example keeps sample state locally while its window is open. No real orders, payments, emergency messages, recordings or model requests are generated.
- In Playground, click, tap or keyboard-select a key for a real use case. Drag a key or use Shuffle, Drop, Pause and Reset to explore the physics. Motion only starts on interaction. The page respects the operating system’s reduced motion setting.

## Evidence and scope

The [MuneemJi engineering notes](https://github.com/yashraj-rastogi/muneemji/blob/main/docs/ENGINEERING.md) describe an in-memory stock calculation benchmark. The [RevGuard test notes](https://github.com/yashraj-rastogi/RevGuard/blob/main/docs/PORTFOLIO.md) describe a local emulator replay test. These measurements do not represent production traffic. VoiceGuard’s ranking refers to the competition. Its portfolio example is a visual illustration.

## Design references and libraries

- [Awwwards portfolio gallery](https://www.awwwards.com/websites/portfolio/), [Clawfolio](https://www.awwwards.com/sites/clawfolio) and [Zuppo](https://www.awwwards.com/sites/zuppo) inspired the emphasis on tactile objects and discovery.
- [Yuliia Porokhniava’s portfolio on Dribbble](https://dribbble.com/shots/27963606-Yuliia-Porokhniava-UX-UI-Designer-Portfolio-Website) informed the large type and restrained layout.
- [21st.dev command palette](https://preview.21st.dev/%40uvain/components/command-menu-palette), [dock](https://preview.21st.dev/%40ruixen.ui/components/dock) and [Aceternity 3D Card](https://ui.aceternity.com/components/3d-card-effect) provided interaction references. The computer, animated pixel face, disk artwork and keyboard are custom to this site.
- React, Radix UI Dialog, Tabs and Tooltip, cmdk, Motion for React, Matter.js and Lucide React power the interface. Anton, DM Sans, Geist Mono and Caveat are served locally. The build writes dependency notices to `dist/vendor/licenses.txt`.

