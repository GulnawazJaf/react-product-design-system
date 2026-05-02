# Component API Notes

## Button

Buttons support clear variants and sizes without exposing implementation details.

```ts
type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";
```

Rules:

- Use `button` for actions.
- Use links for navigation.
- Loading state keeps button width stable.
- Icon-only actions should use `IconButton`, not `Button`.

## Modal

Modal handles:

- Focus trap
- Escape key close
- Background inert behavior
- Accessible title and description
- Controlled and uncontrolled usage

## TextField

TextField keeps label, hint, error, and input connected through generated IDs.

The consumer should not need to manually wire `aria-describedby` for common cases.

