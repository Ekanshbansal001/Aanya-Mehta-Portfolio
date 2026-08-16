# Dr. Aanya Mehta — Demo Doctor Portfolio

A fictional, premium dermatology-practice website built as a **demo** to show doctors
what a professional digital portfolio can look like. **Dr. Aanya Mehta is not a real
person** — her name, qualifications, address, phone number, email, and social handle
are all invented for demonstration purposes only.

## Files

```
index.html   — all page markup and content
style.css    — all styling (design tokens, layout, responsive rules, animations)
script.js    — all interactivity (nav, scroll reveal, toasts, image fallback)
README.md    — this file
```

No build step, no dependencies to install, no backend required.

## How to view it locally

Just open `index.html` in a browser. For the smoothest experience (so relative
paths and fonts behave exactly like they will online), serve the folder with a
simple local server, e.g.:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## How to publish on GitHub Pages

1. Create a new GitHub repository (public).
2. Upload all four files (`index.html`, `style.css`, `script.js`, `README.md`)
   to the **root** of the repository — don't put them in a subfolder.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
5. Choose the `main` branch and `/ (root)` folder, then **Save**.
6. GitHub will give you a live URL (usually `https://<username>.github.io/<repo-name>/`)
   within a minute or two.

No further configuration is needed — the site is fully static.

## Notes for reuse with a real doctor

- Replace the fictional name, qualifications, timeline, contact details, and
  location with the real doctor's information.
- Swap the Unsplash placeholder images for the doctor's own professional
  photography and clinic imagery.
- Remove the demo banner strip, the "DEMO PROFILE" badge, and the toast
  messages in `script.js` (`demoMessages`) once real details are in place.
- Update the WhatsApp, call, email, and Instagram links in `index.html` to the
  real clinic's details.
