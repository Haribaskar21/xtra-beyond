# XTRA Construct — Beyond the Blueprint

A responsive React homepage for a construction company. It follows the broad content flow of the supplied construction-site reference while using a distinct, calmer visual identity: deep navy, warm white and muted amber. The interface includes company information, service cards, project filtering, a construction process selector, testimonials, FAQs and a contact form.

## Technology
- React with JavaScript (JSX)
- Vite
- CSS (Grid, Flexbox, media queries and transitions)
- lucide-react icons


## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Installation
```bash
npm install
```

## Development command
```bash
npm run dev
```
Vite normally serves the site at `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```
The production output is written to `dist/`.

## Dependencies
- `react`, `react-dom` — UI rendering and state
- `vite`, `@vitejs/plugin-react` — development server and production bundling
- `lucide-react` — interface icons

## Environment configuration
No environment variables are required. Google Fonts and Unsplash images are loaded from external URLs. If you self-host those assets, update the font links in `index.html` and image URLs in `src/main.jsx`.

## API documentation
This is a frontend-only project and currently has no API endpoints. The contact form uses native browser validation and shows a local confirmation message; it does not send or persist enquiries. A production implementation could submit the form to `POST /api/enquiries` with `name`, `email`, `service`, `budget` and `message` fields, then display the server response. That endpoint is a proposed integration, not implemented in this repository.