import * as React from "react";
import { cn } from "../cn";
import { CheckIcon, XIcon } from "../foundations/Icons";

export type ExceptionListTone = "default" | "warning" | "critical";

export type ExceptionListProps = Omit<React.ComponentProps<"ul">, "children" | "color"> & {
  items: string[];
  tone?: ExceptionListTone;
  className?: string;
};

const TONES = new Set<ExceptionListTone>(["default", "warning", "critical"]);

export function ExceptionList({
  items,
  tone = "default",
  className,
  role,
  ...rest
}: ExceptionListProps) {
  const resolvedTone = TONES.has(tone) ? tone : "default";

  return (
    <ul
      {...rest}

      role={role ?? "list"}
      className={cn(
        "ui-exception-list",
        `ui-exception-list--${resolvedTone}`,
        className,
      )}
    >
      {items.map((item, index) => (
        <li key={`${index}-${item}`} className="ui-exception-list__item">
          <span className="ui-exception-list__icon" aria-hidden="true">
            {resolvedTone === "default" ? <CheckIcon size={16} /> : <XIcon size={16} />}
          </span>
          <span className="ui-exception-list__text">{item}</span>
        </li>
      ))}
    </ul>
  );
}
