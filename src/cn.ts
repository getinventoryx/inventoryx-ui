export type ClassValue =
  | string
  | false
  | null
  | undefined
  | readonly ClassValue[];

export function cn(...values: ClassValue[]): string {
  const classes: string[] = [];

  const append = (value: ClassValue): void => {
    if (!value) return;
    if (typeof value !== "string") {
      for (const entry of value) append(entry);
      return;
    }
    classes.push(value);
  };

  for (const value of values) append(value);

  return classes.join(" ").replace(/\s+/g, " ").trim();
}
