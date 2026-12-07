# Spec: Portfolio CMS

## Objective

Add a private, browser-based content editor to the existing portfolio so its owner can update portfolio copy, contact information, services, software projects, and video projects without editing TypeScript by hand.

The CMS will be a focused single-owner editor. It will provide a live preview, save drafts in the current browser, reset to the repository defaults, and import or export the complete content model as JSON. The public portfolio will render the saved browser draft when one exists and otherwise use `defaultPortfolioContent` from `src/content.ts`.

This first version will not provide accounts, a database, server-side publishing, media uploads, revision history, or multi-user collaboration. Those require a hosted backend and an authentication decision.

## Tech Stack

- React 19 and TypeScript 4.9
- Create React App / `react-scripts` 5
- Browser `localStorage` for draft persistence
- Existing CSS and portfolio content types
- React Testing Library and Jest through `react-scripts`

No new runtime dependency is required.

## Commands

- Install: `npm install`
- Develop: `npm start`
- Test once: `npm test -- --watchAll=false`
- Build: `npm run build`

## Project Structure

- `src/content.ts` — content types, defaults, and content validation
- `src/cms.ts` — draft storage plus JSON import/export helpers
- `src/Cms.tsx` — owner editing interface
- `src/Cms.css` — CMS-specific responsive styling
- `src/App.tsx` — public portfolio; selects default or saved draft content
- `src/index.tsx` — selects the CMS or portfolio route
- `src/*.test.tsx` — behavior tests for public rendering and CMS editing
- `SPEC.md` — approved feature contract

The CMS will be available at `/cms` without changing the public portfolio route.

## Content and Interaction Requirements

The editor must support:

1. General portfolio copy, including hero, development, profile, and contact-section text.
2. Email, phone, and LinkedIn contact fields.
3. Adding, editing, removing, and reordering development services and video services.
4. Adding, editing, removing, reordering, showing, and hiding development projects.
5. Adding, editing, removing, reordering, featuring, showing, and hiding video projects.
6. Saving a draft to the current browser.
7. Resetting the browser draft to checked-in defaults after confirmation.
8. Exporting the full content model as a JSON file.
9. Importing a valid JSON file and reporting useful validation errors for invalid content.
10. Opening the public portfolio in preview mode with the current saved draft.

Edits remain local to that browser. Exported JSON is the portable backup and handoff format.

## Code Style

Use the repository's existing React function-component and TypeScript style. Keep state and browser-storage logic small and explicit.

```ts
export function loadPortfolioDraft(): PortfolioContent | null {
  const value = localStorage.getItem(PORTFOLIO_DRAFT_KEY);
  return value ? parsePortfolioContent(value) : null;
}
```

- Components and types use `PascalCase`.
- Functions and variables use `camelCase`.
- Content IDs remain stable kebab-case strings.
- Prefer existing platform APIs over adding dependencies.
- Keep CMS-only styles and behavior separate from the public portfolio.

## Testing Strategy

- Unit-test draft loading, saving, invalid JSON, and reset behavior.
- Component-test the CMS route, editing and saving a field, and importing invalid content.
- Update the stale public-app test to assert real portfolio content.
- Run the complete non-watch test command and production build before handoff.
- Manually verify `/` and `/cms` at desktop and narrow viewport widths.

## Boundaries

- Always: validate imported data, preserve defaults as a safe fallback, confirm destructive reset/removal actions, keep form labels accessible, and run tests plus a production build.
- Ask first: add a hosted database, add authentication, introduce a new dependency, change deployment configuration, or alter the public visual design.
- Never: store secrets in client code, silently discard an existing draft, accept malformed imported content, or make the CMS route appear in public navigation.

## Success Criteria

- Visiting `/cms` renders an accessible editor for every field in `PortfolioContent`.
- Saving a change survives a page reload in the same browser.
- Visiting `/` renders the saved draft when present and defaults when absent.
- Project and service collections can be added, edited, removed, and reordered.
- Visibility and featured controls affect the public portfolio as expected.
- Valid exported content can be imported again without data loss.
- Invalid JSON or invalid content shows an error and does not replace the current draft.
- Reset restores the checked-in defaults only after confirmation.
- No new npm package is added.
- Tests pass and `npm run build` completes successfully.

## Open Questions

1. Should the next version publish changes from any device through a hosted backend? If yes, the preferred backend and authentication method must be selected before that work begins.
2. Should media uploads be added, or will project videos and images continue to be managed as repository files/URLs?

