# Ajay Alle — Personal Portfolio

[![Quality CI](https://github.com/ajayalle/ajayalle-portfolio/actions/workflows/regression.yml/badge.svg?branch=main)](https://github.com/ajayalle/ajayalle-portfolio/actions/workflows/regression.yml)

> Building practical software, intelligent applications and real-world systems.

[View the live portfolio](https://ajayalle.vercel.app) · [LinkedIn](https://linkedin.com/in/alle-ajay)

[Portfolio walkthrough](docs/DEMO.md) · [Privacy and rights review](docs/PRIVACY.md) · [GitHub projects](https://github.com/ajayalle?tab=repositories)

## Overview

My personal portfolio presents my engineering journey, technical interests, academic projects, experience, education, certifications and professional contact information. It reflects my focus on AI/ML, computer vision, Python, software development, IoT and embedded systems.

## Website features

- Responsive navigation and interactive engineering journey
- Technical skills, project showcases and project detail dialogs
- Experience, education and certification sections
- Resume and downloadable certification documents
- Interactive developer mode and AI assistant interface
- Contact form with submission status feedback

## Published project repositories

| Project | Repository |
| --- | --- |
| Student Performance Analytics | [Python analytics](https://github.com/ajayalle/student-performance-analytics) |
| Battery Test Bench Simulator | [Streamlit simulator](https://github.com/ajayalle/battery-test-bench-simulator) |
| MAP Bookstore | [Frontend demo](https://github.com/ajayalle/map-bookstore-frontend) |

The portfolio's Wi-Fi attendance, gesture automation, Verilog adder and smaller Python builds have case studies, but corresponding source repositories were not present in the current public repository inventory. The site therefore labels its GitHub profile and repository-directory links accurately rather than implying that they lead to individual project source code.

## Technology stack

| Layer | Implementation |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS in `portfolio.css` and contact-specific stylesheets |
| Interactivity | Vanilla JavaScript in `portfolio.js`, `analytics.js` and `contact.js` |
| Typography | Google Fonts |
| Contact | FormSubmit AJAX integration |
| AI assistant | Frontend integration with `/api/ai` |
| Analytics | Optional GoatCounter interaction tracking |
| Hosting | Vercel (live portfolio URL) |

## Run locally

Clone the repository and start a simple local HTTP server:

```bash
git clone https://github.com/ajayalle/ajayalle-portfolio.git
cd ajayalle-portfolio
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. Python is only used for the optional local server; the portfolio frontend does not require Python packages or a Node build step.

The static page and bundled assets can be inspected locally. External fonts, contact submissions and analytics depend on external services. The AI endpoint implementation is not included in the current repository, so the local static server cannot provide that API. Do not assume the hosted integrations work simply because the frontend loads.

## Repository structure

```text
ajayalle-portfolio/
├── index.html           # Markup and script/style references
├── portfolio.css        # Main stylesheet
├── contact-reference.css
├── contact-concept.css  # Contact styling overrides (original cascade order)
├── portfolio.js         # Navigation, project dialogs, AI and developer mode
├── analytics.js         # Optional interaction tracking
├── contact.js           # Contact form integration
├── tests/               # Node regression tests
├── aa-logo.png          # Brand asset
├── ajay-portrait-*.png  # Portrait assets
├── *.pdf                # Resume and certification documents
└── README.md
```

## Tests

Run `node --test tests/ai-assistant.test.cjs` with Node.js 20 or newer.

## Application overview

```mermaid
flowchart TD
    A[Browser] --> B[Static portfolio page]
    B --> C[Project and certificate dialogs]
    B --> D[Developer mode]
    B --> E[AI assistant interface]
    E --> F["/api/ai (separate backend)"]
    B --> G[Contact form]
    G --> H[FormSubmit service]
    B --> I[Optional analytics]
```

## Deployment and maintenance

The live portfolio is hosted on Vercel. This repository does not contain the AI backend or a deployment configuration file; check the hosting project's configuration separately before changing integrations or deployment settings.

Keep relative asset paths intact when moving or renaming files. Review PDF documents for personal information before publishing. Do not add API keys, credentials or other secrets to frontend code or public repository files.

## Connect with me

- [Portfolio](https://ajayalle.vercel.app)
- [LinkedIn](https://linkedin.com/in/alle-ajay)
- [GitHub profile](https://github.com/ajayalle)

---

**Learn. Build. Improve.**

## Continuous integration

CI runs ESLint correctness rules, static local asset and JavaScript syntax checks, Node regression tests and npm audit of development-only lint tooling. The website has no npm runtime dependencies; external CDN scripts, fonts, hosted APIs and Vercel services are outside this audit. The lint package is isolated under `ci/` to preserve static hosting behavior. npm resolves the tool dependency tree on each run; a committed lockfile is still needed for fully reproducible tooling.

The badge reports the actual workflow status for `main`.

## Licensing and privacy

No explicit open-source license is included. The website source, personal images, resume and third-party-issued certificates require separate rights and privacy review. See [the privacy and rights review](docs/PRIVACY.md). No new public-use rights are granted by this documentation.
