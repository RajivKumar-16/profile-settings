# Workflow Experiment: Vague Prompting vs. Spec-Driven Engineering

## Overview
This experiment compares two approaches to AI-assisted frontend development: generating a feature using a single vague prompt versus using a structured, spec-driven prompt with a verification loop. The target feature was a User Profile Settings form built in React (JSX).

---

## Round 1: Vague Prompting (`feature/vague-prompt`)
- **Prompt:** *"Make me a settings form component for user profiles."*
- **Result:** The AI generated a basic component using multiple standard React `useState` hooks and raw HTML controls wrapped in `<div>` tags.

### Issues Found During Review
1. **Validation Deficit:** No schema or email format checking was added. Inputs like `"not-an-email"` were allowed straight into submission.
2. **Accessibility Gaps:** Labels wrapped inputs implicitly without `htmlFor` or `id` attributes. Error states had no ARIA roles or `aria-describedby` linkage for screen readers.
3. **UX & State Issues:** Rapid clicking on the submit button triggered repeated submit calls due to missing loading or disabled states.

---

## Round 2: Spec-Driven Prompt (`feature/spec-prompt`)
- **Prompt:** Structured prompt specifying files, stack (`react-hook-form` + `zod`), exact fields, explicit accessibility requirements, and a unit test suite.
- **Result:** The AI constructed a clean component with a co-located Vitest unit test suite covering render logic, error handling, and form submission.

---

## Direct Code & Quality Comparison

| Aspect | Round 1 (Vague) | Round 2 (Spec-Driven) |
| :--- | :--- | :--- |
| **Form Architecture** | Multiple `useState` hooks | `react-hook-form` + `zod` schema |
| **Accessibility** | Unlinked labels, no ARIA | `htmlFor`, `id`, `aria-invalid`, `aria-describedby` |
| **Unit Testing** | None | 3 tests in `SettingsForm.test.jsx` |
| **Manual Fixing Required** | ~12 minutes | ~2 minutes (minor test import tweak) |

### AI Mistake Caught
During Round 1, the AI relied entirely on native HTML5 `<input type="email">` and claimed validation was complete. In manual testing, entering `"user@domain"` (missing top-level domain like `.com`) passed native browser validation. 

In Round 2, the `zod` schema `.email()` rule properly flagged `"user@domain"` as invalid during test execution, catching an edge case that standard HTML form inputs miss.

---

## Time & Efficiency Takeaway
Writing the detailed prompt in Round 2 took about 2 minutes longer upfront. However, Round 1 required over 10 minutes of manual refactoring, adding Zod, and rewriting labels to meet accessibility requirements. The spec-driven approach was measurably faster end-to-end.