# SLSU BS AI–NLP — BREAKPOINT

A standalone, two-page academic design prototype. Built entirely with HTML5, CSS3, and vanilla JavaScript. No dependencies, build process, or server required.

## Run
1. Extract the ZIP archive.
2. Open `index.html` in a current browser (Chrome, Edge, Firefox, or Safari).
3. Use the navigation to explore the homepage and `about.html`.

## Structure
```
slsu-ai-nlp/
├── index.html             # Program landing page
├── about.html             # BREAKPOINT agency and team
├── css/
│   └── style.css          # Shared layout, responsive styles and animations
├── js/
│   └── script.js          # Navigation, NLP demo, curriculum, careers, dialog
└── assets/
    ├── images/
    │   ├── slsu-logo.webp
    │   ├── program-logo.webp
    │   ├── breakpoint-logo.webp
    │   └── student-model.webp
    └── fonts/
        └── README.txt
```

## Customize
- Replace the four sample team slots in `about.html` with actual member names, roles, biographies, and personal logos. Add or remove entries to match the real team. For a personal logo, replace the contents of `.member-mark` with an `<img src="assets/images/member-logo.webp" alt="Member name logo">` and place the file in the images directory.
- Edit curriculum and career text directly in `index.html`. Career details are read from the HTML by JavaScript. Edit the `diagrams` array in `script.js` to change the conceptual curriculum illustrations.
- Edit the three NLP examples in `script.js`. The results are predefined educational interpretations, not actual AI output.
- Edit the admission section and dialog in `index.html` only after confirming official requirements. The QR placeholder is deliberately not scannable. No real application form or submission is present.
- The supplied branding and portrait are included unchanged. Typography uses installed fonts or system fallbacks, so the site runs offline. The official university website link requires an internet connection.

## Reference direction
The supplied brief guided the design. Harvard GSD's academic information hierarchy, the Moth Design Stanford Digital Economy Lab case study's structured typography and human-centered direction, and CMU's program information organization informed the editorial approach. The supplied Stutte Behance page could not be accessed during development. No source site was copied.

## Notice
Academic promotional prototype for a simulated campaign, not an official admissions service. Curriculum pillars, career descriptions, and admission information are illustrative.

## Validation
Both pages were rendered in an isolated Chromium document at 1440×900, 768×1024, 390×844 and 320×640. All three NLP samples, all six curriculum topics, all six career profiles, the admission dialog, mobile menu, no-JavaScript fallback and local link targets passed checks. No horizontal overflow was detected at the tested sizes. Direct file/localhost navigation was blocked by the test browser's environment, so page-to-page links were checked structurally rather than by navigating between files. The site does not require a server in a normal browser.
