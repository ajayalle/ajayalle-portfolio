# Ajay Alle — Personal Portfolio

> Building practical software, intelligent applications and real-world systems.

[View the live portfolio](https://ajayalle.vercel.app) · [LinkedIn](https://linkedin.com/in/alle-ajay)

## Overview

My personal portfolio presents my engineering journey, technical interests, academic projects, experience, education, certifications and professional contact information. It reflects my focus on AI/ML, computer vision, Python, software development, IoT and embedded systems.

## Website features

- Responsive navigation and interactive engineering journey
- Technical skills, project showcases and project detail dialogs
- Experience, education and certification sections
- Resume and downloadable certification documents
- Interactive developer mode and AI assistant interface
- Contact form with submission status feedback

## Technology stack

| Layer | Implementation |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS, embedded in `index.html` |
| Interactivity | Vanilla JavaScript, embedded in `index.html` |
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
├── index.html           # Markup, styles and JavaScript
├── aa-logo.png          # Brand asset
├── ajay-portrait-*.png  # Portrait assets
├── *.pdf                # Resume and certification documents
└── README.md
```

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
