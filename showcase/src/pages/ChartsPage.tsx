import {
  BarChart,
  ColumnChart,
  DonutChart,
  LineChart,
  type ChartDatum,
  type LineChartPoint,
  type LineChartSeries,
} from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

const components: ComponentMeta[] = [
  { id: "bar-chart", name: "BarChart" },
  { id: "column-chart", name: "ColumnChart" },
  { id: "donut-chart", name: "DonutChart" },
  { id: "line-chart", name: "LineChart" },
];

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const stockByStatus: ChartDatum[] = [
  { label: "Available", value: 1840, tone: "success", hint: "Ready to pick" },
  { label: "Reserved", value: 620, tone: "warning", hint: "Allocated to open orders" },
  { label: "In transit", value: 410, tone: "info", hint: "Due this week" },
  { label: "Damaged", value: 48, tone: "critical", hint: "Quarantined at receiving" },
];

const stockTotal = stockByStatus.reduce((sum, item) => sum + item.value, 0);

const stockCoverByLocation: ChartDatum[] = [
  { label: "Reno, NV", value: 92, color: "rgb(18, 132, 112)", hint: "Target 60 days" },
  { label: "Columbus, OH", value: 74, color: "rgb(180, 110, 12)", hint: "Target 60 days" },
  { label: "Phoenix, AZ", value: 58, color: "rgb(88, 86, 214)", hint: "Target 60 days" },
  { label: "Monterrey, MX", value: 41, color: "rgb(190, 64, 84)", hint: "Target 60 days" },
];

const pickingUtilization: ChartDatum[] = [
  { label: "Reno", value: 86, tone: "warning" },
  { label: "Columbus", value: 64, tone: "success" },
  { label: "Phoenix", value: 93, tone: "critical" },
  { label: "Monterrey", value: 48, tone: "success" },
];

const shipmentTrend: LineChartPoint[] = [
  { label: "Sep 2", values: { shipped: 1240, received: 1180 } },
  { label: "Sep 9", values: { shipped: 1310, received: 1290 } },
  { label: "Sep 16", values: { shipped: 1190, received: null } },
  { label: "Sep 23", values: { shipped: 1420, received: 1370 } },
  { label: "Sep 30", values: { shipped: 1505, received: 1450 } },
  { label: "Oct 7", values: { shipped: 1380, received: null } },
  { label: "Oct 14", values: { shipped: 1460, received: 1410 } },
  { label: "Oct 21", values: { shipped: 1520, received: 1495 } },
];

const shipmentSeries: LineChartSeries[] = [
  { key: "shipped", label: "Units shipped", tone: "primary" },
  { key: "received", label: "Units received", tone: "success" },
];

const formatUnits = (value: number): string => `${value.toLocaleString("en-US")} units`;
const formatAxisK = (value: number): string => (value === 0 ? "0" : `${(value / 1000).toFixed(1)}k`);

/* -------------------------------------------------------------------------- */
/*  Prop tables                                                               */
/* -------------------------------------------------------------------------- */

const chartDatumProps: PropRow[] = [
  { name: "label", type: "string", description: "Row or segment name." },
  { name: "value", type: "number", description: "Numeric value; negatives and non-finite values count as 0." },
  { name: "tone", type: "ChartTone | (string & {})", description: "Named palette tone such as primary, success, warning or critical." },
  { name: "color", type: "string", description: "Non-hex CSS color applied before tone." },
  { name: "hint", type: "React.ReactNode", description: "Optional secondary line below the bar. BarChart only." },
];

const barChartProps: PropRow[] = [
  { name: "data", type: "ChartDatum[]", description: "Rows rendered top to bottom with label, value and optional hint." },
  { name: "max", type: "number", description: "Scale upper bound. Defaults to the largest value, or 1 when all are 0." },
  { name: "formatValue", type: "(value: number) => React.ReactNode", description: "Formats each row value and the hidden table." },
  { name: "accessibilityLabel", type: "string", description: "Overrides the generated aria-label and hidden table caption." },
  { name: "emptyLabel", type: "React.ReactNode", default: '"No data"', description: "Rendered when data is empty." },
];

const columnChartProps: PropRow[] = [
  { name: "data", type: "ChartDatum[]", description: "Columns rendered left to right with value above and label below." },
  { name: "height", type: "number", default: "160", description: "Plot height in pixels, clamped to 48–480." },
  { name: "max", type: "number", description: "Scale upper bound. Defaults to the largest value, or 1 when all are 0." },
  { name: "formatValue", type: "(value: number) => React.ReactNode", description: "Formats the value above each column and in the hidden table." },
  { name: "accessibilityLabel", type: "string", description: "Overrides the generated aria-label and hidden table caption." },
  { name: "emptyLabel", type: "React.ReactNode", default: '"No data"', description: "Rendered when data is empty." },
];

const donutChartProps: PropRow[] = [
  { name: "data", type: "ChartDatum[]", description: "Segments drawn clockwise from 12 o'clock, in data order." },
  { name: "centerValue", type: "React.ReactNode", description: "Large figure inside the ring. Defaults to the sum of values." },
  { name: "centerLabel", type: "React.ReactNode", description: "Caption under centerValue." },
  { name: "size", type: "number", default: "168", description: "Maximum diameter in pixels, clamped to 64–480." },
  { name: "thickness", type: "number", default: "12", description: "Ring stroke width, clamped to 1–49." },
  { name: "formatValue", type: "(value: number) => React.ReactNode", description: "Formats legend values and the hidden table." },
  { name: "accessibilityLabel", type: "string", description: "Overrides the generated aria-label and hidden table caption." },
  { name: "emptyLabel", type: "React.ReactNode", default: '"No data"', description: "Rendered when data is empty." },
];

const lineChartProps: PropRow[] = [
  { name: "data", type: "LineChartPoint[]", description: "Points mapping each series key to a number, null or undefined." },
  { name: "series", type: "LineChartSeries[]", description: "Series definitions with key, label and optional color or tone." },
  { name: "height", type: "number", default: "260", description: "Plot height in pixels, clamped to 140–480." },
  { name: "max", type: "number", description: "Upper bound of the y-axis; defaults to the largest finite value." },
  { name: "maxXLabels", type: "number", default: "6", description: "Maximum x-axis labels; first and last points are always labelled." },
  { name: "showLegend", type: "boolean", default: "true", description: "Renders the series legend below the plot." },
  { name: "formatValue", type: "(value: number) => React.ReactNode", description: "Formats tooltip and hidden table values." },
  { name: "formatAxisValue", type: "(value: number) => string | number", description: "Formats the five y-axis tick labels." },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function ChartsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Charts"
        lead="Dependency-free bar, column, donut and line charts, each with an accessible label and hidden data table."
      />

      <ComponentCard
        id="bar-chart"
        name="BarChart"
        summary="Horizontal bars comparing labelled values, with optional hints and a pinned maximum scale."
      >
        <Example
          label="Tones, hints and formatting"
          layout="stack"
          code={`<BarChart
  data={[
    { label: "Available", value: 1840, tone: "success", hint: "Ready to pick" },
    { label: "Reserved", value: 620, tone: "warning", hint: "Allocated to open orders" },
    { label: "In transit", value: 410, tone: "info", hint: "Due this week" },
    { label: "Damaged", value: 48, tone: "critical", hint: "Quarantined at receiving" },
  ]}
  formatValue={(value) => \`\${value.toLocaleString("en-US")} units\`}
/>`}
        >
          <BarChart
            data={stockByStatus}
            formatValue={(value) => `${value.toLocaleString("en-US")} units`}
          />
        </Example>

        <Example
          label="Custom colours and fixed max"
          layout="stack"
          code={`<BarChart
  max={100}
  data={[
    { label: "Reno, NV", value: 92, color: "rgb(18, 132, 112)", hint: "Target 60 days" },
    { label: "Columbus, OH", value: 74, color: "rgb(180, 110, 12)", hint: "Target 60 days" },
    { label: "Phoenix, AZ", value: 58, color: "rgb(88, 86, 214)", hint: "Target 60 days" },
    { label: "Monterrey, MX", value: 41, color: "rgb(190, 64, 84)", hint: "Target 60 days" },
  ]}
  formatValue={(value) => \`\${value} days\`}
/>`}
        >
          <BarChart
            data={stockCoverByLocation}
            max={100}
            formatValue={(value) => `${value} days`}
          />
        </Example>

        <PropsTable rows={barChartProps} />
        <PropsTable
          rows={chartDatumProps}
          title="ChartDatum — data item"
          note="Shared by BarChart, ColumnChart and DonutChart."
        />
      </ComponentCard>

      <ComponentCard
        id="column-chart"
        name="ColumnChart"
        summary="Vertical columns comparing a short series across categories, with configurable height and scale."
      >
        <Example
          label="Tones, max and height"
          layout="stack"
          code={`<ColumnChart
  data={[
    { label: "Reno", value: 86, tone: "warning" },
    { label: "Columbus", value: 64, tone: "success" },
    { label: "Phoenix", value: 93, tone: "critical" },
    { label: "Monterrey", value: 48, tone: "success" },
  ]}
  max={100}
  height={110}
  accessibilityLabel="Warehouse picking utilization, percent of capacity"
  formatValue={(value) => \`\${value}%\`}
/>`}
        >
          <ColumnChart
            data={pickingUtilization}
            max={100}
            height={110}
            accessibilityLabel="Warehouse picking utilization, percent of capacity"
            formatValue={(value) => `${value}%`}
          />
        </Example>

        <PropsTable rows={columnChartProps} />
      </ComponentCard>

      <ComponentCard
        id="donut-chart"
        name="DonutChart"
        summary="A share-of-total SVG ring with a center figure and legend listing each segment's value and percentage."
      >
        <Example
          label="Units by stock status"
          layout="stack"
          code={`<DonutChart
  data={[
    { label: "Available", value: 1840, tone: "success" },
    { label: "Reserved", value: 620, tone: "warning" },
    { label: "In transit", value: 410, tone: "info" },
    { label: "Damaged", value: 48, tone: "critical" },
  ]}
  centerValue="2,918"
  centerLabel="Units on hand"
  formatValue={(value) => value.toLocaleString("en-US")}
/>`}
        >
          <DonutChart
            data={stockByStatus}
            centerValue={stockTotal.toLocaleString("en-US")}
            centerLabel="Units on hand"
            formatValue={(value) => value.toLocaleString("en-US")}
          />
        </Example>

        <PropsTable rows={donutChartProps} />
      </ComponentCard>

      <ComponentCard
        id="line-chart"
        name="LineChart"
        summary="A multi-series SVG line chart with axis ticks, optional legend and gaps for missing values."
      >
        <Example
          label="Two series with a gap"
          layout="stack"
          code={`const series = [
  { key: "shipped", label: "Units shipped", tone: "primary" },
  { key: "received", label: "Units received", tone: "success" },
];

<LineChart
  // 8 weekly points; received is null on Sep 16 and Oct 7
  data={shipmentTrend}
  series={series}
  formatValue={(value) => \`\${value.toLocaleString("en-US")} units\`}
  formatAxisValue={(value) => (value === 0 ? "0" : \`\${(value / 1000).toFixed(1)}k\`)}
/>`}
        >
          <div style={{ width: "100%", minWidth: 0 }}>
            <LineChart
              data={shipmentTrend}
              series={shipmentSeries}
              formatValue={formatUnits}
              formatAxisValue={formatAxisK}
            />
          </div>
        </Example>

        <PropsTable rows={lineChartProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "BarChart, ColumnChart, DonutChart and LineChart: dependency-free, accessible charts with tones, formatters and hidden data tables.",
  components,
};
