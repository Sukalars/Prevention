# Preventing Malware Attacks — Interactive Classroom Demonstration

**Topic:** *Malware: Malicious software like viruses, worms, and trojans designed to damage or secretly infiltrate computer systems.*

## Overview
This interactive, browser-based classroom simulation demonstrates **defence-in-depth** against malware—including viruses, worms, and trojans. It helps students explore how layered security controls work together so that if one defence fails, another can detect, contain, or stop the attack.

Everything runs locally in the browser using HTML, CSS, and JavaScript. **No real malware, exploits, scripts, or harmful payloads are included, and no real files or system settings are accessed or changed.**

## Features
- **Title & Introduction Interface:** Clear topic heading, subtitle, **Key idea** callout box, and quick-action toolbar (**Show Weak Security**, **Apply Recommended Controls**, and **Reset**).
- **Attack Path and Security Layers:** Four visual stage cards (**1. Delivery & Entry**, **2. Endpoint Execution**, **3. Network Spread**, and **4. System Integrity & Recovery**) linked to toggleable security controls.
- **Choose the Defences:** Six interactive checkboxes covering email/download/USB controls, patching & hardening, network segmentation, least privilege, antimalware & behaviour monitoring, and offline backups.
- **Test the Defence:** Evaluates the selected controls and explains where the simulated malware attack is interrupted—or warns if it passes through all four stages.
- **Security Readiness Sidebar:** Live **Defence Score** (`0%`–`100%`) with blue progress bar, **Defence-in-Depth Principle** explanation and status legend, and an interactive **Student Check** quiz.

## Project Structure
- `index.html` — Page structure and semantic markup for the demonstration.
- `styles.css` — Black background, white Arial typography, and shades-of-blue responsive layout.
- `script.js` — Client-side defence toggles, preset buttons, attack-path testing, Defence Score, and Student Check logic.
- `README.md` — Project overview, local viewing instructions, and GitHub Pages guide.

## How to View Locally
Do **not** open `index.html` directly from inside the `.zip` archive viewer, or your browser will load it without `styles.css` and `script.js` (appearing as plain white unstyled text).
1. Extract all files from this ZIP archive into a single folder.
2. Confirm `README.md`, `index.html`, `script.js`, and `styles.css` sit together in that same folder.
3. Double-click `index.html` inside the extracted folder.

## How to Publish on GitHub Pages
1. Create a new public repository on GitHub (for example, `malware-defence-simulator`).
2. Extract this ZIP file first, then upload all four files (`README.md`, `index.html`, `script.js`, `styles.css`) directly to the **root** of the repository.
3. Commit the files to the `main` branch.
4. Go to **Settings → Pages** in your GitHub repository.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
6. Wait 1–2 minutes for GitHub Pages to build. Your live URL will appear at the top of the Pages settings page.
