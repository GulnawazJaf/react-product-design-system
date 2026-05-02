# React Product Design System

Accessible React component library for product teams building SaaS and internal tools.

This project demonstrates senior frontend judgment around reusable component APIs, accessibility, design tokens, documentation, testing, and maintainable UI primitives.

## Highlights

- Typed React components with clear public APIs
- Design tokens for color, spacing, radius, typography, and shadows
- Accessible keyboard and screen reader behavior
- Storybook documentation for usage, states, and variants
- Composable primitives instead of one-off styling
- Component tests for interaction and accessibility expectations
- Package-ready structure for reuse across apps

## Components

- Button
- IconButton
- TextField
- Select
- Checkbox
- Modal
- Toast
- Tabs
- Table
- Pagination
- EmptyState
- Badge
- Tooltip

## Tech Stack

- React
- TypeScript
- Storybook
- Radix UI
- CSS variables
- Tailwind CSS
- Vitest
- React Testing Library
- tsup

## Design Principles

- Components should be boring to consume and hard to misuse.
- Accessibility is part of the API, not a later checklist.
- Variant systems should stay small and intentional.
- The library should support dense product UIs, not marketing pages.
- Documentation should show real usage patterns, not only visual states.

## Architecture

```txt
src/
  components/
    button/
    modal/
    text-field/
  tokens/
    tokens.css
  utils/
    cn.ts
```

## Example

```tsx
import { Button } from "@product-ui/react";

export function InviteUserAction() {
  return (
    <Button variant="primary" size="md">
      Invite user
    </Button>
  );
}
```

## Testing Strategy

- Component rendering and prop behavior
- Keyboard interaction
- Focus management
- Disabled and loading states
- Accessible labels and roles
- Snapshot-light Storybook coverage where useful

## Roadmap

- Combobox
- Date picker
- Data table primitives
- Form field composition
- Dark theme
- Figma token export
- Visual regression tests

## Local Development

```bash
npm install
npm run storybook
```

## Why This Project Exists

A strong React developer should be able to build reusable UI systems, not only screens. This repo shows component-level thinking, API design, and the discipline needed to support multiple product teams.

