# Avatar

A circular container for a user image, initials, or a fallback user icon, with an optional status indicator.

## Import Avatar

```jsx
import { Avatar } from "tavix";
```

## Component API

```jsx
<Avatar size="md" status="online" className="">
  <img src="/user.png" alt="Jane Doe" />
</Avatar>
```

### Props

- `children` (`ReactNode`): Content shown inside the avatar, such as an image or initials. When omitted, the default `user` icon is shown.
- `size` (`"xs" | "sm" | "md" | "lg" | "xl"`, default `"md"`): Avatar size. See the sizes table below.
- `status` (`"online" | "busy" | "offline"`): Shows a status dot. The value is also used as the dot's `aria-label`. No dot is shown when omitted.
- `className` (`string`, default `""`): Extra classes added to the avatar.

### Sizes

| Size | Avatar | Text size |
| ---- | ------ | --------- |
| `xs` | 24px | extra small |
| `sm` | 32px | small |
| `md` (default) | 40px | small |
| `lg` | 48px | medium |
| `xl` | 64px | large |

### Status

| Status | Meaning | Color |
| ------ | ------- | ----- |
| `online` | Available | green |
| `busy` | Busy or do not disturb | red |
| `offline` | Not available | gray |

The status dot sits at the bottom-right corner and scales with the avatar size.

### Default icon

When there are no `children`, the avatar shows the registered `user` icon in a secondary icon color.

## Behavior

- Renders a circular, clipped container.
- Falls back to the `user` icon when `children` is empty.
- Renders a status dot only when `status` is set.

## Examples

### Initials

```jsx
<Avatar>JD</Avatar>
```

### Image

```jsx
<Avatar size="lg">
  <img src="/user.png" alt="Jane Doe" />
</Avatar>
```

### With status

```jsx
<Avatar status="online">AB</Avatar>
```

### Default icon

```jsx
<Avatar size="lg" />
```

With no `children`, the avatar shows the default `user` icon.

### Text and icon variants

```jsx
<Avatar size="lg">JD</Avatar>

<Avatar size="lg">
  <Icon name="menu" />
</Avatar>
```

### Group example

```jsx
<div className="flex -space-x-2">
  <Avatar size="lg" status="online">
    <img src="/tavix/images/user-avatar.jpg" alt="User 1" />
  </Avatar>
  <Avatar size="lg" status="online">
    JD
  </Avatar>
</div>
```

## Accessibility

- Provide `alt` text when using an image.
- The status dot is exposed through `aria-label`; do not rely on its color alone.

## Notes

- Images fill the avatar and are cropped with `object-fit: cover`.
