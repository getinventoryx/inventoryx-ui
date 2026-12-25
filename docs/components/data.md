# Data display

Tables, resource lists and description lists for presenting records. None of these components sorts data internally: sorting state and row order are owned by the caller and driven through controlled props and callbacks. Live, interactive demos are available on the showcase (`pnpm showcase`) at `#/data`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`IndexTable`](../../src/data/IndexTable.tsx) | Lightweight table with controlled sorting, expansion, empty/loading states and pagination. | `src/data/IndexTable.tsx` |
| [`IndexTableRow`](../../src/data/IndexTable.tsx) | Hand-written body row for `IndexTable` children with disabled and row-index support. | `src/data/IndexTable.tsx` |
| [`IndexTableCell`](../../src/data/IndexTable.tsx) | Hand-written cell for `IndexTable` children with text alignment. | `src/data/IndexTable.tsx` |
| [`DataTable`](../../src/data/DataTable.tsx) | Generic typed table with controlled sorting, density, responsive columns and expansion. | `src/data/DataTable.tsx` |
| [`ResourceList`](../../src/data/ResourceList.tsx) | Generic record list with header count, sort `Select`, filter slot, loading skeletons and empty states. | `src/data/ResourceList.tsx` |
| [`ResourceItem`](../../src/data/ResourceList.tsx) | List item for `ResourceList` with media, title, subtitle, actions and shortcut actions. | `src/data/ResourceList.tsx` |
| [`DescriptionList`](../../src/data/DescriptionList.tsx) | Term/description grid in vertical or inline layout. | `src/data/DescriptionList.tsx` |
| [`DescriptionListItem`](../../src/data/DescriptionList.tsx) | Single term and description pair for `DescriptionList` children. | `src/data/DescriptionList.tsx` |

## IndexTable

Compact table with a sticky header, controlled sorting, optional row expansion and a `pagination` slot. **Demos:** `#/data/index-table`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `headings` | `IndexTableHeading[]` | — | Required. Column definitions, in render order. |
| `rows` | `IndexTableRowData[]` | `[]` | Array rows (`ReactNode[]`) or row objects. Ignored when `children` is set. |
| `getRowId` | `(row: IndexTableRowData, index: number) => string` | array rows: `String(index)`; objects: `row.id` | Stable row id used for expansion state and keys. |
| `sort` | `IndexTableSort` | — | Controlled sort state; drives the icon and `aria-sort`. |
| `defaultSortDirection` | `IndexTableSortDirection` | `"ascending"` | First direction for an unsorted column when `onSort` fires. |
| `sortToggleLabels` | `IndexTableSortToggleLabels` | — | Custom `aria-label` text for the next sort direction; a heading's own labels win. |
| `onSort` | `(columnId: string, direction: IndexTableSortDirection) => void` | — | Makes sortable headings interactive; receives the next column and direction. |
| `loading` | `boolean` | `false` | With no rows, renders a "Loading …" status row; with body content, overlays a spinner and sets `aria-busy`. |
| `emptyState` | `React.ReactNode` | `<EmptyState title="No {plural} yet" />` | Shown when not loading, `children` is unset and `rows` is empty. |
| `resourceName` | `IndexTableResourceName` | `{ singular: "item", plural: "items" }` | Accessible names: region label, caption, loading and empty text, disclosure labels. |
| `condensed` | `boolean` | `false` | Reduces cell padding. |
| `hasZebraStriping` | `boolean` | `false` | Shades even rows. |
| `lastColumnSticky` | `boolean` | `false` | Pins the last non-hidden heading column to the right edge during horizontal scroll. |
| `children` | `React.ReactNode` | — | Manual rows (`IndexTableRow` / `IndexTableCell`); takes precedence over `rows`. |
| `pagination` | `React.ReactNode` | — | Rendered below the scroll area when not `null`. |
| `expandable` | `boolean` | `false` | Together with `renderSubRow`, adds a disclosure button before the first cell of each row. |
| `renderSubRow` | `(row: IndexTableRowData, index: number) => React.ReactNode` | — | Content of the expanded row spanning all columns; receives the original row. |
| `expandedRows` | `string[]` | uncontrolled | Controlled expanded row ids; when omitted, rows with `expanded: true` seed internal state. |
| `onExpandedChange` | `(ids: string[]) => void` | — | Called with the next list of expanded ids. |
| `...rest` | `React.ComponentProps<"div">` | — | Native attributes land on the root `<div>`, not on the scroll region. |

### Heading and row shapes

| Type | Field | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `IndexTableHeading` | `id` | `string` | — | Required. Column id passed to `onSort` and compared with `sort.column`. |
| `IndexTableHeading` | `title` | `React.ReactNode` | — | Required. Header content. |
| `IndexTableHeading` | `alignment` | `"start" \| "center" \| "end"` | — | Header and cell text alignment. |
| `IndexTableHeading` | `hidden` | `boolean` | `false` | Hides the header and matching cell, and excludes the column from sorting and stickiness. |
| `IndexTableHeading` | `sortable` | `boolean` | `false` | Renders a sort button when `onSort` is also provided. |
| `IndexTableHeading` | `defaultSortDirection` | `IndexTableSortDirection` | `defaultSortDirection` prop | First direction when this column becomes the sorted column. |
| `IndexTableHeading` | `sortToggleLabels` | `IndexTableSortToggleLabels` | `sortToggleLabels` prop | Per-heading sort label overrides. |
| `IndexTableHeading` | `minWidth` | `string` | `"8rem"` | Minimum width for the header and cells. |
| `IndexTableRowItem` | `id` | `string` | — | Required. Row id used for expansion state. |
| `IndexTableRowItem` | `cells` | `React.ReactNode[]` | — | Required. Cells matched to `headings` by position. |
| `IndexTableRowItem` | `disabled` | `boolean` | `false` | Sets `aria-disabled`, mutes the row and disables its disclosure button. |
| `IndexTableRowItem` | `accessibilityLabel` | `string` | — | Row name used in the disclosure button label. |
| `IndexTableRowItem` | `expanded` | `boolean` | `false` | Seeds internal expansion state when `expandedRows` is omitted. |
| `IndexTableSort` | `column` | `string` | — | Required. Sorted column id. |
| `IndexTableSort` | `direction` | `IndexTableSortDirection` | — | Required. One of `"ascending" \| "descending"`. |
| `IndexTableSortToggleLabels` | `ascending` / `descending` | `string` | — | Label text for the next direction. |
| `IndexTableResourceName` | `singular` / `plural` | `string` | — | Required. Singular and plural resource nouns. |
| `IndexTableRowData` | — | `React.ReactNode[] \| IndexTableRowItem` | — | Either a plain cell array or a row object. |

## IndexTableRow

Body row for `IndexTable` written as children. **Demos:** `#/data/index-table`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` | — | Row id stringified onto the `<tr>`; used by expansion state for manual rows. |
| `disabled` | `boolean` | `false` | Sets `aria-disabled` and mutes the row. |
| `position` | `number` | — | Zero-based body index; sets `aria-rowindex` to `position + 2` (the header is row 1). |
| `...rest` | `React.ComponentProps<"tr">` | — | Native attributes forwarded to the `<tr>`. |

## IndexTableCell

Cell for `IndexTable` written as children. **Demos:** `#/data/index-table`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alignment` | `"start" \| "center" \| "end"` | — | Text alignment of the cell. |
| `...rest` | `React.ComponentProps<"td">` | — | Native attributes forwarded to the `<td>`. |

## DataTable

Generic typed table with controlled sorting, density presets, responsive column hiding, expansion and footer/pagination slots. **Demos:** `#/data/data-table`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `DataTableColumn<T>[]` | — | Required. Column definitions. |
| `rows` | `T[]` | — | Required. One entry per body row. |
| `getRowId` | `(row: T) => string` | — | Required. Stable row id used as key and for `expandedRows`. |
| `caption` | `string` | `"Data table"` | Accessible name of the scroll region and the visually hidden caption. |
| `emptyState` | `React.ReactNode` | `<EmptyState title="No results" />` | Shown when `rows` is empty. |
| `loading` | `boolean` | `false` | Only sets `aria-busy` on the scroll region; no spinner, overlay or message is rendered. |
| `sort` | `DataTableSort` | — | Controlled sort state; drives the icon and `aria-sort`. |
| `onSortChange` | `(sort: DataTableSort) => void` | — | Makes sortable columns interactive; a new column starts ascending and the table does not reorder rows. |
| `renderSubRow` | `(row: T, index: number) => React.ReactNode` | — | Enables expansion: adds a disclosure button to the first column and renders this content in a detail row. |
| `canExpand` | `(row: T) => boolean` | `true` for every row | Per-row guard; rows returning `false` show an empty spacer instead of a disclosure button. |
| `expandedRows` | `string[]` | uncontrolled | Controlled expanded row ids. |
| `onExpandedChange` | `(ids: string[]) => void` | — | Called with the next list of expanded ids. |
| `footer` | `React.ReactNode` | — | Rendered in a full-width `<tfoot>` row when not `null`. |
| `density` | `"compact" \| "comfortable" \| "spacious"` | `"comfortable"` | Cell padding preset. |
| `embedded` | `boolean` | `false` | Removes border and background, makes cells transparent and visually hides the header row. |
| `bordered` | `boolean` | `false` | Restores border, radius and surface background inside a `SectionCard` body, where the table is borderless by default. |
| `pagination` | `React.ReactNode` | — | Rendered below the scroll region when not `null`. |
| `ref` | `React.Ref<HTMLDivElement>` | — | Attached to the scroll region (`role="region"`), not the root. |
| `...rest` | `React.ComponentProps<"div">` | — | Native attributes land on the root `<div>`. |

### Column and sort shapes

| Type | Field | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `DataTableColumn<T>` | `key` | `string` | — | Required. Column id and fallback row property lookup. |
| `DataTableColumn<T>` | `header` | `React.ReactNode` | — | Required. Header content. |
| `DataTableColumn<T>` | `align` | `"start" \| "center" \| "end"` | — | Header and cell text alignment. |
| `DataTableColumn<T>` | `className` | `string` | — | Extra class on header cells. |
| `DataTableColumn<T>` | `cellClassName` | `string` | — | Extra class on body cells. |
| `DataTableColumn<T>` | `hideBelow` | `"compact" \| "sidebar"` | — | Hides the column below 720px (`compact`) or 920px (`sidebar`). |
| `DataTableColumn<T>` | `sortable` | `boolean` | `false` | Renders a sort button when `onSortChange` is also provided. |
| `DataTableColumn<T>` | `width` | `string` | — | Width style on header and body cells. |
| `DataTableColumn<T>` | `minWidth` | `string` | `width` when it is not a percentage, else `"8rem"` | Minimum width for header and body cells. |
| `DataTableColumn<T>` | `render` | `(row: T) => React.ReactNode` | — | Cell renderer; falls back to `row[column.key]`. |
| `DataTableSort` | `column` | `string` | — | Required. Sorted column key. |
| `DataTableSort` | `direction` | `"ascending" \| "descending"` | — | Required. Sort direction. |

## ResourceList

Generic list of records with header controls, filter slot, loading skeletons and distinct empty and filtered-empty states. **Demos:** `#/data/resource-list`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | — | Required. Records passed to `renderItem` in the given order. |
| `renderItem` | `(item: T) => ResourceItemData` | — | Required. Maps each record to props for a rendered `ResourceItem`. |
| `totalItemsCount` | `number` | — | Renders a live count with the resource noun and causes the header to appear. |
| `resourceName` | `IndexTableResourceName` | `{ singular: "item", plural: "items" }` | Nouns used in the count, loading status and default empty states. |
| `loading` | `boolean` | `false` | Sets `aria-busy` and replaces the items with three skeleton rows and a status message. |
| `emptyState` | `React.ReactNode` | `<EmptyState title="No {plural} yet" />` | Shown when `items` is empty and `filtered` is `false`. |
| `emptySearchState` | `React.ReactNode` | `<EmptyState title="No {plural} match this view" />` | Shown when `items` is empty and `filtered` is `true`. |
| `filtered` | `boolean` | `false` | Selects the filtered empty state. |
| `filterControl` | `React.ReactNode` | — | Rendered in its own bar between the header and the items. |
| `sortOptions` | `ResourceListSortOption[]` | — | When non-empty, renders a hidden-label `Select` in the header. |
| `sortValue` | `string` | first option's `value` or `""` | Selected sort value. |
| `onSortChange` | `(value: string) => void` | — | Called with the selected value; the sort `Select` is disabled without it. |
| `sortAccessibilityLabel` | `string` | `"Sort by"` | Label of the sort `Select`. |
| `alternateTool` | `React.ReactNode` | — | Alternative control rendered before the sort `Select`. |
| `headerContent` | `React.ReactNode` | — | Custom content at the start of the header. |
| `pagination` | `React.ReactNode` | — | Rendered below the list when not `null`. |
| `...rest` | `React.ComponentProps<"div">` | — | Native attributes forwarded to the root `<div>`. |

### Item and sort shapes

| Type | Field | Type | Description |
| --- | --- | --- | --- |
| `ResourceItemData` | `id` | `string` | Required. Item id, written to `data-resource-id` and used as the React key. |
| `ResourceItemData` | `title` | `React.ReactNode` | Required. Primary line. |
| `ResourceItemData` | `media` | `React.ReactNode` | Optional media block before the content. |
| `ResourceItemData` | `subtitle` | `React.ReactNode` | Secondary line under the title. |
| `ResourceItemData` | `actions` | `React.ReactNode` | Actions at the end of the title row, revealed on hover or focus. |
| `ResourceItemData` | `shortcutActions` | `React.ReactNode` | Actions at the end of the item, revealed on hover or focus. |
| `ResourceItemData` | `children` | `React.ReactNode` | Extra content below the subtitle. |
| `ResourceItemData` | `accessibilityLabel` | `string` | Sets `aria-label` on the `<li>`. |
| `ResourceItemData` | `className` | `string` | Extra class on the `<li>`. |
| `ResourceListSortOption` | `label` | `string` | Required. Option label. |
| `ResourceListSortOption` | `value` | `string` | Required. Option value passed to `onSortChange`. |
| `ResourceListSortOption` | `disabled` | `boolean` | Disables the option. |

## ResourceItem

List item rendered inside `ResourceList`, or usable directly inside a `<ul>`. **Demos:** `#/data/resource-list`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Required. Written to `data-resource-id`. |
| `title` | `React.ReactNode` | — | Required. Primary line. |
| `media` | `React.ReactNode` | — | Media block before the content. |
| `subtitle` | `React.ReactNode` | — | Secondary line under the title. |
| `actions` | `React.ReactNode` | — | Actions at the end of the title row. |
| `shortcutActions` | `React.ReactNode` | — | Actions at the end of the item. |
| `children` | `React.ReactNode` | — | Extra content below the subtitle. |
| `accessibilityLabel` | `string` | — | Sets `aria-label` on the `<li>`. |
| `className` | `string` | — | Extra class on the `<li>`. |
| `...rest` | `Omit<React.ComponentProps<"li">, "children" \| "title" \| "color">` | — | Native attributes forwarded to the `<li>`. |

## DescriptionList

Grid of term/description pairs. **Demos:** `#/data/description-list`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DescriptionListItemData[]` | — | Pairs rendered before `children`; keyed by `item.id ?? index`. |
| `gap` | `"0" \| "025" \| "1" \| "15" \| "2" \| "3" \| "4"` | `"2"` | Row gap token applied to the list (`"0"` sets `gap: 0`). |
| `condensed` | `boolean` | `false` | Removes the item row gap and uses smaller term and description text. |
| `variant` | `"vertical" \| "inline"` | `"vertical"` | Inline places term and description side by side at a 30% / remainder split. |
| `children` | `React.ReactNode` | — | Manual `DescriptionListItem` children appended after `items`. |
| `...rest` | `Omit<React.ComponentProps<"dl">, "children">` | — | Native attributes forwarded to the `<dl>`. |

### Item shape

| Type | Field | Type | Description |
| --- | --- | --- | --- |
| `DescriptionListItemData` | `term` | `React.ReactNode` | Required. Term content. |
| `DescriptionListItemData` | `description` | `React.ReactNode` | Required. Description content. |
| `DescriptionListItemData` | `id` | `string` | Optional key; not written to the DOM. |

## DescriptionListItem

A single `<dt>` / `<dd>` pair inside `DescriptionList`. **Demos:** `#/data/description-list`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `term` | `React.ReactNode` | — | Required. Term content. |
| `description` | `React.ReactNode` | — | Required. Description content. |
| `...rest` | `React.ComponentProps<"div">` | — | Native attributes forwarded to the wrapping `<div>`. |

## Notes

**IndexTable.** Sorting is fully controlled with no internal sort state: clicking a sortable header calls `onSort(columnId, nextDirection)`, flipping the direction of the sorted column or using `heading.defaultSortDirection ?? defaultSortDirection` for another column. A header renders a sort button only when `heading.sortable`, `onSort` is set and the heading is not hidden. `aria-sort` is `sort.direction` on the sorted column when `sort` is set, `"none"` on sortable columns and omitted otherwise (hidden headings always omit it). The default button label is `Sort by {title} {direction}` when `title` is a string or number, otherwise `Sort {direction}`; `sortToggleLabels` (per heading, then table-wide) override it. `getRowId` overrides row ids (array rows default to the stringified index, row objects to `row.id`); duplicate ids are suffixed `id::n` as keys. The empty state (`emptyState` or `EmptyState` "No {plural} yet") renders only when not loading, `children` is unset and `rows` is empty, and drops the border and header row. While loading with no rows, a full-width status row shows a spinner and "Loading {plural}…"; while loading with rows or children, a transparent overlay with a spinner covers the body and the scroll region gets `aria-busy`. Passing `children` replaces `rows` entirely, even while `rows` or `loading` are set. Expansion needs both `expandable` and `renderSubRow`: `expandedRows` makes it controlled, otherwise internal state is seeded once from rows with `expanded: true`; the disclosure button sits before the first cell, is disabled for disabled rows, controls a full-width sub-row, and `onExpandedChange` always receives the next id list. `lastColumnSticky` pins the last non-hidden heading column (or the last cell when there are no headings) to the right edge with a divider shadow. The table sits in a focusable `role="region"` scroll container labelled with `resourceName.plural`, with a visually hidden `<caption>` of the same text; `...rest` attributes go to the outer root `<div>`.

**DataTable.** Generic `<T>` with a required `getRowId`; duplicate ids become `id::n` keys, and cell content is `column.render(row)` or `row[column.key]`. Sorting is controlled: a header is interactive only when `column.sortable` and `onSortChange` are set; clicking emits `{ column, direction }`, with a new column starting `"ascending"` and the sorted column toggling direction. `aria-sort` mirrors `sort` as in `IndexTable`, and rows are never reordered internally. `density` sets cell padding; `embedded` removes border and surface, makes cells transparent and visually hides the header while keeping it for assistive technology; `bordered` only matters inside a `SectionCard` body, where the table is borderless and transparent by default (outside it the table is always bordered). `hideBelow: "compact"` hides a column below 720px and `"sidebar"` below 920px; when `renderSubRow` is set the first column ignores `hideBelow` so the disclosure stays visible. Expansion is enabled by `renderSubRow` alone (no boolean prop); `canExpand` defaults to `true` and rows returning `false` get an `aria-hidden` spacer instead of a button; `expandedRows` controls state when provided, otherwise it is internal, and the disclosure is labelled `Expand row N` / `Collapse row N`. `footer` renders in a full-width `<tfoot>` cell and `pagination` below the scroll region. `loading` only sets `aria-busy` on the scroll region: no spinner, overlay or message, and an empty `rows` array still renders `emptyState` (default "No results") even while loading; the empty table removes its border and hides the header row. The focusable `role="region"` scroll container carries `aria-label` equal to `caption` (default `"Data table"`), mirrored in a visually hidden `<caption>`; `ref` attaches to that region, while `...rest` and `className` go to the root `<div>`.

**ResourceList and ResourceItem.** The header renders when any of `headerContent`, non-empty `sortOptions`, `alternateTool` or `totalItemsCount` is set; the count is `aria-live="polite"` and uses the singular or plural noun. Sorting is a hidden-label `slim` `Select` labelled by `sortAccessibilityLabel` (default `"Sort by"`), valued `sortValue ?? sortOptions[0]?.value ?? ""`, disabled without `onSortChange`, calling `onSortChange(value)`; `items` order is never changed internally. Slot order is header, `filterControl`, list, `pagination`. In `ResourceItem`, `actions` and `shortcutActions` sit at `opacity: 0` until hover or focus-within, and stay visible under `hover: none`. `loading` sets `aria-busy` on the root and replaces the list with a visually hidden `role="status"` "Loading {plural}" message and three `aria-hidden` skeleton rows. With no items, `filtered` false shows `emptyState` or "No {plural} yet"; `filtered` true shows `emptySearchState` or "No {plural} match this view". A non-loading empty list loses its border and background. Below 480px the title row wraps, action margins reset, and item padding and gap shrink. Rendered items are keyed by `id`, with duplicates suffixed `id::n`.

**DescriptionList.** `gap` values `0`, `025`, `1`, `15`, `2`, `3` and `4` map to the matching spacing tokens as the list row gap (default `"2"`; `"0"` sets `gap: 0`). `condensed` zeroes the gap between term and description and reduces both font sizes. `variant="inline"` lays each item out as `minmax(0, 30%) minmax(0, 1fr)` with a `--space-3` column gap, collapsing to one stacked column with a `--space-025` gap at 480px and below. `items` are keyed by `item.id ?? index` (the id is not written to the DOM) and rendered before manual `DescriptionListItem` children, which forward native `<div>` attributes such as `id`.
