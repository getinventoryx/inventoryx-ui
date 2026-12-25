import * as React from "react";
import { CheckIcon, CodeIcon, CopyIcon, cn } from "inventoryx-ui";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export interface ComponentMeta {
  /** DOM id used for the component anchor and the `#/<slug>/<id>` deep link. */
  id: string;
  name: string;
}

interface PageMeta {
  description: string;
  components?: ComponentMeta[];
}

export interface DemoPageModule {
  default: React.ComponentType;
  meta: PageMeta;
}

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description?: string;
}

/* -------------------------------------------------------------------------- */
/*  Page slug context                                                         */
/* -------------------------------------------------------------------------- */

export const PageSlugContext = React.createContext<string>("");

function usePageSlug(): string {
  return React.useContext(PageSlugContext);
}

/* -------------------------------------------------------------------------- */
/*  PageHeader                                                                */
/* -------------------------------------------------------------------------- */

export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
}) {
  return (
    <header className="sc-page-header">
      <p className="sc-eyebrow">{eyebrow}</p>
      <h1 className="sc-page-title">{title}</h1>
      {lead ? <p className="sc-lead">{lead}</p> : null}
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Component cards, examples and prop tables                                 */
/* -------------------------------------------------------------------------- */

export function ComponentCard({
  id,
  name,
  summary,
  children,
}: {
  id: string;
  name: string;
  summary: React.ReactNode;
  children: React.ReactNode;
}) {
  const slug = usePageSlug();

  return (
    <article className="sc-component" id={id} tabIndex={-1}>
      <header className="sc-component__head">
        <div className="sc-component__title-row">
          <h2 className="sc-component__name">{name}</h2>
          <a className="sc-anchor" href={`#/${slug}/${id}`} aria-label={`Link to ${name}`}>
            #
          </a>
        </div>
        <p className="sc-component__summary">{summary}</p>
      </header>
      {children}
    </article>
  );
}

type ExampleLayout = "wrap" | "stack" | "plain";

export function Example({
  label,
  code,
  layout = "wrap",
  children,
}: {
  label?: string;
  code?: string;
  layout?: ExampleLayout;
  children: React.ReactNode;
}) {
  const [showCode, setShowCode] = React.useState(false);
  const codeId = React.useId();
  const hasBar = Boolean(label || code);

  return (
    <section className="sc-example">
      {hasBar ? (
        <div className="sc-example__bar">
          <span className="sc-example__label">{label ?? "Example"}</span>
          {code ? (
            <button
              type="button"
              className="sc-code-toggle"
              aria-expanded={showCode}
              aria-controls={showCode ? codeId : undefined}
              onClick={() => setShowCode((value) => !value)}
            >
              <CodeIcon size={16} />
              {showCode ? "Hide code" : "Show code"}
            </button>
          ) : null}
        </div>
      ) : null}
      <div className={cn("sc-example__preview", `sc-example__preview--${layout}`)}>
        {children}
      </div>
      {code && showCode ? (
        <CodeBlock id={codeId} code={code} className="sc-example__code" />
      ) : null}
    </section>
  );
}

export function PropsTable({
  rows,
  title = "Props",
  note,
}: {
  rows: PropRow[];
  title?: string;
  note?: React.ReactNode;
}) {
  if (rows.length === 0) return null;

  return (
    <section className="sc-props">
      <div className="sc-props__head">
        <h3 className="sc-props__title">{title}</h3>
        <span className="sc-chip">{rows.length}</span>
        {note ? <span className="sc-props__note">{note}</span> : null}
      </div>
      <div className="sc-props__scroll">
        <table className="sc-props__table">
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">
                  <code>{row.name}</code>
                </th>
                <td>
                  <code className="sc-props__type">{row.type}</code>
                </td>
                <td>
                  {row.default ? (
                    <code>{row.default}</code>
                  ) : (
                    <span className="sc-props__muted">—</span>
                  )}
                </td>
                <td>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Clipboard, copy button and code blocks                                    */
/* -------------------------------------------------------------------------- */

export function useCopyToClipboard(resetAfter = 1600): [boolean, (text: string) => void] {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = React.useCallback(
    (text: string) => {
      const write = navigator.clipboard?.writeText(text);
      if (!write) return;
      write
        .then(() => {
          setCopied(true);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), resetAfter);
        })
        .catch(() => {
          // Clipboard access can be blocked (for example on an insecure origin).
        });
    },
    [resetAfter],
  );

  return [copied, copy];
}

export function CopyButton({ text }: { text: string }) {
  const [copied, copy] = useCopyToClipboard();
  return (
    <button type="button" className="sc-copy-button" onClick={() => copy(text)}>
      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export function CodeBlock({
  code,
  language = "tsx",
  className,
  id,
}: {
  code: string;
  language?: string;
  className?: string;
  id?: string;
}) {
  const [copied, copy] = useCopyToClipboard();
  return (
    <div className={cn("sc-code", className)} id={id}>
      <div className="sc-code__bar">
        <span className="sc-code__lang">{language}</span>
        <button type="button" className="sc-code__copy" onClick={() => copy(code)}>
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="sc-code__pre" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Docs helpers                                                              */
/* -------------------------------------------------------------------------- */

export function DocSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="sc-doc-section" id={id} tabIndex={-1}>
      <div className="sc-doc-section__head">
        <h2 className="sc-doc-section__title">{title}</h2>
        {description ? <p className="sc-doc-section__desc">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function FieldGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="sc-field-group">
      <span className="sc-field-group__label">{label}</span>
      {children}
    </div>
  );
}
