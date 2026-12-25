import * as React from "react";
import {
  Badge,
  Button,
  CopyIcon,
  DataTable,
  DeleteIcon,
  DescriptionList,
  DescriptionListItem,
  EditIcon,
  EmptyState,
  IndexTable,
  Pagination,
  ResourceList,
  SectionCard,
  Select,
  TextField,
  Thumbnail,
  UndoIcon,
  type DataTableColumn,
  type DataTableDensity,
  type DataTableSort,
  type DescriptionListItemData,
  type IndexTableHeading,
  type IndexTableRowItem,
  type IndexTableSort,
  type ResourceListSortOption,
} from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

/* -------------------------------------------------------------------------- */
/*  Page metadata                                                              */
/* -------------------------------------------------------------------------- */

const components: ComponentMeta[] = [
  { id: "index-table", name: "IndexTable" },
  { id: "data-table", name: "DataTable" },
  { id: "resource-list", name: "ResourceList" },
  { id: "description-list", name: "DescriptionList" },
];

/* -------------------------------------------------------------------------- */
/*  Prop tables                                                                */
/* -------------------------------------------------------------------------- */

const indexTableProps: PropRow[] = [
  { name: "headings", type: "IndexTableHeading[]", description: "Required. Column definitions with optional sortability and alignment." },
  { name: "rows", type: "IndexTableRowItem[]", description: "Cell arrays or { id, cells, accessibilityLabel?, disabled? } objects." },
  { name: "sort", type: "IndexTableSort", description: "Controlled sort driving aria-sort and the chevron." },
  { name: "onSort", type: "(columnId, direction) => void", description: "Makes sortable headings interactive; reports the requested sort." },
  { name: "loading", type: "boolean", default: "false", description: "Overlays a spinner or shows a loading status row." },
  { name: "emptyState", type: "ReactNode", description: "Custom content shown when rows is empty." },
  { name: "expandable", type: "boolean", default: "false", description: "Adds disclosure buttons; pair with renderSubRow and expandedRows." },
  { name: "renderSubRow", type: "(row, index) => ReactNode", description: "Content of the expanded row, spanning all columns." },
];

const dataTableProps: PropRow[] = [
  { name: "columns", type: "DataTableColumn<T>[]", description: "Required. Column definitions with key, header and render." },
  { name: "rows", type: "T[]", description: "Required. One entry per body row." },
  { name: "getRowId", type: "(row: T) => string", description: "Required. Stable row id used for keys and expansion." },
  { name: "density", type: '"compact" | "comfortable" | "spacious"', default: '"comfortable"', description: "Cell padding preset." },
  { name: "sort", type: "DataTableSort", description: "Controlled sort driving aria-sort and the chevron." },
  { name: "onSortChange", type: "(sort: DataTableSort) => void", description: "Makes sortable columns interactive; the table does not reorder rows." },
  { name: "renderSubRow", type: "(row: T, index: number) => ReactNode", description: "Enables expansion with detail content." },
  { name: "onExpandedChange", type: "(ids: string[]) => void", description: "Called with the next list of expanded row ids." },
];

const resourceListProps: PropRow[] = [
  { name: "items", type: "T[]", description: "Required. Records passed to renderItem." },
  { name: "renderItem", type: "(item: T) => ResourceItemData", description: "Required. Maps an item to ResourceItem fields." },
  { name: "totalItemsCount", type: "number", description: "Header count, which may differ from items.length when paginated." },
  { name: "sortOptions", type: "ResourceListSortOption[]", description: "Renders a sort Select in the header." },
  { name: "onSortChange", type: "(value: string) => void", description: "Called with the chosen sort value; sorting is not applied for you." },
  { name: "filterControl", type: "ReactNode", description: "Search or filter control rendered in its own bar." },
  { name: "filtered", type: "boolean", default: "false", description: "Chooses emptySearchState (true) or emptyState (false)." },
  { name: "loading", type: "boolean", default: "false", description: "Replaces items with skeleton rows while keeping header and controls." },
];

const resourceItemProps: PropRow[] = [
  { name: "id", type: "string", description: "Required. Sets data-resource-id and the React key." },
  { name: "title", type: "ReactNode", description: "Required. Primary line; actions sit on its trailing edge." },
  { name: "media", type: "ReactNode", description: "Leading visual such as a Thumbnail or Avatar." },
  { name: "actions", type: "ReactNode", description: "Inline actions revealed on hover or focus-within." },
  { name: "shortcutActions", type: "ReactNode", description: "Trailing actions in their own column." },
];

const descriptionListProps: PropRow[] = [
  { name: "items", type: "DescriptionListItemData[]", description: "Term and description pairs rendered before children." },
  { name: "variant", type: '"vertical" | "inline"', default: '"vertical"', description: "Stacked or inline term and description layout." },
  { name: "gap", type: '"0" | "025" | "1" | "15" | "2" | "3" | "4"', default: '"2"', description: "Row gap token." },
  { name: "condensed", type: "boolean", default: "false", description: "Smaller type with no inner row gap." },
  { name: "children", type: "ReactNode", description: "DescriptionListItem elements, rendered after items." },
];

const descriptionListItemProps: PropRow[] = [
  { name: "term", type: "ReactNode", description: "Required. Content of the dt element." },
  { name: "description", type: "ReactNode", description: "Required. Content of the dd element." },
];

/* -------------------------------------------------------------------------- */
/*  Shared helpers and inline styles                                           */
/* -------------------------------------------------------------------------- */

const monoLabel: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 10,
  fontWeight: 500,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--color-text-subtle)",
};

const hintText: React.CSSProperties = {
  marginTop: 8,
  fontSize: "0.78rem",
  lineHeight: 1.5,
  color: "var(--color-text-subtle)",
};

const checkboxLabel: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: "0.8rem",
  color: "var(--color-text)",
  whiteSpace: "nowrap",
};

function formatMoney(value: number): string {
  return "$" + value.toFixed(2);
}

function compareValues(left: string | number, right: string | number): number {
  if (typeof left === "number" && typeof right === "number") return left - right;
  return String(left).localeCompare(String(right));
}

/* -------------------------------------------------------------------------- */
/*  Sample data: stock products                                                */
/* -------------------------------------------------------------------------- */

type StockProduct = {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  price: number;
  supplier: string;
  warehouse: string;
  onOrder: number;
  reorderPoint: number;
};

const stockProducts: StockProduct[] = [
  {
    id: "prd-101",
    name: "Alder Canvas Tote",
    sku: "ALC-101",
    category: "Bags",
    stock: 84,
    price: 38,
    supplier: "Harborview Textiles",
    warehouse: "East dock",
    onOrder: 0,
    reorderPoint: 40,
  },
  {
    id: "prd-102",
    name: "Briar Wool Throw",
    sku: "BRW-204",
    category: "Home",
    stock: 12,
    price: 74,
    supplier: "Fern & Loom",
    warehouse: "Main store",
    onOrder: 30,
    reorderPoint: 20,
  },
  {
    id: "prd-103",
    name: "Cedar Travel Mug",
    sku: "CDM-310",
    category: "Kitchen",
    stock: 57,
    price: 26,
    supplier: "Northgate Supply",
    warehouse: "East dock",
    onOrder: 0,
    reorderPoint: 25,
  },
  {
    id: "prd-104",
    name: "Dune Linen Apron",
    sku: "DLN-118",
    category: "Kitchen",
    stock: 3,
    price: 42,
    supplier: "Fern & Loom",
    warehouse: "Main store",
    onOrder: 24,
    reorderPoint: 10,
  },
  {
    id: "prd-105",
    name: "Ember Cast Skillet",
    sku: "ECS-402",
    category: "Kitchen",
    stock: 26,
    price: 89,
    supplier: "Northgate Supply",
    warehouse: "West annex",
    onOrder: 0,
    reorderPoint: 8,
  },
  {
    id: "prd-106",
    name: "Fjord Glass Carafe",
    sku: "FGC-233",
    category: "Tableware",
    stock: 0,
    price: 34,
    supplier: "Harborview Textiles",
    warehouse: "East dock",
    onOrder: 48,
    reorderPoint: 15,
  },
];

function sortStock(products: StockProduct[], sort: IndexTableSort): StockProduct[] {
  return [...products].sort((a, b) => {
    const left = a[sort.column as keyof StockProduct];
    const right = b[sort.column as keyof StockProduct];
    const order = compareValues(left, right);
    return sort.direction === "ascending" ? order : -order;
  });
}

function StockBadge({ product }: { product: StockProduct }) {
  if (product.stock === 0) {
    return (
      <Badge tone="critical" size="small">
        Out of stock
      </Badge>
    );
  }
  if (product.stock < product.reorderPoint) {
    return (
      <Badge tone="warning" size="small">
        Low stock
      </Badge>
    );
  }
  return (
    <Badge tone="success" size="small">
      In stock
    </Badge>
  );
}

function StockBreakdown({ product }: { product: StockProduct }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "6px 28px",
        padding: "2px 4px 2px 30px",
        fontSize: "0.82rem",
      }}
    >
      <span>
        <span style={monoLabel}>SKU </span>
        {product.sku}
      </span>
      <span>
        <span style={monoLabel}>Supplier </span>
        {product.supplier}
      </span>
      <span>
        <span style={monoLabel}>Location </span>
        {product.warehouse}
      </span>
      <span>
        <span style={monoLabel}>On order </span>
        {product.onOrder}
      </span>
      <span>
        <span style={monoLabel}>Reorder at </span>
        {product.reorderPoint}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  IndexTable demos                                                           */
/* -------------------------------------------------------------------------- */

const stockSortHeadings: IndexTableHeading[] = [
  { id: "product", title: "Product", sortable: true, minWidth: "11rem" },
  { id: "sku", title: "SKU" },
  { id: "category", title: "Category", sortable: true },
  {
    id: "stock",
    title: "On hand",
    alignment: "end",
    sortable: true,
    defaultSortDirection: "descending",
  },
  { id: "price", title: "Unit price", alignment: "end", sortable: true },
];

function StockIndexTable() {
  const [sort, setSort] = React.useState<IndexTableSort>({
    column: "stock",
    direction: "descending",
  });

  const rows = React.useMemo(
    () =>
      sortStock(stockProducts, sort).map((product) => ({
        id: product.id,
        cells: [
          product.name,
          product.sku,
          product.category,
          product.stock,
          formatMoney(product.price),
        ],
      })),
    [sort],
  );

  return (
    <div style={{ width: "100%" }}>
      <IndexTable
        headings={stockSortHeadings}
        rows={rows}
        sort={sort}
        onSort={(column, direction) => setSort({ column, direction })}
        resourceName={{ singular: "product", plural: "products" }}
      />
      <p style={hintText}>
        Current sort: <code>{sort.column}</code>, {sort.direction}.
      </p>
    </div>
  );
}

const expandableHeadings: IndexTableHeading[] = [
  { id: "product", title: "Product", minWidth: "11rem" },
  { id: "category", title: "Category" },
  { id: "stock", title: "On hand", alignment: "end" },
  { id: "status", title: "Status" },
];

const expandableStockRows: IndexTableRowItem[] = stockProducts.map((product) => ({
  id: product.id,
  accessibilityLabel: product.name + " (" + product.sku + ")",
  cells: [product.name, product.category, product.stock, <StockBadge product={product} />],
}));

function StockExpandableTable() {
  const [expanded, setExpanded] = React.useState<string[]>(["prd-102"]);

  return (
    <div style={{ width: "100%" }}>
      <IndexTable
        headings={expandableHeadings}
        rows={expandableStockRows}
        expandable
        expandedRows={expanded}
        onExpandedChange={setExpanded}
        renderSubRow={(_row, index) => <StockBreakdown product={stockProducts[index]} />}
      />
      <p style={hintText}>
        {expanded.length} row{expanded.length === 1 ? "" : "s"} expanded.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sample data: purchase orders                                               */
/* -------------------------------------------------------------------------- */

type PurchaseOrderLine = {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

type PurchaseOrder = {
  id: string;
  reference: string;
  supplier: string;
  status: "Draft" | "Awaiting approval" | "In transit" | "Received";
  placedOn: string;
  eta: string;
  total: number;
  lines: PurchaseOrderLine[];
  note?: string;
};

const purchaseOrders: PurchaseOrder[] = [
  {
    id: "po-1042",
    reference: "PO-1042",
    supplier: "Harborview Textiles",
    status: "In transit",
    placedOn: "12 Mar 2026",
    eta: "18 Mar 2026",
    total: 2480,
    lines: [
      { id: "po-1042-1", sku: "ALC-101", name: "Alder Canvas Tote", quantity: 40, unitPrice: 38 },
      { id: "po-1042-2", sku: "CWT-208", name: "Canvas Weekender", quantity: 12, unitPrice: 80 },
    ],
    note: "Split delivery: the totes ship separately.",
  },
  {
    id: "po-1039",
    reference: "PO-1039",
    supplier: "Fern & Loom",
    status: "Awaiting approval",
    placedOn: "11 Mar 2026",
    eta: "—",
    total: 1776,
    lines: [
      { id: "po-1039-1", sku: "BRW-204", name: "Briar Wool Throw", quantity: 24, unitPrice: 74 },
    ],
    note: "Waiting on the second approver.",
  },
  {
    id: "po-1036",
    reference: "PO-1036",
    supplier: "Northgate Supply",
    status: "Received",
    placedOn: "4 Mar 2026",
    eta: "9 Mar 2026",
    total: 2040,
    lines: [
      { id: "po-1036-1", sku: "ECS-402", name: "Ember Cast Skillet", quantity: 20, unitPrice: 89 },
      { id: "po-1036-2", sku: "CDM-310", name: "Cedar Travel Mug", quantity: 10, unitPrice: 26 },
    ],
  },
  {
    id: "po-1031",
    reference: "PO-1031",
    supplier: "Harborview Textiles",
    status: "Draft",
    placedOn: "9 Mar 2026",
    eta: "—",
    total: 0,
    lines: [],
  },
  {
    id: "po-1028",
    reference: "PO-1028",
    supplier: "Fern & Loom",
    status: "Received",
    placedOn: "27 Feb 2026",
    eta: "3 Mar 2026",
    total: 840,
    lines: [
      { id: "po-1028-1", sku: "DLN-118", name: "Dune Linen Apron", quantity: 20, unitPrice: 42 },
    ],
    note: "Short-shipped one apron; credited on PO-1029.",
  },
  {
    id: "po-1024",
    reference: "PO-1024",
    supplier: "Northgate Supply",
    status: "In transit",
    placedOn: "8 Mar 2026",
    eta: "15 Mar 2026",
    total: 890,
    lines: [
      { id: "po-1024-1", sku: "ECS-402", name: "Ember Cast Skillet", quantity: 10, unitPrice: 89 },
    ],
  },
];

function sortOrders(orders: PurchaseOrder[], sort: DataTableSort): PurchaseOrder[] {
  const direction = sort.direction === "ascending" ? 1 : -1;
  return [...orders].sort((a, b) => {
    const left = sort.column === "status" ? a.status : a.total;
    const right = sort.column === "status" ? b.status : b.total;
    return compareValues(left, right) * direction;
  });
}

function OrderStatusBadge({ status }: { status: PurchaseOrder["status"] }) {
  const tone =
    status === "Received"
      ? "success"
      : status === "In transit"
        ? "info"
        : status === "Awaiting approval"
          ? "warning"
          : "default";
  return (
    <Badge tone={tone} size="small">
      {status}
    </Badge>
  );
}

/* -------------------------------------------------------------------------- */
/*  DataTable demos                                                            */
/* -------------------------------------------------------------------------- */

const orderDensityOptions: { label: string; value: string }[] = [
  { label: "Compact", value: "compact" },
  { label: "Comfortable", value: "comfortable" },
  { label: "Spacious", value: "spacious" },
];

function PurchaseOrderTable() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "total", direction: "descending" });
  const [density, setDensity] = React.useState<DataTableDensity>("comfortable");
  const [bordered, setBordered] = React.useState(true);
  const rows = React.useMemo(() => sortOrders(purchaseOrders, sort), [sort]);

  const columns: DataTableColumn<PurchaseOrder>[] = [
    {
      key: "reference",
      header: "Order",
      minWidth: "12rem",
      render: (order) => (
        <div>
          <div style={{ fontWeight: 500, color: "var(--color-text-strong)" }}>{order.reference}</div>
          <div style={{ fontSize: "0.78rem", color: "var(--color-text-subtle)" }}>
            {order.supplier}
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (order) => <OrderStatusBadge status={order.status} />,
    },
    { key: "eta", header: "Expected", hideBelow: "compact", render: (order) => order.eta },
    {
      key: "total",
      header: "Total",
      align: "end",
      sortable: true,
      render: (order) => formatMoney(order.total),
    },
  ];

  return (
    <div className="sc-stack" style={{ gap: 12, width: "100%" }}>
      <div className="sc-row" style={{ gap: 16 }}>
        <div style={{ width: 250, maxWidth: "100%" }}>
          <Select
            label="Density"
            labelInline
            size="slim"
            options={orderDensityOptions}
            value={density}
            onChange={(value) => setDensity(value as DataTableDensity)}
          />
        </div>
        <label style={checkboxLabel}>
          <input
            type="checkbox"
            checked={bordered}
            onChange={(event) => setBordered(event.target.checked)}
          />
          bordered
        </label>
      </div>
      <SectionCard title="Purchase orders" description="Six recent orders across three suppliers.">
        <DataTable<PurchaseOrder>
          columns={columns}
          rows={rows}
          getRowId={(order) => order.id}
          caption="Purchase orders"
          density={density}
          bordered={bordered}
          sort={sort}
          onSortChange={setSort}
        />
      </SectionCard>
      <p style={{ ...hintText, marginTop: 0 }}>
        Sorted by <code>{sort.column}</code>, {sort.direction}.
      </p>
    </div>
  );
}

const orderLineColumns: DataTableColumn<PurchaseOrderLine>[] = [
  {
    key: "item",
    header: "Item",
    minWidth: "13rem",
    render: (line) => (
      <span>
        <span style={{ fontWeight: 500, color: "var(--color-text-strong)" }}>{line.name}</span>{" "}
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--color-text-subtle)",
          }}
        >
          {line.sku}
        </span>
      </span>
    ),
  },
  {
    key: "quantity",
    header: "Quantity",
    align: "end",
    render: (line) => line.quantity + " at " + formatMoney(line.unitPrice),
  },
  {
    key: "lineTotal",
    header: "Line total",
    align: "end",
    render: (line) => formatMoney(line.quantity * line.unitPrice),
  },
];

function OrderLineItems({ order }: { order: PurchaseOrder }) {
  return (
    <div className="sc-stack" style={{ gap: 8 }}>
      <span style={monoLabel}>Line items</span>
      <DataTable<PurchaseOrderLine>
        columns={orderLineColumns}
        rows={order.lines}
        getRowId={(line) => line.id}
        caption={"Line items for " + order.reference}
        embedded
        density="compact"
      />
      {order.note ? (
        <p style={{ fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>{order.note}</p>
      ) : null}
    </div>
  );
}

const orderDetailColumns: DataTableColumn<PurchaseOrder>[] = [
  {
    key: "reference",
    header: "Order",
    minWidth: "12rem",
    render: (order) => (
      <div>
        <div style={{ fontWeight: 500, color: "var(--color-text-strong)" }}>{order.reference}</div>
        <div style={{ fontSize: "0.78rem", color: "var(--color-text-subtle)" }}>{order.supplier}</div>
      </div>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (order) => <OrderStatusBadge status={order.status} />,
  },
  { key: "placedOn", header: "Placed", hideBelow: "sidebar", render: (order) => order.placedOn },
  {
    key: "total",
    header: "Total",
    align: "end",
    render: (order) => formatMoney(order.total),
  },
];

function PurchaseOrderDetailTable() {
  const [expanded, setExpanded] = React.useState<string[]>(["po-1042"]);
  const [page, setPage] = React.useState(1);
  const pageSize = 4;
  const pageCount = Math.ceil(purchaseOrders.length / pageSize);
  const start = (page - 1) * pageSize;
  const rows = purchaseOrders.slice(start, start + pageSize);
  const pageTotal = rows.reduce((sum, order) => sum + order.total, 0);

  return (
    <div style={{ width: "100%" }}>
      <DataTable<PurchaseOrder>
        columns={orderDetailColumns}
        rows={rows}
        getRowId={(order) => order.id}
        caption="Purchase orders with line items"
        expandedRows={expanded}
        onExpandedChange={setExpanded}
        canExpand={(order) => order.lines.length > 0}
        renderSubRow={(order) => <OrderLineItems order={order} />}
        footer={
          <span>
            {rows.length} of {purchaseOrders.length} orders on this page · {formatMoney(pageTotal)}{" "}
            committed
          </span>
        }
        pagination={
          <Pagination
            type="table"
            hasPrevious={page > 1}
            hasNext={page < pageCount}
            onPrevious={() => setPage((current) => Math.max(1, current - 1))}
            onNext={() => setPage((current) => Math.min(pageCount, current + 1))}
            label={
              start + 1 + "–" + (start + rows.length) + " of " + purchaseOrders.length + " orders"
            }
          />
        }
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sample data: suppliers                                                     */
/* -------------------------------------------------------------------------- */

type Supplier = {
  id: string;
  name: string;
  initials: string;
  region: string;
  categories: string;
  skuCount: number;
  leadTime: string;
  contact: string;
};

const suppliers: Supplier[] = [
  {
    id: "sup-2041",
    name: "Harborview Textiles",
    initials: "HT",
    region: "Portland, OR",
    categories: "Bags, home",
    skuCount: 42,
    leadTime: "7 days",
    contact: "Maya Okonkwo",
  },
  {
    id: "sup-2042",
    name: "Fern & Loom",
    initials: "FL",
    region: "Asheville, NC",
    categories: "Kitchen, textiles",
    skuCount: 31,
    leadTime: "10 days",
    contact: "Jonas Reyes",
  },
  {
    id: "sup-2043",
    name: "Northgate Supply",
    initials: "NS",
    region: "Duluth, MN",
    categories: "Kitchen, tableware",
    skuCount: 58,
    leadTime: "5 days",
    contact: "Priya Raman",
  },
  {
    id: "sup-2044",
    name: "Quarry Lane Ceramics",
    initials: "QL",
    region: "Taos, NM",
    categories: "Tableware",
    skuCount: 17,
    leadTime: "14 days",
    contact: "Elena Marsh",
  },
  {
    id: "sup-2045",
    name: "Tidewater Paper Co.",
    initials: "TP",
    region: "Savannah, GA",
    categories: "Packaging",
    skuCount: 9,
    leadTime: "4 days",
    contact: "Caleb Nunes",
  },
];

const supplierSortOptions: ResourceListSortOption[] = [
  { label: "Name A–Z", value: "name-asc" },
  { label: "Name Z–A", value: "name-desc" },
  { label: "Most SKUs", value: "skus-desc" },
];

/* -------------------------------------------------------------------------- */
/*  ResourceList demos                                                         */
/* -------------------------------------------------------------------------- */

function SupplierListDemo() {
  const [query, setQuery] = React.useState("");
  const [sortValue, setSortValue] = React.useState("name-asc");
  const trimmed = query.trim();

  const items = React.useMemo(() => {
    const needle = trimmed.toLowerCase();
    return suppliers
      .filter((supplier) =>
        (supplier.name + " " + supplier.region + " " + supplier.categories)
          .toLowerCase()
          .includes(needle),
      )
      .sort((a, b) => {
        if (sortValue === "name-desc") return b.name.localeCompare(a.name);
        if (sortValue === "skus-desc") return b.skuCount - a.skuCount;
        return a.name.localeCompare(b.name);
      });
  }, [trimmed, sortValue]);

  return (
    <div style={{ width: "100%" }}>
      <ResourceList<Supplier>
        items={items}
        resourceName={{ singular: "supplier", plural: "suppliers" }}
        totalItemsCount={items.length}
        sortOptions={supplierSortOptions}
        sortValue={sortValue}
        onSortChange={setSortValue}
        filtered={trimmed.length > 0}
        filterControl={
          <TextField
            label="Filter suppliers"
            labelHidden
            type="search"
            placeholder="Filter by name, region or category"
            value={query}
            onChange={setQuery}
            size="slim"
            clearButton="while-editing"
          />
        }
        emptySearchState={
          <EmptyState
            headingAs="h3"
            title={"No suppliers match “" + trimmed + "”"}
            action={
              <Button size="slim" onClick={() => setQuery("")}>
                Clear search
              </Button>
            }
          >
            Try a region such as Portland or a category such as packaging.
          </EmptyState>
        }
        renderItem={(supplier) => ({
          id: supplier.id,
          media: (
            <Thumbnail initials={supplier.initials} size="md" accessibilityLabel={supplier.name} />
          ),
          title: supplier.name,
          subtitle:
            supplier.region +
            " · " +
            supplier.categories +
            " · " +
            supplier.skuCount +
            " SKUs · " +
            supplier.leadTime +
            " lead time",
        })}
      />
    </div>
  );
}

function SupplierActionsDemo() {
  const [items, setItems] = React.useState<Supplier[]>(suppliers);
  const [notice, setNotice] = React.useState(
    "Hover a row or focus its buttons to reveal the actions.",
  );

  const restore = () => {
    setItems(suppliers);
    setNotice("Restored all " + suppliers.length + " suppliers.");
  };

  return (
    <div style={{ width: "100%" }}>
      <ResourceList<Supplier>
        items={items}
        resourceName={{ singular: "supplier", plural: "suppliers" }}
        totalItemsCount={items.length}
        emptyState={
          <EmptyState
            headingAs="h3"
            title="Every supplier was removed"
            action={
              <Button size="slim" leadingIcon={<UndoIcon />} onClick={restore}>
                Restore list
              </Button>
            }
          >
            The list is empty and not filtered, so <code>emptyState</code> is shown instead of{" "}
            <code>emptySearchState</code>.
          </EmptyState>
        }
        renderItem={(supplier) => ({
          id: supplier.id,
          media: (
            <Thumbnail initials={supplier.initials} size="md" accessibilityLabel={supplier.name} />
          ),
          title: supplier.name,
          subtitle: supplier.contact + " · " + supplier.region + " · " + supplier.leadTime + " lead time",
          actions: (
            <>
              <Button
                variant="tertiary"
                size="micro"
                leadingIcon={<EditIcon />}
                accessibilityLabel={"Edit " + supplier.name}
                onClick={() => setNotice("Editing " + supplier.name + " (demo only).")}
              />
              <Button
                variant="tertiary"
                size="micro"
                tone="critical"
                leadingIcon={<DeleteIcon />}
                accessibilityLabel={"Remove " + supplier.name}
                onClick={() => {
                  setItems((current) => current.filter((item) => item.id !== supplier.id));
                  setNotice("Removed " + supplier.name + " from this list.");
                }}
              />
            </>
          ),
          shortcutActions: (
            <Button
              variant="tertiary"
              size="micro"
              leadingIcon={<CopyIcon />}
              accessibilityLabel={"Copy supplier code " + supplier.id.toUpperCase()}
              onClick={() => {
                navigator.clipboard?.writeText(supplier.id.toUpperCase()).catch(() => undefined);
                setNotice("Copied supplier code " + supplier.id.toUpperCase() + ".");
              }}
            />
          ),
        })}
      />
      <p role="status" style={{ ...hintText, marginTop: 10 }}>
        {notice}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  DescriptionList demos                                                      */
/* -------------------------------------------------------------------------- */

const orderSummaryItems: DescriptionListItemData[] = [
  { id: "reference", term: "Purchase order", description: "PO-1042" },
  { id: "supplier", term: "Supplier", description: "Harborview Textiles, Portland OR" },
  {
    id: "status",
    term: "Status",
    description: (
      <Badge tone="info" size="small">
        In transit
      </Badge>
    ),
  },
  { id: "placed", term: "Placed", description: "12 March 2026" },
  { id: "eta", term: "Expected delivery", description: "18 March 2026" },
  { id: "total", term: "Order total", description: "$2,480.00 for 52 units on 2 lines" },
];

function OrderSummaryDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 460 }}>
      <DescriptionList items={orderSummaryItems} aria-label="Purchase order summary" />
    </div>
  );
}

function ProductRecordDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <DescriptionList variant="inline" gap="15" aria-label="Product record">
        <DescriptionListItem term="SKU" description="ALC-101" />
        <DescriptionListItem term="Barcode" description="5901234123457" />
        <DescriptionListItem term="Category" description="Bags / Totes" />
        <DescriptionListItem term="Cost price" description="$21.50" />
        <DescriptionListItem term="Retail price" description="$38.00" />
        <DescriptionListItem term="On hand" description="84 units at East dock" />
        <DescriptionListItem term="Reorder point" description="40 units" />
      </DescriptionList>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function DataPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Data display"
        lead="Tables, lists and description lists for browsing, sorting and inspecting records."
      />

      <ComponentCard
        id="index-table"
        name="IndexTable"
        summary="A presentational table with sortable headings, expandable sub-rows and a pagination slot."
      >
        <Example
          label="Sortable columns"
          code={`function StockIndexTable() {
  const [sort, setSort] = React.useState<IndexTableSort>({ column: "stock", direction: "descending" });

  const rows = React.useMemo(
    () =>
      sortStock(stockProducts, sort).map((product) => ({
        id: product.id,
        cells: [
          product.name,
          product.sku,
          product.category,
          product.stock,
          formatMoney(product.price),
        ],
      })),
    [sort],
  );

  return (
    <IndexTable
      headings={stockSortHeadings}
      rows={rows}
      sort={sort}
      onSort={(column, direction) => setSort({ column, direction })}
      resourceName={{ singular: "product", plural: "products" }}
    />
  );
}`}
        >
          <StockIndexTable />
        </Example>

        <Example
          label="Expandable sub-rows"
          code={`const rows: IndexTableRowItem[] = stockProducts.map((product) => ({
  id: product.id,
  accessibilityLabel: product.name + " (" + product.sku + ")",
  cells: [product.name, product.category, product.stock, <StockBadge product={product} />],
}));

function StockExpandableTable() {
  const [expanded, setExpanded] = React.useState<string[]>(["prd-102"]);

  return (
    <IndexTable
      headings={expandableHeadings}
      rows={rows}
      expandable
      expandedRows={expanded}
      onExpandedChange={setExpanded}
      renderSubRow={(_row, index) => <StockBreakdown product={stockProducts[index]} />}
    />
  );
}`}
        >
          <StockExpandableTable />
        </Example>

        <PropsTable rows={indexTableProps} />
      </ComponentCard>

      <ComponentCard
        id="data-table"
        name="DataTable"
        summary="A generic typed table with controlled sorting, densities, expandable detail rows and pagination."
      >
        <Example
          label="Typed columns and sorting"
          code={`function PurchaseOrderTable() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "total", direction: "descending" });
  const [density, setDensity] = React.useState<DataTableDensity>("comfortable");
  const [bordered, setBordered] = React.useState(true);
  const rows = React.useMemo(() => sortOrders(purchaseOrders, sort), [sort]);

  const columns: DataTableColumn<PurchaseOrder>[] = [
    {
      key: "reference",
      header: "Order",
      render: (order) => <div>{order.reference}<div>{order.supplier}</div></div>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (order) => <OrderStatusBadge status={order.status} />,
    },
    { key: "eta", header: "Expected", hideBelow: "compact", render: (order) => order.eta },
    { key: "total", header: "Total", align: "end", sortable: true, render: (order) => formatMoney(order.total) },
  ];

  return (
    <>
      <Select
        label="Density"
        labelInline
        size="slim"
        options={orderDensityOptions}
        value={density}
        onChange={(value) => setDensity(value as DataTableDensity)}
      />
      <label>
        <input
          type="checkbox"
          checked={bordered}
          onChange={(event) => setBordered(event.target.checked)}
        />
        bordered
      </label>
      <SectionCard title="Purchase orders" description="Six recent orders across three suppliers.">
        <DataTable<PurchaseOrder>
          columns={columns}
          rows={rows}
          getRowId={(order) => order.id}
          caption="Purchase orders"
          density={density}
          bordered={bordered}
          sort={sort}
          onSortChange={setSort}
        />
      </SectionCard>
    </>
  );
}`}
        >
          <PurchaseOrderTable />
        </Example>

        <Example
          label="Expandable detail rows"
          layout="plain"
          code={`function PurchaseOrderDetailTable() {
  const [expanded, setExpanded] = React.useState<string[]>(["po-1042"]);
  const [page, setPage] = React.useState(1);
  const pageSize = 4;
  const pageCount = Math.ceil(purchaseOrders.length / pageSize);
  const start = (page - 1) * pageSize;
  const rows = purchaseOrders.slice(start, start + pageSize);

  return (
    <DataTable<PurchaseOrder>
      columns={orderDetailColumns}
      rows={rows}
      getRowId={(order) => order.id}
      caption="Purchase orders with line items"
      expandedRows={expanded}
      onExpandedChange={setExpanded}
      canExpand={(order) => order.lines.length > 0}
      renderSubRow={(order) => <OrderLineItems order={order} />}
      footer={<span>{rows.length} of {purchaseOrders.length} orders on this page</span>}
      pagination={
        <Pagination
          type="table"
          hasPrevious={page > 1}
          hasNext={page < pageCount}
          onPrevious={() => setPage((current) => Math.max(1, current - 1))}
          onNext={() => setPage((current) => Math.min(pageCount, current + 1))}
          label={start + 1 + "–" + (start + rows.length) + " of " + purchaseOrders.length + " orders"}
        />
      }
    />
  );
}`}
        >
          <PurchaseOrderDetailTable />
        </Example>

        <PropsTable rows={dataTableProps} />
      </ComponentCard>

      <ComponentCard
        id="resource-list"
        name="ResourceList"
        summary="A bordered list with sorting, filtering, row actions, loading skeletons and empty states."
      >
        <Example
          label="Sorting and filtering"
          code={`function SupplierListDemo() {
  const [query, setQuery] = React.useState("");
  const [sortValue, setSortValue] = React.useState("name-asc");
  const trimmed = query.trim();

  const items = React.useMemo(() => {
    const needle = trimmed.toLowerCase();
    return suppliers
      .filter((supplier) =>
        (supplier.name + " " + supplier.region + " " + supplier.categories)
          .toLowerCase()
          .includes(needle),
      )
      .sort((a, b) => {
        if (sortValue === "name-desc") return b.name.localeCompare(a.name);
        if (sortValue === "skus-desc") return b.skuCount - a.skuCount;
        return a.name.localeCompare(b.name);
      });
  }, [trimmed, sortValue]);

  return (
    <ResourceList<Supplier>
      items={items}
      resourceName={{ singular: "supplier", plural: "suppliers" }}
      totalItemsCount={items.length}
      sortOptions={supplierSortOptions}
      sortValue={sortValue}
      onSortChange={setSortValue}
      filtered={trimmed.length > 0}
      filterControl={
        <TextField
          label="Filter suppliers"
          labelHidden
          type="search"
          placeholder="Filter by name, region or category"
          value={query}
          onChange={setQuery}
          size="slim"
          clearButton="while-editing"
        />
      }
      emptySearchState={
        <EmptyState headingAs="h3" title={"No suppliers match “" + trimmed + "”"}>
          <Button size="slim" onClick={() => setQuery("")}>Clear search</Button>
        </EmptyState>
      }
      renderItem={(supplier) => ({
        id: supplier.id,
        media: <Thumbnail initials={supplier.initials} size="md" accessibilityLabel={supplier.name} />,
        title: supplier.name,
        subtitle: supplier.region + " · " + supplier.categories + " · " + supplier.skuCount + " SKUs",
      })}
    />
  );
}`}
        >
          <SupplierListDemo />
        </Example>

        <Example
          label="Row actions"
          code={`function SupplierActionsDemo() {
  const [items, setItems] = React.useState(suppliers);
  const [notice, setNotice] = React.useState("Hover a row to reveal actions.");

  return (
    <>
      <ResourceList<Supplier>
        items={items}
        resourceName={{ singular: "supplier", plural: "suppliers" }}
        totalItemsCount={items.length}
        emptyState={
          <EmptyState
            headingAs="h3"
            title="Every supplier was removed"
            action={
              <Button size="slim" leadingIcon={<UndoIcon />} onClick={() => setItems(suppliers)}>
                Restore list
              </Button>
            }
          />
        }
        renderItem={(supplier) => ({
          id: supplier.id,
          media: <Thumbnail initials={supplier.initials} size="md" accessibilityLabel={supplier.name} />,
          title: supplier.name,
          subtitle: supplier.contact + " · " + supplier.region,
          actions: (
            <>
              <Button
                variant="tertiary"
                size="micro"
                leadingIcon={<EditIcon />}
                accessibilityLabel={"Edit " + supplier.name}
                onClick={() => setNotice("Editing " + supplier.name)}
              />
              <Button
                variant="tertiary"
                size="micro"
                tone="critical"
                leadingIcon={<DeleteIcon />}
                accessibilityLabel={"Remove " + supplier.name}
                onClick={() => {
                  setItems((current) => current.filter((item) => item.id !== supplier.id));
                  setNotice("Removed " + supplier.name);
                }}
              />
            </>
          ),
          shortcutActions: (
            <Button
              variant="tertiary"
              size="micro"
              leadingIcon={<CopyIcon />}
              accessibilityLabel={"Copy supplier code " + supplier.id.toUpperCase()}
              onClick={() => setNotice("Copied " + supplier.id.toUpperCase())}
            />
          ),
        })}
      />
      <p role="status">{notice}</p>
    </>
  );
}`}
        >
          <SupplierActionsDemo />
        </Example>

        <PropsTable rows={resourceListProps} />
        <PropsTable rows={resourceItemProps} title="ResourceItem props" />
      </ComponentCard>

      <ComponentCard
        id="description-list"
        name="DescriptionList"
        summary="A definition list for term and description pairs, vertical or inline."
      >
        <Example
          label="Vertical summary"
          code={`const orderSummaryItems: DescriptionListItemData[] = [
  { id: "reference", term: "Purchase order", description: "PO-1042" },
  { id: "supplier", term: "Supplier", description: "Harborview Textiles, Portland OR" },
  { id: "status", term: "Status", description: <Badge tone="info" size="small">In transit</Badge> },
  { id: "placed", term: "Placed", description: "12 March 2026" },
  { id: "eta", term: "Expected delivery", description: "18 March 2026" },
  { id: "total", term: "Order total", description: "$2,480.00 for 52 units on 2 lines" },
];

<DescriptionList items={orderSummaryItems} aria-label="Purchase order summary" />`}
        >
          <OrderSummaryDemo />
        </Example>

        <Example
          label="Inline with children"
          code={`<DescriptionList variant="inline" gap="15" aria-label="Product record">
  <DescriptionListItem term="SKU" description="ALC-101" />
  <DescriptionListItem term="Barcode" description="5901234123457" />
  <DescriptionListItem term="Category" description="Bags / Totes" />
  <DescriptionListItem term="Cost price" description="$21.50" />
  <DescriptionListItem term="Retail price" description="$38.00" />
  <DescriptionListItem term="On hand" description="84 units at East dock" />
  <DescriptionListItem term="Reorder point" description="40 units" />
</DescriptionList>`}
        >
          <ProductRecordDemo />
        </Example>

        <PropsTable rows={descriptionListProps} />
        <PropsTable rows={descriptionListItemProps} title="DescriptionListItem props" />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description: "Sortable tables, resource lists and description lists for inventory data.",
  components,
};
