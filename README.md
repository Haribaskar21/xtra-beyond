# XTRA Construct — Beyond the Blueprint

A responsive React homepage for a construction company. It follows the broad content flow of the supplied construction-site reference while using a distinct, calmer visual identity: deep navy, warm white and muted amber. The interface includes company information, service cards, project filtering, a construction process selector, testimonials, FAQs and a contact form.

## Technology
- React with JavaScript (JSX)
- Vite
- CSS (Grid, Flexbox, media queries and transitions)
- lucide-react icons

No TypeScript, Next.js, backend or database is used.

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

## Deployment
### Vercel
1. Push the project to a GitHub repository.
2. Import the repository in Vercel.
3. Select **Vite** (or Other), set build command to `npm run build` and output directory to `dist`.
4. Deploy. No environment variables are required.

### Netlify
1. Import the GitHub repository.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Deploy. No environment variables are required.

## Assumptions
- The requested deliverable is the homepage, not a complete multi-page website.
- The page should preserve the construction-company subject and key homepage content while having a distinct visual design.
- Company statistics, projects, testimonials, partner names, email and phone are illustrative placeholders. Replace them with accurate details before submission.
- External construction/architecture photography is representative and is not claimed to be the original reference site's licensed photography.

## Known limitations
- No backend, database, CMS or API integration is included.
- The contact form does not send emails or save submissions.
- Project cards link to the contact section; there are no individual project pages.
- The hero story control opens a modal instead of playing a hosted video.
- Images and fonts need an internet connection.

## Interview preparation
See [INTERVIEW_GUIDE.md](./INTERVIEW_GUIDE.md) for a short project introduction, design rationale, React concepts, interaction explanations, likely questions and known limitations.
