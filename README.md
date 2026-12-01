# Mienatta Limited landing page

A responsive React + Vite landing page built with JavaScript. It is intentionally component-based and content is separated from layout so you can easily customise it in VS Code.

## Requirements
- Node.js 18+ (Node 20 LTS recommended)
- npm

## Run locally
1. Extract the ZIP file.
2. Open the `mienatta-landing-page` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production-ready website will be generated in the `dist` folder.

## Where to customise

- `src/data.js` — company name, email, phone, location, services and sector descriptions.
- `src/App.jsx` — page sections and component structure.
- `src/styles.css` — colours, spacing, typography, responsive layout and visual styling.
- `index.html` — page title and SEO description.

## Important before publishing
- Replace the placeholder email and phone number in `src/data.js`.
- Confirm the company name, legal details and all claims before publishing.
- Add your official logo and social media links if available.
- The contact form currently opens the visitor's default email application using a `mailto:` link. To receive submissions directly on a server, connect it to your own API or a form service.
- The page describes areas of interest and partnership ambitions; it does not claim existing manufacturing, distribution or regulatory approvals.

## Suggested next additions
- A downloadable company profile PDF.
- A dedicated partnership opportunities page.
- Case studies or partner logos once you have permission to publish them.
