# Interview guide — XTRA Construct

## 30-second project introduction

“I built a responsive construction-company homepage using React and JavaScript. I used Vite to set up the project and plain CSS for the layout, responsive breakpoints and animations. The design keeps the construction-industry feel but uses a cleaner navy, warm-white and muted-amber visual system. The page includes company information, services, projects, process steps, testimonials, FAQs and a contact form.”

## Why did you choose this design?

“I wanted it to feel professional and relevant to a construction company without copying the reference pixel for pixel. Navy gives the site a stable, technical feel, warm white keeps it readable, and amber is used as a restrained highlight. I kept the sections familiar so visitors can find information easily, but changed the typography, spacing, cards and visual hierarchy.”

## Technology choices

- **React:** builds the interface from reusable patterns and updates the page when state changes.
- **JavaScript:** handles the interaction logic.
- **Vite:** provides the development server and production build.
- **CSS:** handles layout, colours, responsive media queries, hover states and transitions.
- **lucide-react:** provides consistent SVG icons.

## Important React concepts used

### `useState`

The page uses state for the mobile menu, selected project category, expanded service, active process step, active testimonial, FAQ item, cookie notice, contact-form confirmation and the brand-story modal. When a state value changes, React re-renders the affected UI.

### `useMemo`

The `visible` project list is derived from the selected category. `useMemo` recalculates the filtered list when `filter` or the `projects` data changes.

### `useEffect`

An `IntersectionObserver` adds a `shown` class when reveal elements enter the viewport. A `MutationObserver` also watches for newly rendered elements, such as project cards after changing a filter. Both observers are disconnected during cleanup.

### Lists and conditional rendering

Services, projects, process steps, testimonials and FAQ items are stored as JavaScript arrays and rendered with `.map()`. Conditional rendering shows the expanded content and selected states.

### Form handling

The contact form uses browser validation (`required` and `type="email"`). Its submit handler prevents a page reload and shows a demo confirmation. It does **not** send data to a server.

## How to explain the main interactions

1. **Mobile menu:** clicking the menu button toggles the `menu` state and adds/removes the `open` class.
2. **Service accordion:** `openService` stores the index of the expanded service. Clicking the same item closes it; clicking another opens that item.
3. **Project filters:** `filter` stores the selected category. `visible` filters the original project array and React renders the matching cards.
4. **Process selector:** `step` stores the active stage. The selected stage displays its description.
5. **Testimonials:** `testimonial` stores the current quote index. Previous/next buttons update the index and wrap around the three items.
6. **FAQ:** `openFaq` stores the expanded question index.
7. **Cookie notice:** accepting stores a small flag in `localStorage`, so the notice stays dismissed on the same browser.
8. **Contact form:** the browser checks required fields and email format, then the page displays a local demo success message.

## Likely interviewer questions

**Q: Why React instead of plain HTML?**  
A: The page has multiple interactive areas. React state makes those interactions predictable and updates only the relevant UI without manually changing the DOM.

**Q: What is the difference between state and props?**  
A: State is data managed inside a component that can change over time. Props are values passed from a parent component to a child component. This small assignment keeps most page state in the top-level App component.

**Q: Why use `useMemo` for filtering?**  
A: It memoizes the derived project list and recalculates it only when the selected filter or source list changes. For six projects it is not essential, but it demonstrates derived data clearly.

**Q: Why use an observer for animations?**  
A: It detects when an element enters the viewport, so the reveal animation runs as the user scrolls rather than animating every section immediately. The observer is cleaned up to avoid leaving listeners active.

**Q: Is the contact form connected to a backend?**  
A: No. This assignment is a frontend-only implementation. It performs browser-side validation and displays a demo confirmation. In production I would connect it to a backend endpoint or a form service and handle loading, success and error responses.

**Q: Where does the project data come from?**  
A: The project, service, process and testimonial content is stored in JavaScript arrays in `src/main.jsx`. In a production system this could come from a REST API or CMS.

**Q: How did you make it responsive?**  
A: I used CSS Grid and Flexbox for the main layouts and media queries at tablet and mobile widths. On smaller screens, multi-column sections stack, the desktop navigation becomes a menu button, and cards use a single-column layout.

## Honest limitations to mention

- This is a homepage prototype; there is no backend, database, authentication or CMS.
- Contact submissions are not delivered or stored remotely.
- Project names, client testimonials, statistics and contact details are demonstration content and must be replaced with verified details.
- Photos and Google Fonts are loaded from external services and require an internet connection.
- The video-style control opens an explanatory modal; it does not play a real video.
- Project cards currently navigate to the contact section rather than individual project detail pages.

## Before presenting

- Run `npm install`, `npm run dev` and `npm run build` on your machine.
- Replace illustrative business details with truthful content.
- Check all images load with an internet connection.
- Test the mobile menu, filters, service accordion, process selector, testimonials, FAQs, cookie notice and form.
- Be ready to explain the state variables and the filtering logic in `src/main.jsx`.
