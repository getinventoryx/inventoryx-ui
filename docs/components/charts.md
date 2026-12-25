# Charts

Bar, column, donut and line charts for reporting metrics. Every chart is drawn with plain SVG and CSS (no chart library) and pairs its visual with an accessible data table for assistive technology. Live, interactive demos are available on the showcase (`pnpm showcase`) at `#/charts`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`BarChart`](../../src/charts/BarChart.tsx) | Horizontal bars with a label, formatted value and optional hint per row. | `src/charts/BarChart.tsx` |
| [`ColumnChart`](../../src/charts/ColumnChart.tsx) | Vertical bars with value labels above and axis labels below. | `src/charts/ColumnChart.tsx` |
| [`DonutChart`](../../src/charts/DonutChart.tsx) | SVG ring with a centre value and a legend showing value and percentage. | `src/charts/DonutChart.tsx` |
| [`LineChart`](../../src/charts/LineChart.tsx) | Multi-series SVG line chart with axis ticks, sparse x labels and a legend. | `src/charts/LineChart.tsx` |

## Types

| Type | Summary | Source |
| --- | --- | --- |
| [`ChartDatum`](../../src/charts/chart-utils.ts) | One labelled value with optional tone, colour and hint. | `src/charts/chart-utils.ts` |
| [`ChartProps`](../../src/charts/chart-utils.ts) | Props shared by `BarChart`, `ColumnChart` and `DonutChart`. | `src/charts/chart-utils.ts` |
| [`ChartTone`](../../src/charts/chart-utils.ts) | Token tone union used for chart colours. | `src/charts/chart-utils.ts` |
| [`LineChartPoint`](../../src/charts/LineChart.tsx) | One x-axis point with a value per series key. | `src/charts/LineChart.tsx` |
| [`LineChartSeries`](../../src/charts/LineChart.tsx) | One line series definition (key, label, optional colour or tone). | `src/charts/LineChart.tsx` |

### ChartDatum

| Field | Type | Description |
| --- | --- | --- |
| `label` | `string` | Required. Category or point name; also used in the accessible description and table. |
| `value` | `number` | Required. Negative or non-finite values are treated as `0`. |
| `tone` | `ChartTone \| (string & {})` | Token tone name or alias (see `ChartTone`). |
| `color` | `string` | CSS colour string; hex literals are ignored. |
| `hint` | `React.ReactNode` | Extra line rendered under the bar; used by `BarChart` only. |

### ChartProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `ChartDatum[]` | — | Required. Values to render; an empty array shows `emptyLabel`. |
| `accessibilityLabel` | `string` | generated description | Overrides the label/caption derived from the data. |
| `emptyLabel` | `React.ReactNode` | `"No data"` | Rendered in place of the chart when there is no data. |
| `formatValue` | `(value: number) => React.ReactNode` | raw number | Formats displayed values; non-string/number results fall back to the raw number in text contexts such as the accessible description. |
| `...rest` | `Omit<React.ComponentProps<"div">, "color" \| "children">` | — | Native `<div>` attributes; `aria-label` is used as a label fallback when `accessibilityLabel` is absent. |

### ChartTone

| Type | Values |
| --- | --- |
| `ChartTone` | `"primary" \| "success" \| "warning" \| "critical" \| "attention" \| "new" \| "info" \| "neutral"` |
| Aliases | `brand` → `primary`, `danger` / `error` → `critical`, `muted` → `neutral` |

### LineChartSeries

| Field | Type | Description |
| --- | --- | --- |
| `key` | `string` | Required. Matches the key read from each point's `values`. |
| `label` | `string` | Required. Legend label and table column header. |
| `color` | `string` | CSS colour string; hex literals are ignored. |
| `tone` | `ChartTone` | Token tone used when no usable `color` is given. |

### LineChartPoint

| Field | Type | Description |
| --- | --- | --- |
| `label` | `string` | Required. X-axis label, row header ("Date" column) and dot title. |
| `values` | `Record<string, number \| null \| undefined>` | Required. Value per series key; `null` or non-finite values break the line. |

## BarChart

Horizontal bar for each datum, with the label and formatted value above the track. **Demos:** `#/charts/bar-chart`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `...ChartProps` | `ChartProps` | — | Shared `data`, `accessibilityLabel`, `emptyLabel` and `formatValue`. |
| `max` | `number` | largest data value (at least 1) | Upper bound of the scale; ignored unless finite and greater than 0. |
| `...rest` | `Omit<React.ComponentProps<"div">, "color" \| "children">` | — | Native attributes forwarded to the root `<div>`. |

## ColumnChart

Vertical bar for each datum, with value labels above the plot and axis labels below. **Demos:** `#/charts/column-chart`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `...ChartProps` | `ChartProps` | — | Shared `data`, `accessibilityLabel`, `emptyLabel` and `formatValue`. |
| `max` | `number` | largest data value (at least 1) | Upper bound of the scale; ignored unless finite and greater than 0. |
| `height` | `number` | `160` | Plot height in pixels, clamped to 48–480; non-finite values use 160. |
| `...rest` | `Omit<React.ComponentProps<"div">, "color" \| "children">` | — | Native attributes forwarded to the root `<div>`; `style` is merged after the internal custom properties. |

## DonutChart

SVG ring with a centred value and label, plus a legend listing each datum's value and percentage. **Demos:** `#/charts/donut-chart`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `...ChartProps` | `ChartProps` | — | Shared `data`, `accessibilityLabel`, `emptyLabel` and `formatValue`. |
| `centerValue` | `React.ReactNode` | raw total of values | Centre text; hidden from assistive technology. |
| `centerLabel` | `React.ReactNode` | — | Secondary centre line under the value; hidden from assistive technology. |
| `size` | `number` | `168` | Maximum ring diameter in pixels, clamped to 64–480. |
| `thickness` | `number` | `12` | Ring stroke width in the 100-unit viewBox, clamped to 1–49. |
| `...rest` | `Omit<React.ComponentProps<"div">, "color" \| "children">` | — | Native attributes forwarded to the root `<div>`. |

## LineChart

Multi-series SVG line chart with five horizontal axis ticks, sampled x-axis labels, optional dots and a legend. **Demos:** `#/charts/line-chart`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `LineChartPoint[]` | — | Required. Points in x-axis order. |
| `series` | `LineChartSeries[]` | — | Required. Series definitions, one line and legend item each. |
| `formatValue` | `(value: number) => React.ReactNode` | raw number | Formats table cells, dot titles and default axis labels. |
| `formatAxisValue` | `(value: number) => string \| number` | `formatValue` output | Formats the five y-axis tick labels. |
| `accessibilityLabel` | `string` | `"{series labels} across {n} points"` | Table caption and accessible description. |
| `emptyLabel` | `React.ReactNode` | `"No data"` | Rendered when there are no points, no series or no finite values. |
| `max` | `number` | largest finite data value (at least 1) | Upper bound of the y scale; ignored unless finite and greater than 0. |
| `height` | `number` | `260` | ViewBox height in pixels, clamped to 140–480; non-finite values use 260. |
| `maxXLabels` | `number` | `6` | Maximum number of x-axis labels; floored and raised to at least 2. |
| `showLegend` | `boolean` | `true` | Renders the legend below the plot. |
| `...rest` | `Omit<React.ComponentProps<"div">, "color" \| "children">` | — | Native attributes forwarded to the root `<div>` (the `color` attribute is excluded). |

### Usage

```tsx
<LineChart
  data={[
    { label: "Mon", values: { units: 12, returns: 2 } },
    { label: "Tue", values: { units: 18, returns: 1 } },
    { label: "Wed", values: { units: null, returns: 3 } },
  ]}
  series={[
    { key: "units", label: "Units sold", tone: "primary" },
    { key: "returns", label: "Returns", tone: "critical" },
  ]}
  formatValue={(value) => value.toLocaleString()}
  accessibilityLabel="Units sold and returns, Monday to Wednesday"
/>
```

## Notes

- **Shared frame.** `BarChart`, `ColumnChart` and `DonutChart` render through `ChartFrame`: when there is data the root gets `role="img"` and an `aria-label` (from `accessibilityLabel`, then the `aria-label` prop, then the auto-generated `"Label: value, …"` description, falling back to `"No data"`), plus a visually hidden `Label` / `Value` table marked `aria-hidden`. `LineChart` instead passes `exposeTable`: its root has no `role="img"`, and the visually hidden table is exposed with columns `"Date"` followed by the series labels, point labels as row headers and `—` for missing values. With no data, only `emptyLabel` is rendered and no table or `role="img"` is emitted.
- **Negative and invalid values.** All charts clamp values through a safe positive number: negatives and non-finite values render as `0`, formatted values only ever receive the clamped number, and the auto maximum ignores them (falling back to `1` when nothing is positive). A `max` prop is only honoured when it is finite and greater than `0`. Bars with a positive value are at least 1% wide so they remain visible.
- **Colours.** `color` wins when it is a non-empty string that is not a hex literal: `#rgb`, `#rgba`, `#rrggbb` and `#rrggbbaa` values are deliberately ignored (sanitisation), while any other CSS colour string is applied verbatim. Otherwise `tone` is matched case-insensitively after trimming against `ChartTone` and its aliases (`brand` → `primary`, `danger`/`error` → `critical`, `muted` → `neutral`). If neither resolves, `BarChart` and `ColumnChart` use `var(--color-primary)`, while `DonutChart` and `LineChart` fall back to a six-colour palette cycled by datum or series index.
- **Keys.** Every datum is keyed `index:label`, so duplicate labels stay unique. `LineChart` series are keyed by `series.key` and points by series key plus point index.
- **DonutChart.** Ring segments and legend percentages are computed from each value's share of the total, then rounded with the largest-remainder method so the displayed integers always sum to 100. The ring and centre text are `aria-hidden`; the value and percentage for each datum live in the legend and the hidden table. `centerValue` defaults to the raw sum of values (a `≥` exponential string if the total is not finite).
- **ColumnChart.** Bars are laid out in equal grid cells with a gap of 30% of a cell, capped at 8 units; values appear above the plot and labels below. Bar, fill, segment and line animations are disabled under `prefers-reduced-motion`.
- **LineChart.** The plot is an SVG with a 640-wide viewBox and `min-width: 36rem`, inside a horizontally scrolling wrapper, so narrow containers scroll instead of squashing the chart. `null`, `undefined` or non-finite values split a series into separate path runs, so gaps are not connected; dots still appear for isolated single points. Dots are hidden entirely when `data` has more than 90 points, except for those isolated points. A single point is centred horizontally. X labels always include the first and last point and are sampled evenly up to `maxXLabels` (at least 2).
