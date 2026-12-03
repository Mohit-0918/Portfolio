# Mohit Sharma Portfolio

A single-page portfolio for an SAP techno-functional consultant and software engineer with 2+ years of experience across SAP Quality Management, applied AI, and enterprise application development.

## Portfolio focus

- SAP QM build and Application Management Services work involving work orders and notifications.
- Intermediate ABAP, BAdI enhancements, and RESTful ABAP.
- AI agents built for a custom SAP QM domain, with model capabilities matched to business use cases.
- Angular and Node.js applications for transport and shipment workflows, using purchase-order data from SAP.
- AWS and Jenkins in the application delivery toolkit.

The portfolio distinguishes professional experience areas from independent projects. Company names, dates, and outcome metrics are intentionally not stated until verified details are available.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm start
```

Create a production build with:

```sh
npm run build
```

Run the test suite with:

```sh
npm test -- --watchAll=false
```

## Main source files

- `src/components/Banner.js` contains the professional introduction.
- `src/components/Experience.js` summarizes SAP QM, AI-agent, and logistics work.
- `src/components/Skills.js` groups core skills by application area.
- `src/components/Projects.js` lists independent projects.
- `src/components/Contact.js` contains the contact form.
- `src/CSS/Portfolio.css` defines the portfolio-wide visual system and responsive rules.

## Contact configuration

The browser form currently posts to the hosted service configured in `src/components/Contact.js`. `Server.js` is a separate Express/Nodemailer endpoint and requires `EMAIL_USER` and `EMAIL_PASS` environment variables; its `/Contact` route is not currently the endpoint used by the browser form.
