# Forms

Form components cover text and picker inputs (`TextField`, `TextArea`, `Select`, `Combobox`, `Autocomplete`, `DatePicker`, `DropZone`), selection controls (`Checkbox`, `RadioButton`, `ChoiceList`, `RangeSlider`, `Tag`, `Filters`) and the layout/label primitives around them (`Form`, `FormLayout`, `FormLayoutGroup`, `Label`, `InlineError`). Text inputs share field chrome built in `src/forms/internal/field.tsx`: an optional label row with `labelAction`, a bordered shell, an error-or-help footer (the error replaces `helpText` and sets `invalid`), and generated `id`/`aria-describedby` wiring. Rich pickers use the shared listbox hook and `ListboxPanel`, render their panels in a `Portal` to `document.body`, and position them with `useAnchoredPanel` (`position: fixed`, width of the anchor, flips upward when space below is short, max height 320px); dismissal goes through `useLayer` (Escape and pointer-down outside the container/panel refs; active layers are stacked so only the topmost reacts). APIs are controlled-heavy (`value`/`onChange`, `selected`/`onSelect`), with `TextField`, `TextArea`, `Select`, `Checkbox` and `RadioButton` also supporting uncontrolled use; `ChoiceList`, `Combobox`, `Autocomplete`, `RangeSlider`, `DatePicker` and `Filters` are controlled only. User-facing strings default to English and are overridable only where a prop exists (listed per component); several strings noted below are hard-coded. Live demos run with `pnpm showcase` at `#/forms-inputs` and `#/forms-selection`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Form`](../../src/forms/Form.tsx) | Native `<form>` wrapper with optional `preventDefault` and a guard against implicit Enter submission. | `src/forms/Form.tsx` |
| [`FormLayout`](../../src/forms/FormLayout.tsx) | Plain styled `<div>` container for form layouts that forwards div props. | `src/forms/FormLayout.tsx` |
| [`FormLayoutGroup`](../../src/forms/FormLayout.tsx) | Group of fields in block-stack, inline or multi-column layout. | `src/forms/FormLayout.tsx` |
| [`Label`](../../src/forms/Label.tsx) | `<label>` with visually hidden mode and an optional required indicator. | `src/forms/Label.tsx` |
| [`InlineError`](../../src/forms/InlineError.tsx) | Alert paragraph with an icon for field errors; renders nothing for empty messages. | `src/forms/InlineError.tsx` |
| [`TextField`](../../src/forms/TextField.tsx) | Single-line or multiline input with label, addons, clear button, spinner and character count. | `src/forms/TextField.tsx` |
| [`TextArea`](../../src/forms/TextArea.tsx) | Dedicated multiline field with label, spinner and character count. | `src/forms/TextArea.tsx` |
| [`Select`](../../src/forms/Select.tsx) | Single-select button trigger with a portalled listbox that supports option groups. | `src/forms/Select.tsx` |
| [`Combobox`](../../src/forms/Combobox.tsx) | Filterable selection input that renders selected values as removable `Tag` chips. | `src/forms/Combobox.tsx` |
| [`Autocomplete`](../../src/forms/Autocomplete.tsx) | Attaches a portalled listbox to a caller-supplied text field element. | `src/forms/Autocomplete.tsx` |
| [`Checkbox`](../../src/forms/Checkbox.tsx) | Checkbox with label, help text, error text and indeterminate state. | `src/forms/Checkbox.tsx` |
| [`RadioButton`](../../src/forms/RadioButton.tsx) | Radio input with label, help text and error text. | `src/forms/RadioButton.tsx` |
| [`ChoiceList`](../../src/forms/ChoiceList.tsx) | Fieldset of checkboxes or radio buttons driven by a `selected` array. | `src/forms/ChoiceList.tsx` |
| [`RangeSlider`](../../src/forms/RangeSlider.tsx) | Single-value or dual-thumb range slider with header readout. | `src/forms/RangeSlider.tsx` |
| [`Tag`](../../src/forms/Tag.tsx) | Removable, clickable or linkable label rendered as span, button or anchor. | `src/forms/Tag.tsx` |
| [`Filters`](../../src/forms/Filters.tsx) | Search field, add-filter popover, pinned shortcuts and removable applied-filter tags. | `src/forms/Filters.tsx` |
| [`DropZone`](../../src/forms/DropZone.tsx) | File drop area with HTML5 drag-and-drop, validation and rejection messaging. | `src/forms/DropZone.tsx` |
| [`DatePicker`](../../src/forms/DatePicker.tsx) | Month grid calendar for single dates or ranges with keyboard navigation. | `src/forms/DatePicker.tsx` |

## Form

Native `<form>` wrapper with defaults `autoComplete="off"` and `noValidate={false}`. Its `onSubmit` runs after optional `event.preventDefault()`, and when `implicitSubmit` is `false` Enter keydown is prevented unless the event target is a `<textarea>` or inside a button, submit/image/button/file input or `[role="button"]`. **Demos:** `#/forms-inputs/form`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `implicitSubmit` | `boolean` | `true` | When `false`, blocks Enter-key implicit submission from non-activation targets. |
| `preventDefault` | `boolean` | `false` | Calls `event.preventDefault()` on submit before invoking `onSubmit`. |
| `noValidate` | `boolean` | `false` | Sets native form validation off. |
| `onSubmit` | `(event: React.FormEvent<HTMLFormElement>) => void` | — | Called with the form event; use `new FormData(event.currentTarget)` to read fields. |
| `autoComplete` | `string` | `"off"` | Native autocomplete attribute for the form. |
| `...rest` | `Omit<React.ComponentProps<"form">, "onSubmit">` | — | Spread onto the `<form>` element (`onSubmit` is the custom handler above). |

## FormLayout

Styled `<div>` (`ui-form-layout`) with no component-specific props beyond required `children`; it forwards all div attributes and refs. **Demos:** `#/forms-inputs/form-layout`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | Required layout contents. |
| `...rest` | `React.ComponentProps<"div">` | — | Spread onto the root `<div>`. |

## FormLayoutGroup

Lays out its children as a stack, inline row or columns; `gap` maps to the `--ui-form-gap` custom property and `columns` (only for `variant="columns"`) to `--ui-form-columns`. **Demos:** `#/forms-inputs/form-layout`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"blockStack" \| "inline" \| "columns"` | `"blockStack"` | Group layout mode. |
| `columns` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | Column count applied when `variant="columns"`. |
| `condensed` | `boolean` | `false` | Adds the condensed spacing modifier. |
| `gap` | `"0" \| "025" \| "1" \| "15" \| "2" \| "3" \| "4" \| "5" \| "6" \| "8" \| "10"` | — | Sets `--ui-form-gap` to `var(--space-<gap>)`; omitted uses CSS default. |
| `children` | `React.ReactNode` | — | Required group contents. |
| `...rest` | `React.ComponentProps<"div">` | — | Spread onto the root `<div>`; `style` is merged with the generated custom properties. |

## Label

`<label>` with `htmlFor` falling back to `id`; `requiredIndicator` appends a `*` marked `aria-hidden` plus a visually hidden `" (required)"`. **Demos:** `#/forms-inputs/label`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | Required label text or node. |
| `id` | `string` | — | Label id; used as `htmlFor` when `htmlFor` is not given. |
| `htmlFor` | `string` | — | Target control id (overrides `id` fallback). |
| `hidden` | `boolean` | `false` | Visually hides the label while keeping it for assistive tech. |
| `requiredIndicator` | `boolean` | `false` | Shows the required marker and hidden suffix. |
| `...rest` | `Omit<React.ComponentProps<"label">, "htmlFor">` | — | Spread onto the `<label>`. |

## InlineError

Renders a `<p role="alert">` with an `AlertCircleIcon` and the message; returns `null` when `message` is `null`, `undefined`, `false` or `""`. **Demos:** `#/forms-inputs/inline-error`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string \| React.ReactNode` | — | Required error content; empty values suppress rendering. |
| `fieldId` | `string` | — | Set as the paragraph `id` so fields can reference it in `aria-describedby`. |
| `...rest` | `Omit<React.ComponentProps<"p">, "children">` | — | Spread onto the `<p>` (after `id` and `role`). |

## TextField

Input field with shared label/shell/footer chrome. Controlled when `value` is defined, otherwise internal state seeds from `defaultValue`; `onChange(value, event)` emits the string first, and switching from controlled to uncontrolled seeds internal state from the last controlled value. `className` goes on the wrapper `.ui-field` div, while `...rest` and `ref` go to the `<input>` or, when `multiline` is set, the `<textarea>`. **Demos:** `#/forms-inputs/text-field`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label; the label row (and hidden suffix) is omitted only when both `label` and `labelAction` are empty. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `labelAction` | `React.ReactNode` | — | Node placed in the label row, right of the label. |
| `helpText` | `React.ReactNode` | — | Shown under the field unless an error is present. |
| `error` | `React.ReactNode` | — | Shown as `InlineError` and forces the invalid state. |
| `invalid` | `boolean` | `false` | Invalid styling/ARIA without an error message. |
| `value` | `string` | — | Controlled value. |
| `defaultValue` | `string` | — | Initial value for uncontrolled use. |
| `onChange` | `(value: string, event?: React.ChangeEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | — | Called on input and when clearing. |
| `type` | `"text" \| "email" \| "number" \| "password" \| "search" \| "tel" \| "url" \| "date"` | `"text"` | Native input type; `"search"` renders a leading search icon when no `prefix` is set. |
| `prefix` | `React.ReactNode` | — | Leading addon inside the shell. |
| `suffix` | `React.ReactNode` | — | Trailing addon inside the shell. |
| `placeholder` | `string` | — | Placeholder for the input/textarea. |
| `disabled` | `boolean` | `false` | Disables the control and hides the clear button. |
| `readOnly` | `boolean` | `false` | Makes the control read-only and hides the clear button. |
| `required` | `boolean` | `false` | Native required attribute; also enables the required indicator unless overridden. |
| `requiredIndicator` | `boolean` | `required` | Overrides whether the label required marker is shown. |
| `size` | `"micro" \| "slim" \| "medium" \| "large"` | `"medium"` | Field shell size. |
| `appearance` | `"default" \| "filled" \| "underlined"` | `"default"` | Shell visual style. |
| `autoComplete` | `string` | `"off"` | Native autocomplete value. |
| `id` | `string` | generated | Control id; also prefixes help/error ids. |
| `name` | `string` | — | Native field name. |
| `maxLength` | `number` | — | Native max length; shown as `/maxLength` in the character count. |
| `min` | `number \| string` | — | Native min (single-line input only). |
| `max` | `number \| string` | — | Native max (single-line input only). |
| `step` | `number \| string` | — | Native step (single-line input only). |
| `clearButton` | `"never" \| "always" \| "while-editing"` | `"never"` | Clear-button visibility mode; shown only when the value is non-empty and the field is enabled and editable. |
| `onClearButtonClick` | `() => void` | — | Called after clearing emits `onChange("")`. |
| `focused` | `boolean` | `false` | Forces focused styling. |
| `monospaced` | `boolean` | `false` | Applies monospace input styling. |
| `loading` | `boolean` | `false` | Shows a spinner status labelled `"Loading"` (hard-coded). |
| `showCharacterCount` | `boolean` | `false` | Footer shows Unicode code-point count (and `/maxLength` if set). |
| `multiline` | `boolean \| number` | `false` | Renders a `<textarea>`; a number also sets `rows`. |
| `autoSize` | `boolean` | `false` | Multiline only: grows the textarea height to fit content, re-measuring on resize. |
| `verticalContent` | `React.ReactNode` | — | Content stacked above the input inside the shell. |
| `connectedLeft` | `React.ReactNode` | — | Node rendered in a joined slot to the left of the shell. |
| `connectedRight` | `React.ReactNode` | — | Node in a joined slot to the right; CSS uses `:has()` to square the shell corner. |
| `...rest` | `Omit<React.ComponentProps<"input">, "size" \| "type" \| "value" \| "defaultValue" \| "onChange" \| "prefix">` | — | Spread onto the `<input>`/`<textarea>`; `ref` targets that element. `onFocus`/`onBlur` are forwarded. |

## TextArea

Multiline field with the same chrome as `TextField` minus addons/slots. Controlled via `value` or uncontrolled via `defaultValue`, with the same controlled-to-uncontrolled seeding; `onChange(value, event)` receives the textarea event. `className` applies to the wrapper; `rest` (and `ref` in React 19) goes to the `<textarea>`. **Demos:** `#/forms-inputs/text-area`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `labelAction` | `React.ReactNode` | — | Node in the label row beside the label. |
| `helpText` | `React.ReactNode` | — | Help text, hidden while an error is shown. |
| `error` | `React.ReactNode` | — | `InlineError` message; also marks the field invalid. |
| `invalid` | `boolean` | `false` | Invalid styling/ARIA without an error message. |
| `value` | `string` | — | Controlled value. |
| `defaultValue` | `string` | — | Initial uncontrolled value. |
| `onChange` | `(value: string, event?: React.ChangeEvent<HTMLTextAreaElement>) => void` | — | Called with the next string and the change event. |
| `placeholder` | `string` | — | Native placeholder. |
| `disabled` | `boolean` | `false` | Disables the textarea. |
| `readOnly` | `boolean` | `false` | Read-only textarea. |
| `required` | `boolean` | `false` | Native required; enables the required indicator unless overridden. |
| `requiredIndicator` | `boolean` | `required` | Overrides the label required marker. |
| `rows` | `number` | `3` | Visible rows. |
| `maxLength` | `number` | — | Native max length; appended to the character count. |
| `showCharacterCount` | `boolean` | `false` | Footer shows code-point count (plus `/maxLength` when set). |
| `monospaced` | `boolean` | `false` | Monospace styling. |
| `size` | `"micro" \| "slim" \| "medium" \| "large"` | `"medium"` | Shell size. |
| `appearance` | `"default" \| "filled" \| "underlined"` | `"default"` | Shell appearance. |
| `autoComplete` | `string` | `"off"` | Native autocomplete value. |
| `loading` | `boolean` | `false` | Shows spinner status `"Loading"` (hard-coded). |
| `id` | `string` | generated | Textarea id; prefixes help/error ids. |
| `...rest` | `Omit<React.ComponentProps<"textarea">, "value" \| "defaultValue" \| "onChange" \| "size">` | — | Spread onto the `<textarea>` (this includes `name`, `ref` and other native attributes). |

## Select

Button trigger (`role="combobox"`) opening a portalled single-select listbox; options may be flat or grouped, and groups become labelled sections. Controlled when `value` is defined; uncontrolled initial value falls back to the first option unless `placeholder` is set or an option with value `""` exists. `onChange(value)` fires only when the value actually changes. When `name` is set, a hidden `<input>` mirrors the value for form submission. `...rest` and `className` go to the outer `.ui-field.ui-select` `<div>` — rest is **not** spread onto the trigger button; `ref` is not accepted. **Demos:** `#/forms-inputs/select`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `labelAction` | `React.ReactNode` | — | Node in the label row. |
| `options` | `SelectOptions` | — | Required flat options and/or option groups. |
| `value` | `string` | — | Controlled selected value; `""` shows the placeholder. |
| `onChange` | `(value: string) => void` | — | Called with the newly selected value. |
| `placeholder` | `string` | — | Displayed while the value is `""` (and no empty-value option exists). |
| `helpText` | `React.ReactNode` | — | Help text, replaced by `error` when present. |
| `error` | `React.ReactNode` | — | `InlineError` message; marks the field invalid. |
| `invalid` | `boolean` | `false` | Invalid styling/ARIA without a message. |
| `disabled` | `boolean` | `false` | Disables the trigger, closes any open panel and disables the hidden input. |
| `required` | `boolean` | `false` | Sets `aria-required` and enables the required indicator unless overridden. |
| `requiredIndicator` | `boolean` | `required` | Overrides the label required marker. |
| `size` | `"micro" \| "slim" \| "medium" \| "large"` | `"medium"` | Shell size. |
| `labelInline` | `boolean` | `false` | Places the label inline with the field. |
| `loading` | `boolean` | `false` | Shows the shell spinner and a loading row (`"Loading"`) in the panel. |
| `name` | `string` | — | Renders a hidden input with this name carrying the value. |
| `id` | `string` | generated | Base id for the trigger, label and listbox ids. |
| `...rest` | `Omit<React.HTMLAttributes<HTMLDivElement>, "children" \| "onChange">` | — | Spread onto the root `<div>`. |

### SelectOptions
`SelectOptions = Array<SelectOption | SelectOptionGroup>`; an entry containing an `options` array is treated as a group.

| Type | Field | Type | Description |
| --- | --- | --- | --- |
| `SelectOption` | `label` | `string` | Option text.. |
| `SelectOption` | `value` | `string` | Submitted value. |
| `SelectOption` | `disabled` | `boolean` | Optional; skipped by keyboard navigation and cannot be selected. |
| `SelectOptionGroup` | `title` | `string` | Group heading rendered above its options. |
| `SelectOptionGroup` | `options` | `SelectOption[]` | Options in the group. |

## Combobox

Text input with a portalled multi- or single-select listbox and optional `Tag` chips (size `"slim"`) for selected values above the field. Fully controlled: `selected`/`onSelect` own the selection, and `inputValue`/`onInputChange` optionally control the filter query (otherwise internal). Opens on focus and input; `onSelect` receives the full next `string[]`. With `allowMultiple`, Backspace on an empty query removes the last selected value; chips are removable unless `disabled`. While `loading`, Enter/Arrow/Home/End keys are suppressed. No rest props or ref are forwarded. **Demos:** `#/forms-inputs/combobox`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `labelAction` | `React.ReactNode` | — | Node in the label row. |
| `options` | `ComboboxOption[]` | — | Required options list. |
| `selected` | `string[]` | — | Required selected values. |
| `onSelect` | `(selected: string[]) => void` | — | Called with the next selection array on pick, toggle or chip removal. |
| `inputValue` | `string` | — | Controlled filter query. |
| `onInputChange` | `(value: string) => void` | — | Called when typing; selections in single-select mode also write the option label into the query. |
| `allowMultiple` | `boolean` | `false` | Keeps the panel open and toggles values; shows chips. |
| `loading` | `boolean` | `false` | Shows the panel loading row; blocks list navigation keys. |
| `error` | `React.ReactNode` | — | `InlineError` message; marks the field invalid. |
| `helpText` | `React.ReactNode` | — | Help text, replaced by `error`. |
| `placeholder` | `string` | — | Input placeholder. |
| `emptyState` | `React.ReactNode` | `"No results"` | Panel content when filtering leaves no options. |
| `renderOption` | `(option: ComboboxOption, state: ListboxRenderState) => React.ReactNode` | — | Custom option renderer (`state` is `{ selected, active }`). |
| `disabled` | `boolean` | `false` | Disables the input, closes the panel and hides chip remove buttons. |
| `id` | `string` | generated | Input id and listbox id prefix. |
| `className` | `string` | — | Added to the root `.ui-field.ui-combobox` wrapper. |

### ComboboxOption
Extends the internal listbox option shape; `label` is narrowed to a string.

| Field | Type | Description |
| --- | --- | --- |
| `label` | `string` | Option text shown in the list and on chips. |
| `value` | `string` | Selected value passed in `selected`. |
| `keywords` | `string[]` | Optional extra terms matched by the filter query. |
| `section` | `string` | Optional group heading; adjacent options with the same `section` are grouped. |
| `disabled` | `boolean` | Optional; disables the option. |

## Autocomplete

Wraps a caller-supplied `textField` element (typically a `TextField`) in a container that opens a portalled listbox on focus/input and forwards a clone of the element with `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `aria-autocomplete` and `aria-activedescendant`. Filtering uses the input's DOM value; selecting in single-select mode clears the query, and with `allowMultiple` selected values render as removable `Tag` chips (size `"micro"`) below the field. There are no label, help/error, disabled or placeholder props of its own, and no rest props or ref. **Demos:** `#/forms-inputs/autocomplete`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `AutocompleteOption[]` | — | Required options list. |
| `selected` | `string[]` | — | Required selected values. |
| `onSelect` | `(selected: string[]) => void` | — | Called with the next selection array on pick, toggle or chip removal. |
| `textField` | `React.ReactNode` | — | Required field element to enhance; a non-host element also gets `onClearButtonClick` wrapped to clear the query. |
| `allowMultiple` | `boolean` | `false` | Multi-select mode with chips and Backspace-to-remove-last on an empty query. |
| `loading` | `boolean` | `false` | Shows the panel loading row; blocks list navigation keys and clears `aria-activedescendant`. |
| `emptyState` | `React.ReactNode` | `"No results"` | Panel content when no option matches. |
| `renderOption` | `(option: AutocompleteOption, state: ListboxRenderState) => React.ReactNode` | — | Custom option renderer (`state` is `{ selected, active }`). |
| `className` | `string` | — | Added to the root `.ui-autocomplete` wrapper. |

### AutocompleteOption
Same shape as `ComboboxOption`: `label: string`, `value: string`, plus optional `keywords?: string[]`, `section?: string`, `disabled?: boolean`. Chip removal tags are not given the `disabled` state of the wrapped field.

## Checkbox

Checkbox input wrapped in a label. Supports controlled `checked` and uncontrolled `defaultChecked`; `onChange(checked, id)` reports the next boolean and the resolved input id (generated when `id` is omitted). `indeterminate` sets the DOM property and shows a minus icon. `error` renders inline and takes precedence over `helpText`. `className` applies to the `<label>`; `...rest` and `ref` go to the `<input type="checkbox">`. **Demos:** `#/forms-selection/checkbox`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label content. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `checked` | `boolean` | — | Controlled checked state. |
| `defaultChecked` | `boolean` | `false` | Initial uncontrolled state. |
| `onChange` | `(checked: boolean, id: string) => void` | — | Called with the new checked state and input id. |
| `helpText` | `React.ReactNode` | — | Inline help text; hidden while `error` is shown. |
| `error` | `React.ReactNode` | — | Inline alert error text; marks the input invalid. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `indeterminate` | `boolean` | `false` | Sets the native indeterminate flag and shows a minus icon instead of a check. |
| `id` | `string` | generated | Input id and htmlFor target; prefixes help/error ids. |
| `name` | `string` | — | Native input name. |
| `value` | `string` | — | Native input value. |
| `...rest` | `Omit<React.ComponentProps<"input">, "type" \| "size" \| "checked" \| "defaultChecked" \| "onChange" \| "value">` | — | Spread onto the `<input type="checkbox">`; `ref` targets the input. |

## RadioButton

Radio input wrapped in a label. Controlled via `checked` or uncontrolled via `defaultChecked`; in uncontrolled mode it listens for `change` events from same-`name` radios in the document to keep its visual ring in sync. `onChange(checked, id)` reports the next boolean and resolved input id. `...rest` and `ref` go to the `<input type="radio">`. **Demos:** `#/forms-selection/radio-button`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label content. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `checked` | `boolean` | — | Controlled checked state. |
| `defaultChecked` | `boolean` | `false` | Initial uncontrolled state. |
| `onChange` | `(checked: boolean, id: string) => void` | — | Called with the new checked state and input id. |
| `helpText` | `React.ReactNode` | — | Inline help text; hidden while `error` is shown. |
| `error` | `React.ReactNode` | — | Inline alert error text; marks the input invalid. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `id` | `string` | generated | Input id and htmlFor target; prefixes help/error ids. |
| `name` | `string` | — | Native input name; radios sharing a name form a group. |
| `value` | `string` | — | Native input value. |
| `...rest` | `Omit<React.ComponentProps<"input">, "type" \| "size" \| "checked" \| "defaultChecked" \| "onChange" \| "value">` | — | Spread onto the `<input type="radio">`; `ref` targets the input. |

## ChoiceList

Controlled fieldset rendering a `Checkbox` per choice (when `allowMultiple`) or a `RadioButton` with a shared name. `onChange(selected, name)` receives the next value array and the `name` prop (not the generated group name). Single-select mode ignores uncheck attempts. When `renderChildren` is supplied it replaces every choice label with `renderChildren(isSelected)`. Errors render as an `InlineError` below the choices. **Demos:** `#/forms-selection/choice-list`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Legend content, rendered when non-empty. |
| `titleHidden` | `boolean` | `false` | Visually hides the legend. |
| `name` | `string` | generated for radios | Shared radio group name and value passed as the second `onChange` argument. |
| `choices` | `ChoiceListChoice[]` | — | Required choices to render. |
| `selected` | `string[]` | — | Required selected values. |
| `onChange` | `(selected: string[], name?: string) => void` | — | Required; called with the next selection array and `name`. |
| `allowMultiple` | `boolean` | `false` | Renders checkboxes instead of radios and supports multi-select. |
| `error` | `React.ReactNode` | — | `InlineError` shown below the choices; sets invalid. |
| `invalid` | `boolean` | `false` | Invalid styling/ARIA on the fieldset without a message. |
| `tone` | `"default" \| "critical"` | `"default"` | Fieldset tone modifier. |
| `disabled` | `boolean` | `false` | Disables the fieldset and every choice. |
| `layout` | `"stack" \| "inline"` | `"stack"` | Choice arrangement. |
| `appearance` | `"default" \| "card"` | `"default"` | Adds card styling to the choices. |
| `renderChildren` | `(isSelected: boolean) => React.ReactNode` | — | Custom choice label renderer receiving the choice's selected state. |
| `...rest` | `Omit<React.ComponentProps<"fieldset">, "onChange" \| "title">` | — | Spread onto the `<fieldset>`. |

### ChoiceListChoice
| Field | Type | Description |
| --- | --- | --- |
| `label` | `React.ReactNode` | Choice label (overridden by `renderChildren` when provided). |
| `value` | `string` | Value stored in `selected`. |
| `helpText` | `React.ReactNode` | Optional per-choice help text. |
| `disabled` | `boolean` | Optional per-choice disabled flag, OR-ed with the fieldset `disabled`. |

## RangeSlider

Controlled slider whose `value` is a number (single thumb) or `[number, number]` tuple (dual thumbs, always emitted as `[start, end]`). Values are clamped to `[min, max]` and ordered; in dual mode `minDistance` keeps the thumbs apart by clamping the moving side. Header shows label plus a readout (`output` override, or `${start} – ${end}` / `start`) marked `aria-hidden`, with optional `prefix`/`suffix`. `...rest` spreads onto the native `<input type="range">` (onto both inputs in dual mode) and `className` goes on the wrapper. **Demos:** `#/forms-selection/range-slider`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `V extends RangeSliderValue` (`number \| [number, number]`) | — | Required controlled value. |
| `onChange` | `(value: V) => void` | — | Required; receives the clamped next value in the same single/dual shape. |
| `label` | `React.ReactNode` | — | Required label, associated with the start (or only) input. |
| `labelHidden` | `boolean` | `false` | Visually hides the label. |
| `min` | `number` | `0` | Lower bound (non-finite values fall back to `0`). |
| `max` | `number` | `100` | Upper bound (non-finite values fall back to `100`). |
| `step` | `number` | `1` | Step; non-positive or non-finite values fall back to `1`. |
| `minDistance` | `number` | `0` | Minimum gap between thumbs in dual mode. |
| `output` | `React.ReactNode` | — | Overrides the header readout. |
| `prefix` | `React.ReactNode` | — | Affix before the readout. |
| `suffix` | `React.ReactNode` | — | Affix after the readout. |
| `helpText` | `React.ReactNode` | — | Help text, replaced by `error`. |
| `error` | `React.ReactNode` | — | `InlineError` message; marks the slider invalid. |
| `disabled` | `boolean` | `false` | Disables the range input(s). |
| `tone` | `"default" \| "success" \| "critical"` | `"default"` | Colour tone modifier. |
| `id` | `string` | generated | Base id; dual mode uses `${id}-start` and `${id}-end` inputs. |
| `...rest` | `Omit<React.ComponentProps<"input">, "type" \| "size" \| "value" \| "defaultValue" \| "onChange" \| "min" \| "max" \| "step" \| "prefix">` | — | Spread onto each native range input (`name`, `ref`, `aria-*`, handlers). |

## Tag

Label rendered in one of four roots depending on which interaction props are present. With `onRemove`, the root is a `<span>` containing the label (an `<a>` when `url` is set) and a remove `<button>` that stops click propagation; if `onClick` is also set without `url` and not disabled, the span becomes `role="button"` with `tabIndex={0}` and Enter/Space activation. Without `onRemove`: `url` renders an `<a>`, otherwise `onClick` renders a `<button type="button">`, otherwise a `<span>`. `disabled` removes `href`, drops `onClick`, sets `aria-disabled` and disables the remove button; `...rest` spreads onto the root element. **Demos:** `#/forms-selection/tag`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | Required label content. |
| `onRemove` | `() => void` | — | Renders the remove button; its accessible name is `Remove <text>` for string children, else `Remove` (hard-coded). |
| `onClick` | `() => void` | — | Makes the tag interactive (span role button, `<button>`, or link click handler). |
| `disabled` | `boolean` | `false` | Disables interaction and the remove button; removes link `href`. |
| `size` | `"micro" \| "slim" \| "medium"` | `"medium"` | Tag size; also picks the remove icon size. |
| `tone` | `TagTone` | `"default"` | Colour tone (21 values below). |
| `url` | `string` | — | Renders link semantics (`<a>` root, or nested `<a>` when `onRemove` is set). |
| `...rest` | `Omit<React.HTMLAttributes<HTMLElement>, "onClick" \| "children">` | — | Spread onto the root element (`onKeyDown` is chained when the span is the interactive root). |

### TagTone
`default`, `info`, `success`, `warning`, `critical`, `attention`, `new`, `magic`, `primary`, `primary-strong`, `primary-solid`, `danger`, `danger-strong`, `new-strong`, `info-strong`, `success-strong`, `warning-strong`, `critical-strong`, `attention-strong`, `read-only`, `enabled`.

## Filters

Filter bar with a hidden-label search `TextField`, an "Add filter" popover listing filters and the active filter's control, optional pinned filter shortcuts, removable applied-filter `Tag`s (`size="slim"`) and a "Clear all" button. `open`/`activeKey` are internal: clicking a filter item sets it active and calls `onAddFilterClick(key)`; the panel closes on outside pointer-down (`useClickOutside` on the add-button wrapper), Escape (`useEscapeKey`), or "Done", returning focus to the query input (or the add button when `queryFieldHidden`). The panel is rendered inline inside `.ui-filters__add-wrap` — **not portalled** — and there is no focus trap. No rest props or ref are forwarded; `className` goes on the root. No English strings ("Search", "Loading filters", "Add filter", "Done", "Clear all") are configurable. **Demos:** `#/forms-selection/filters`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `queryValue` | `string` | — | Controlled search query value. |
| `onQueryChange` | `(value: string) => void` | — | Called as the search field changes or is cleared. |
| `filters` | `FiltersFilter[]` | — | Required list of available filters rendered in the panel. |
| `appliedFilters` | `FiltersAppliedFilter[]` | — | Required applied filters rendered as removable tags. |
| `onAddFilterClick` | `(key: string) => void` | — | Called when a panel filter item or pinned shortcut is clicked. |
| `onClearAll` | `() => void` | — | Shows the "Clear all" button (only with applied filters) and handles its click. |
| `disabled` | `boolean` | `false` | Disables controls and removes tag remove handlers. |
| `queryFieldHidden` | `boolean` | `false` | Hides the search field; fallback focus moves to the add button. |
| `filtersHidden` | `boolean` | `false` | Hides the add-filter button and panel (pinned filters still render). |
| `pinnedFilters` | `string[]` | — | Filter keys to pin as shortcut buttons, merged with `FiltersFilter.pinned`. |
| `queryPlaceholder` | `string` | `"Search"` | Placeholder for the search field. |
| `loading` | `boolean` | `false` | Sets `aria-busy` and shows a spinner labelled `"Loading filters"`. |
| `additionalAction` | `React.ReactNode` | — | Extra node rendered in the bar after pinned filters. |
| `children` | `React.ReactNode` | — | Rendered below the bar when provided. |
| `className` | `string` | — | Added to the root `.ui-filters` wrapper. |

### FiltersFilter / FiltersAppliedFilter
| Type | Field | Type | Description |
| --- | --- | --- | --- |
| `FiltersFilter` | `key` | `string` | Unique filter identifier. |
| `FiltersFilter` | `label` | `React.ReactNode` | Panel item and body heading text. |
| `FiltersFilter` | `filter` | `React.ReactNode` | Control rendered in the panel body when the filter is active. |
| `FiltersFilter` | `shortcut` | `React.ReactNode` | Optional shortcut hint rendered in a `<kbd>`. |
| `FiltersFilter` | `pinned` | `boolean` | Optional; pins the filter as a shortcut button. |
| `FiltersAppliedFilter` | `key` | `string` | Unique tag key. |
| `FiltersAppliedFilter` | `label` | `React.ReactNode` | Tag content. |
| `FiltersAppliedFilter` | `onRemove` | `() => void` | Called when the tag's remove button is clicked. |

## DropZone

Label-wrapped drop area around a visually hidden `<input type="file">`. Handlers are React HTML5 drag events (`dragEnter`, `dragOver`, `dragLeave`, `drop`) on the `<label>` plus click-to-browse through the input; there is no file-system drag support and no native attributes, rest props or ref are forwarded (`className` only on the wrapper). Each drop or browse validates files in order — `effectiveAccept` (the `accept` prop, or `image/*`/`video/*` from `type`), then `maxSize`, then `customValidator` — and calls `onDrop(all, accepted, rejected)`. Without `allowMultiple`, only the first accepted file is kept and the rest are moved to `rejected`. Internal state lists accepted file names (accumulating when multiple) and shows the first rejection reason as an alert until the next batch is processed. **Demos:** `#/forms-inputs/drop-zone`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Required label; string labels also become the hidden input's `aria-label` (fallback `"Upload files"`). |
| `labelHidden` | `boolean` | `false` | Visually hides the field label. |
| `accept` | `string` (optional) | — | Comma-separated accept tokens: MIME types, `type/*`, `*/*`/`*`, or `.ext` extensions. |
| `type` | `"file" \| "image" \| "video"` | `"file"` | Defaults accept to `image/*` or `video/*` and picks the default title. |
| `maxSize` | `number` (optional) | — | Maximum file size in bytes (finite values only). |
| `allowMultiple` | `boolean` | `false` | Allows multiple files (`multiple` input and accumulated file list). |
| `disabled` | `boolean` | `false` | Disables the input and ignores drag/drop handling. |
| `error` | `React.ReactNode` | — | Footer `InlineError`; marks the zone invalid. |
| `customValidator` | `(file: File, context: DropZoneValidationContext) => boolean \| string \| undefined` | — | Return `false` for a generic rejection, a string as the reason, or `true`/`undefined` to accept. |
| `overlayText` | `React.ReactNode` | — | Text shown over the zone while dragging over it. |
| `title` | `React.ReactNode` | type-based English text | Replaces the default "Drop files/images/videos here to upload" title. |
| `hint` | `React.ReactNode` | built from accept/maxSize | Replaces the default `or click to browse — <accept> (max <size>)` hint. |
| `onDrop` | `(files: File[], accepted: File[], rejected: File[]) => void` | — | Required; called for every batch with all, accepted and rejected files. |
| `children` | `React.ReactNode` | — | Replaces the default title + hint content inside the zone. |
| `id` | `string` | generated | Input id and htmlFor target; derives error/rejection ids. |
| `className` | `string` | — | Added to the root `.ui-drop-zone-field` wrapper. |

### DropZoneValidationContext
| Field | Type | Description |
| --- | --- | --- |
| `accept` | `string` (optional) | Effective accept string after applying the `type` default. |
| `maxSize` | `number` (optional) | The `maxSize` prop in bytes, if set. |
| `type` | `"file" \| "image" \| "video"` | The `type` prop. |

## DatePicker

Controlled calendar grid (or two consecutive months with `multiMonth`) that is always visible and renders inline — no popover, no input. `month` is **0-based** (`0` = January) and pairs with `year`; `onMonthChange(month, year)` is emitted by the previous/next buttons (disabled when the callback is absent), by PageUp/PageDown, and when arrow navigation moves focus outside the displayed months. `selected` accepts a `Date` or, with `allowRange`, a `DatePickerRange`; `onChange` is typed `Date | DatePickerRange | null`, but the component never emits `null` — in range mode the first click emits `{ start: day, end: day }` and the second emits an ordered range, and the pending start resets when `allowRange` turns off. Day comparisons use local-time start-of-day. The grid is a roving-tabindex `role="grid"` with Arrow keys (day/week), Home/End (week start/end per `weekStartsOn`), PageUp/PageDown (month) and Enter/Space to select. `className` goes on the root; no other native attributes or ref are forwarded. **Demos:** `#/forms-inputs/date-picker`

### Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `month` | `number` | — | Required 0-based month of the first displayed grid. |
| `year` | `number` | — | Required year of the first displayed grid. |
| `selected` | `Date \| DatePickerRange` | — | Selected day or range. |
| `onChange` | `(value: Date \| DatePickerRange \| null) => void` | — | Called with a new `Date` (single) or range object; never called with `null` by the component. |
| `onMonthChange` | `(month: number, year: number) => void` | — | Called with a 0-based month when navigation changes months; required for nav buttons to be enabled. |
| `allowRange` | `boolean` | `false` | Switches clicks to two-step range selection and renders range styling. |
| `disableDatesBefore` | `Date` | — | Days before this date (start-of-day comparison) are disabled. |
| `disableDatesAfter` | `Date` | — | Days after this date are disabled. |
| `disableSpecificDates` | `Date[]` | — | Individual days to disable (matched by year/month/day). |
| `weekStartsOn` | `0 \| 1` | `0` | First column of the week: `0` Sunday, `1` Monday. |
| `multiMonth` | `boolean` | `false` | Shows two consecutive months and pages by two. |
| `monthLabels` | `string[]` | English January–December | Month names indexed by month number; missing entries fall back to the defaults. |
| `weekdayLabels` | `string[]` | `["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]` | Weekday names indexed by `Date.getDay()`. |
| `dayAccessibilityLabelPrefix` | `string` | `""` | Prepended to each day button's `aria-label` (`<prefix><weekday>, <month> <day>, <year>`). |
| `className` | `string` | — | Added to the root `.ui-date-picker` wrapper. |

### DatePickerRange
| Field | Type | Description |
| --- | --- | --- |
| `start` | `Date` | Range start; reversed input is normalised for display and the emitted object is ordered. |
| `end` | `Date` | Range end (equal to `start` after the first click of a new range). |

## Notes

- **Shared field chrome:** `TextField`, `TextArea`, `Select`, `Combobox`, `DropZone` and `RangeSlider` render `helpText` only when no `error` is present; `error` additionally forces the invalid state. Field ids derive from `id` (or `useId`): `${id}-help`, `${id}-error`, `${id}-label`, and `aria-describedby` references whichever of error/help is actually rendered.
- **TextField / TextArea:** `onChange` is `(value, event)` rather than the native event-only handler, and both support controlled/uncontrolled switching by seeding internal state from the last controlled value. `autoSize` only applies when `multiline` is truthy. `connectedLeft`/`connectedRight` square the shared shell corner via CSS `:has()` and flag invalid focus rings via `:has(.ui-field__shell--invalid)`.
- **Clear button:** TextField `clearButton` accepts `"never"`, `"always"` or `"while-editing"` (visible when focused); it is suppressed while disabled/readOnly or when the value is empty. Its label is `Clear <label>` for string labels, else `Clear`.
- **Select:** Listbox keyboard support is ArrowDown/ArrowUp (open or move), Home/End, Enter/Space (open or select), Tab (close) and Escape (close via `useLayer`); there is no typeahead. `...rest` spreads to the wrapper div, not the trigger, and `onKeyDown` passed there will not reach the trigger.
- **Combobox / Autocomplete:** Both use the shared listbox hook (filter by label, value or `keywords`, so they do support type-to-filter) with panels portalled to `document.body` and positioned by `useAnchoredPanel` against the shell (Combobox) or container (Autocomplete), refs passed to `useLayer` for Escape and outside-pointer dismissal. Combobox sets `singleSelectQuery: "label"` (query becomes the chosen label), Autocomplete sets `"clear"`. Autocomplete clones the `textField` element with combobox ARIA and only wraps `onClearButtonClick` for non-string element types (i.e. custom components such as `TextField`).
- **DatePicker:** `month` is 0-based everywhere (`month`, `onMonthChange`). `onChange` never emits `null`. Navigation that moves focus outside the displayed months calls `onMonthChange`; without that callback the nav buttons are disabled but keyboard navigation still requests month changes. Hard-coded English strings: visually hidden instructions ("Use the arrow keys to move between dates and Enter to select."), `"Previous month"`/`"Next month"` button labels.
- **RangeSlider:** In dual mode the two native inputs have hard-coded `aria-label="Minimum"` and `"Maximum"`; any `aria-label` in `...rest` is spread before these and overwritten. The header readout is `aria-hidden` with no `role="status"` or live region.
- **Checkbox / RadioButton:** Both render their own inline error/help spans rather than `InlineError`, and both accept a `ref` merged to the native input. RadioButton's uncontrolled group sync relies on a document-level `change` listener matching `name`.
- **ChoiceList:** Fully controlled; every choice is rendered with `checked={selected.includes(value)}`, so an uncontrolled default is not possible.
- **Tag:** See the render matrix above; when both `url` and `onClick` are set without `onRemove`, the `<a>` gets the click handler. With `onRemove` plus `url`, the link is nested inside the root span and `onClick` lives on the inner `<a>`. A disabled tag with `url` renders an anchor without `href` and `tabIndex={-1}`.
- **Filters:** The add-filter panel is inline (not portalled), has `role="dialog"` and `aria-label="Add filter"` but no focus trap; dismissal uses `useClickOutside` on the add-button wrapper and `useEscapeKey`, and Escape in the search field closes the panel if open or refocuses the search field. All visible strings ("Search", "Loading filters", "Add filter", "Done", "Clear all") are hard-coded English.
- **DropZone:** Only HTML5 drag events are handled (no pointer-based file drag, no directory upload). Acceptance checks `file.type`/extension tokens; rejected batches surface only the first reason. `type` affects defaults and validation context only. Default titles/hints and rejection messages are hard-coded English.
- **No rest forwarding:** `Combobox`, `Autocomplete`, `DropZone`, `Filters` and `DatePicker` accept only the props listed (plus `className` where shown); `Select` spreads rest onto its wrapper `div` only. `Form`, `FormLayout`, `FormLayoutGroup`, `Label`, `InlineError`, `TextField`, `TextArea`, `Checkbox`, `RadioButton`, `ChoiceList` and `RangeSlider` spread rest onto their underlying element as noted in each table.
