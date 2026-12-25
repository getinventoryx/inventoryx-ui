import { colorGroups, resolveColor } from "../lib/tokens";
import { DocSection, PageHeader } from "../lib/kit";

const totalColors = colorGroups.reduce((sum, group) => sum + group.tokens.length, 0);

const usageRows = [
  { use: "Body copy", token: "--color-text", note: "Default text on white surfaces." },
  { use: "Headings", token: "--color-text-strong", note: "Strong text for headings and emphasis." },
  { use: "Supporting copy", token: "--color-text-subtle", note: "Placeholders, labels and helper text." },
  { use: "Links", token: "--color-text-link", note: "Inline and text links." },
  { use: "Cards and overlays", token: "--color-surface", note: "Panels, cards and overlays." },
  { use: "Brand actions", token: "--color-primary*", note: "Ten brand tokens; see the Brand group." },
];

function Swatch({ token }: { token: string }) {
  return (
    <div className="sc-swatch">
      <span className="sc-swatch__chip" style={{ background: `var(${token})` }} aria-hidden="true" />
      <span className="sc-swatch__text">
        <span className="sc-swatch__name">{token}</span>
        <span className="sc-swatch__value">{resolveColor(token) || "—"}</span>
      </span>
    </div>
  );
}

export default function ColorsPage() {
  return (
    <div>
      <PageHeader eyebrow="Foundations" title="Colours" lead={`${totalColors} colour tokens for surfaces, text, borders, brand, semantics and inventory status.`} />
      {colorGroups.map((group) => (
        <DocSection key={group.id} id={group.id} title={group.title} description={group.note}>
          <div className="sc-swatches">
            {group.tokens.map((token) => (
              <Swatch token={token} key={token} />
            ))}
          </div>
        </DocSection>
      ))}
      <DocSection id="usage" title="Which token to use" description="A quick map from interface job to token.">
        <div className="sc-stack">
          <div className="sc-table-wrap">
            <table className="sc-table">
              <thead>
                <tr><th scope="col">Use</th><th scope="col">Token</th><th scope="col">Notes</th></tr>
              </thead>
              <tbody>
                {usageRows.map((row) => (
                  <tr key={row.use}>
                    <th scope="row">{row.use}</th>
                    <td><code>{row.token}</code></td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="sc-bullets">
            <li>
              <strong>Status tokens are separate.</strong> They wire to <code>Badge</code> and <code>StatusBadge</code>, independent of the brand palette.
            </li>
            <li>
              <strong>Focus rings.</strong> <code>--shadow-focus</code> is built from <code>--color-border-focus</code>.
            </li>
          </ul>
        </div>
      </DocSection>
    </div>
  );
}

export const meta = {
  description: "The inventoryx-ui colour system: surfaces, text, borders, brand, semantic and inventory-status tokens with resolved values.",
};
