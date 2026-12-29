# NOVARA — React Website

A responsive lifestyle/e-commerce landing page built with React and Vite.

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract this ZIP.
2. Open the `novara-react` folder in VS Code.
3. Open the terminal in that folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Create a production build
```bash
npm run build
```
The production files will be created in the `dist` folder. For Vercel, import this project from GitHub; the framework preset is Vite and the build command is `npm run build`.

## Main files
- `src/main.jsx` — page sections, product data, menu and bag interactions.
- `src/style.css` — responsive design and styling.
- `index.html` — page title and HTML entry point.
