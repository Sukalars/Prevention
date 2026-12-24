# Identity Theft: Interactive Attack Simulation

**MCD1740 Assignment 4 — Cyber Safety Campaign (Educational Use Only)**

An interactive, single-page educational web simulation designed to help beginner students recognize how identity theft occurs at a high level, spot phishing red flags in a safe mock email, and compare individual versus organisational consequences.

## Safety Notice

This project is a **100% safe educational simulation**:
- No data is collected, stored, or transmitted.
- No external URLs, forms, password inputs, or tracking scripts are included.
- All buttons and email hotspots run purely locally in the browser to display educational feedback.
- The simulated phishing sender uses the RFC 2606 reserved `.example` domain (`monash-verify-portal.example`), which cannot resolve to a real site.

## Files Included

- `index.html` — Page structure and accessible semantic markup for the interactive simulation.
- `styles.css` — Responsive black-background theme with white Arial font across the entire page and a unified blue color scheme.
- `script.js` — Client-side logic for the 4-stage attack timeline, red flag hotspot inspector, action choice feedback, and impact view toggle. *(Note: `script.js` is used instead of `script.exe` because web browsers execute JavaScript `.js` files safely on the client side; Windows `.exe` executables cannot run inside browsers or be hosted on Google Sites.)*
- `README.md` — Project documentation, setup steps, and assignment notes.

## How to Run Locally

1. Extract all files from the ZIP archive into a single folder.
2. Keep `index.html`, `styles.css`, and `script.js` in the same directory.
3. Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, Safari).

No build tools, package managers, or internet connection are required.

## Publishing / Embedding Checklist (Before You Submit)

- [ ] Replace `[Your Name]` in the bottom credits card of `index.html` with your name as the Attack creator.
- [ ] Replace or update the simulated email persona details if needed for your team's scenario.
- [ ] Link your partner's **Prevention and Protection** demonstration where noted.
- [ ] Add credible, verified sources (e.g., ACSC / Scamwatch / government cyber safety guides) to your **References** page.
- [ ] Keep all initial prompts, refinement prompts, and relevant AI outputs documented on your **AI Prompts** page.
- [ ] Test every stage card, email flag hotspot, action button, reset button, and impact toggle inside Google Sites.

## Use of Generative AI

Generative AI was used to help draft, structure, and code this safe educational web demonstration. Before publishing:
- Review every explanation and statistic against credible sources and correct anything inaccurate or unclear.
- Document your full prompting and refinement process (not just the final output) on your dedicated **AI Prompts** page.
