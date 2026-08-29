# Project Rules & Guidelines

## Tech Stack & State Management
- All form state must be managed with `react-hook-form` and validated using `zod` schemas with `@hookform/resolvers/zod`. Plain `useState` for form fields is strictly forbidden.
- Components must be saved as `.jsx` files and co-located with a `.test.jsx` file testing core render and user interaction logic.

## Accessibility Standards
- Every form field must pair an explicit `<label htmlFor="field-id">` to an input with `id="field-id"`.
- Error messages must be attached to their respective inputs using `aria-invalid="true"` and `aria-describedby="field-id-error"`.

## Verification Protocols
- Code is not considered complete until `npx vitest run` passes with 0 test failures.