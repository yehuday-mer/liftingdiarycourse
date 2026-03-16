# UI Coding Standards

## Component Library

**ONLY shadcn/ui components may be used for UI in this project.**

- Do NOT create custom UI components (buttons, inputs, cards, dialogs, tables, etc.)
- Do NOT use raw HTML elements styled with Tailwind as standalone components
- Install and use the appropriate shadcn/ui component for every UI need
- If a shadcn/ui component does not exist for a use case, compose from existing shadcn/ui primitives

## Date Formatting

All date formatting must use **date-fns**. Do NOT use `toLocaleDateString`, `Intl.DateTimeFormat`, or any other date formatting method.

Dates must be displayed in the following format: `do MMM yyyy`

Examples:
- 1st Sep 2025
- 2nd Aug 2025
- 3rd Jan 2026
- 4th Jun 2024

### Usage

```ts
import { format } from 'date-fns';

format(date, 'do MMM yyyy'); // "1st Sep 2025"
```
