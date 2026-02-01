# Cron React

Cron React is a small React + Vite application for creating human-friendly recurrence descriptions and cron expressions for scheduled tasks. It provides a simple UI to select Daily, Weekly, or Monthly patterns, accept time input in 12-hour (AM/PM) or 24-hour formats, and produce both a cron string and a clear description (e.g. "Runs every week on Monday and Friday at 08:30").

## Features

- Select recurrence: Daily, Weekly, Monthly
- Time input supports both 12-hour (AM/PM) and 24-hour formats; internal storage and descriptions use 24-hour HH:MM
- Weekly multi-select checkboxes for days
- Monthly date input with correct ordinal suffixes (1st, 2nd, 3rd, 11th, etc.)
- Generates cron expressions and human-readable descriptions
- Utility functions for time validation/conversion, formatting, and cron generation

## Project structure

- src/
    - components/
        - RecurrencePatternGenerator.jsx — main UI and state handling
        - CronExpressionEvaluator.jsx — optional evaluation/validation of cron expressions
    - utils/
        - generateRecurrencePattern.js — core logic: validation, conversion, formatting, pattern builders
        - parseCronExpression.js — helper to parse/evaluate cron expressions
    - App.jsx, main.jsx, styles

## Development

Requirements: Node.js (LTS), npm or yarn.

Install dependencies:

- npm install
  or
- yarn

Run development server:

- npm run dev
  or
- yarn dev

Build for production:

- npm run build
  or
- yarn build

Preview production build:

- npm run preview
  or
- yarn preview

## Implementation notes

- Time parsing: validateTimeInput accepts HH:MM (24hr) and H:MM AM/PM (12hr). convert12To24 converts 12hr inputs to 24hr for storage and display.
- Sorting days: weekly days are sorted via a DAYS_SORT_ORDER map and a proper comparator (a, b) => order[a] - order[b].
- Monthly ordinals are computed programmatically to handle edge cases like 11th–13th.

## Contributing

Open an issue or submit a PR. Keep changes focused (UI, validation, utilities). Add tests when modifying time parsing/cron generation logic.
