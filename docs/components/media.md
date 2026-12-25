# Media

Components for representing people, records, and raster imagery. Unlike plain `<img>` usage, these wrap the image in a sized, labelled element with a built-in fallback chain: `Avatar` and `Thumbnail` drop from a source image to initials and finally an icon, while `Image` renders a caller-supplied `fallback` only when one is provided. Every example is live and interactive in the showcase (`pnpm showcase`) at `#/media`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Avatar`](../../src/media/Avatar.tsx) | Circular person or entity badge with image → initials → `PersonIcon` fallback and semantic tones. | `src/media/Avatar.tsx` |
| [`Thumbnail`](../../src/media/Thumbnail.tsx) | Square 1:1 record thumbnail with image → initials → `ImageIcon` fallback. | `src/media/Thumbnail.tsx` |
| [`Image`](../../src/media/Image.tsx) | Responsive `<img>` wrapper with radius, fit, sizing, and optional error fallback. | `src/media/Image.tsx` |

## Avatar

Circular (`--radius-full`) inline badge that shows `source` when it loads, otherwise `initials`, otherwise `PersonIcon` sized to the avatar. `tone` changes the container background and text colour, which is visible with initials or the fallback icon (a loaded image covers the container). The rendered `<img>` is `object-fit: cover` and initials are uppercased, padded inline by `var(--space-025)`, and truncated with an ellipsis.

**Demos:** `#/media/avatar`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initials` | `string` | — | Fallback text shown when no image is displayed. |
| `source` | `string` | — | Image URL; failure resets when the value changes. |
| `alt` | `string` | — | Accessible label used when `accessibilityLabel` is not set. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Width/height and icon/font scale (`xs` = `space-6` up to `xl` = `space-16`). |
| `tone` | `"default" \| "primary" \| "success" \| "warning" \| "critical" \| "info"` | `"default"` | Container background/text colour pair; `default` uses the subdued canvas. |
| `accessibilityLabel` | `string` | — | Overrides `alt` as the `aria-label`. |
| `...rest` | native `<span>` attributes | — | Forwards to the root `<span>` (`color` and `children` are omitted from the type). |

Fallback chain: a non-empty `source` renders an `<img>` until its `error` event sets the failed flag → non-empty `initials` render a span → otherwise `PersonIcon` (16 / 20 / 24 / 32 / 32px for `xs` / `sm` / `md` / `lg` / `xl`). Changing `source` clears the failed flag. When `accessibilityLabel ?? alt` is truthy the root gets `role="img"` and `aria-label`, the inner `<img>` gets `alt=""`, and the initials span is `aria-hidden`; without a label the root has no role or `aria-label` and the image receives an empty `alt`.

## Thumbnail

Square (`aspect-ratio: 1 / 1`) bordered preview for records, products, or attachments. It follows the same fallback logic as `Avatar` but ends at `ImageIcon`, has no tone, and is always a `<span>`.

**Demos:** `#/media/thumbnail`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `source` | `string` | — | Image URL; failure resets when the value changes. |
| `alt` | `string` | — | Accessible label used when `accessibilityLabel` is not set. |
| `initials` | `string` | — | Fallback text shown when no image is displayed. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | Width/height and icon/font scale (`xs` = `space-6` up to `lg` = `space-12`). |
| `rounded` | `boolean` | `false` | Uses `--radius-md` instead of the default `--radius-sm` corners. |
| `accessibilityLabel` | `string` | — | Overrides `alt` as the `aria-label`. |
| `...rest` | native `<span>` attributes | — | Forwards to the root `<span>` (`color` and `children` are omitted from the type). |

Fallback chain: non-empty `source` while loaded → non-empty `initials` → `ImageIcon` (16 / 20 / 24 / 32px for `xs` / `sm` / `md` / `lg`). The fixed 1:1 aspect ratio and explicit width/height tokens (`space-6`, `space-8`, `space-10`, `space-12`) keep the box square whether an image, initials, or the icon is shown. Labelling and `aria-hidden` behaviour match `Avatar`.

## Image

`<img>` wrapper with token radius, `object-fit`, required `source` and `alt`, and lazy loading by default. It only falls back on error when `fallback` is provided: the `error` handler calls `onError` first, then renders `fallback` in place of the image. Failure state is cleared when `source` changes.

**Demos:** `#/media/image`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `source` | `string` | required | Image URL passed to `src`. |
| `alt` | `string` | required | Alternative text passed to `alt`. |
| `width` | `string \| number` | — | Numbers become the HTML `width` attribute and a pixel inline style; strings are applied as an inline style only. |
| `height` | `string \| number` | — | Numbers become the HTML `height` attribute and a pixel inline style; strings are applied as an inline style only. |
| `rounded` | `"none" \| "sm" \| "md" \| "lg" \| "full"` | `"none"` | Corner radius token. |
| `fit` | `"cover" \| "contain"` | `"cover"` | `object-fit` value. |
| `loading` | `"lazy" \| "eager"` | `"lazy"` | Native loading hint. |
| `decoding` | `"sync" \| "async" \| "auto"` | `"async"` | Native decoding hint. |
| `objectPosition` | `React.CSSProperties["objectPosition"]` | — | Inline `object-position` value. |
| `fallback` | `React.ReactNode` | — | Rendered instead of the `<img>` after an error; without it, errors leave the broken image in place. |
| `onError` | `React.ReactEventHandler<HTMLImageElement>` | — | Called on every image error before the fallback state is applied. |
| `...rest` | native `<img>` attributes | — | Forwards to the `<img>` (`src`, `alt`, `loading`, `decoding`, `width`, and `height` are replaced by the props above). |

When the fallback is showing, the returned fragment contains only `fallback`: `className`, `style`, and `...rest` are not applied because the `<img>` is unmounted. The image is `display: block; max-width: 100%`, so numeric or string dimensions are upper bounds on narrow containers unless styled otherwise.

## Notes

- **Avatar labelling.** `accessibilityLabel ?? alt` becomes the root `aria-label` and switches the root to `role="img"`; the inner image then uses `alt=""` so the label is not announced twice. Without either prop no role or label is emitted.
- **Avatar fallback.** `source` → `initials` → `PersonIcon`; a failed image is retried whenever `source` changes. Tones only recolour the container background/text (for example `primary` uses `--color-primary-subtle` with `--color-primary-strong`), which is hidden behind a loaded image.
- **Thumbnail sizing.** The box stays 1:1 at every size, with `xs`/`sm`/`md`/`lg` matching `space-6`/`space-8`/`space-10`/`space-12`. `rounded` only switches the border radius between `--radius-sm` and `--radius-md`; the border and subdued canvas remain.
- **Image fallback.** No `fallback` means no error state is stored: `onError` still fires but the component keeps rendering the failed `<img>`. The failed flag is keyed only to `source`, so changing `source` clears it and changing `fallback` does not.
- **Image sizing.** Numeric `width`/`height` set both the HTML attributes (for intrinsic ratio and layout hints) and the inline pixel style. String values such as `"100%"` or `"12rem"` set only the inline style, leaving the attributes unset.
