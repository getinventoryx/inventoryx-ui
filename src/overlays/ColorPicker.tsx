"use client";

import * as React from "react";
import { cn } from "../cn";
import { Popover } from "./Popover";

export type ColorPickerPreset =
  | string
  | {
      token: string;
      label?: string;
    };

export type ColorPickerProps = Omit<
  React.ComponentProps<"div">,
  "color" | "onChange"
> & {

  value: string;
  onChange: (hex: string) => void;

  presets?: ColorPickerPreset[];

  allowAlpha?: boolean;

  label?: string;

  accessibilityLabel?: string;
  disabled?: boolean;
  className?: string;
};

const DEFAULT_PRESETS: ColorPickerPreset[] = [
  "primary",
  "primary-strong",
  "success",
  "warning",
  "critical",
  "info",
  "new",
  "surface-inverse",
];

const HEX_PATTERN = /^[\da-f]{3}(?:[\da-f]{3}(?:[\da-f]{2})?)?$/i;

function normalizeHex(value: string): string | null {
  const raw = value.trim().replace(/^#/, "");
  if (!HEX_PATTERN.test(raw)) return null;
  return `#${raw.toLowerCase()}`;
}

function baseHex(value: string): string {
  const normalized = normalizeHex(value);
  if (!normalized) return "";
  const raw = normalized.slice(1);
  if (raw.length === 3) {
    return `#${raw
      .split("")
      .map((char) => char + char)
      .join("")}`;
  }
  return `#${raw.slice(0, 6)}`;
}

function alphaOf(value: string): number {
  const normalized = normalizeHex(value);
  if (!normalized) return 100;
  const raw = normalized.slice(1);
  if (raw.length !== 8) return 100;
  return Math.round((Number.parseInt(raw.slice(6, 8), 16) / 255) * 100);
}

function withAlpha(value: string, percent: number): string {
  const base = baseHex(value);
  if (!base || !Number.isFinite(percent)) return value;
  const alpha = Math.round((Math.min(100, Math.max(0, percent)) / 100) * 255);
  return `${base}${alpha.toString(16).padStart(2, "0")}`;
}

function hasAlpha(value: string): boolean {
  const normalized = normalizeHex(value);
  return normalized != null && normalized.length === 9;
}

function presetToken(preset: ColorPickerPreset): string {
  return typeof preset === "string" ? preset : preset.token;
}

function presetLabel(preset: ColorPickerPreset): string {
  if (typeof preset === "string") return preset.replace(/-/g, " ");
  return preset.label ?? preset.token.replace(/-/g, " ");
}

function resolveToken(token: string): string | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }
  const raw = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${token}`)
    .trim();
  if (!raw) return null;

  const normalized = normalizeHex(raw);
  if (normalized) return normalized;

  const rgb = raw.match(
    /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+%?))?/i,
  );
  if (!rgb) return null;
  const channel = (value: number) =>
    Math.min(255, Math.max(0, Math.round(value)))
      .toString(16)
      .padStart(2, "0");
  const alphaRaw = rgb[4];
  let alpha = "";
  if (alphaRaw != null) {
    const parsed = Number.parseFloat(alphaRaw);
    if (Number.isFinite(parsed)) {
      const fraction = alphaRaw.endsWith("%") ? parsed / 100 : parsed;
      alpha = channel(fraction * 255);
    }
  }
  return `#${channel(Number(rgb[1]))}${channel(Number(rgb[2]))}${channel(Number(rgb[3]))}${alpha}`;
}

export function ColorPicker({
  value,
  onChange,
  presets = DEFAULT_PRESETS,
  allowAlpha = false,
  label = "Colour",
  accessibilityLabel,
  disabled = false,
  className,
  ...rest
}: ColorPickerProps) {
  const [open, setOpen] = React.useState(false);

  const [draft, setDraft] = React.useState(value);
  const hexFocused = React.useRef(false);
  const base = baseHex(value);
  const alpha = alphaOf(value);
  const draftValid = normalizeHex(draft) !== null;

  React.useEffect(() => {
    if (!hexFocused.current) setDraft(value);
  }, [value]);

  React.useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  const emitHex = (normalized: string) => {
    if (!allowAlpha) {
      onChange(normalized);
      return;
    }
    onChange(hasAlpha(normalized) ? normalized : withAlpha(normalized, alpha));
  };

  const selectPreset = (preset: ColorPickerPreset) => {
    const hex = resolveToken(presetToken(preset));
    if (!hex) return;
    const next = allowAlpha ? withAlpha(hex, 100) : hex;
    setDraft(next);
    onChange(next);
  };

  return (
    <div {...rest} className={cn("ui-color-picker", className)}>
      {label != null && (
        <span className="ui-color-picker__label">{label}</span>
      )}
      <Popover
        active={open && !disabled}
        onClose={() => setOpen(false)}
        preferredAlignment="start"
        activator={
          <button
            type="button"
            className="ui-color-picker__swatch"
            disabled={disabled}
            aria-label={accessibilityLabel ?? `${label} picker`}
            onClick={() => setOpen((current) => !current)}
          >
            <span
              className="ui-color-picker__swatch-color"
              style={{ backgroundColor: base ? value : undefined }}
            />
          </button>
        }
      >
        <div className="ui-color-picker__content">
          <input
            type="color"
            className="ui-color-picker__native"
            aria-label={`${label} value`}
            value={base}
            disabled={disabled}
            onChange={(event) => {
              const next = event.currentTarget.value;
              setDraft(next);
              onChange(allowAlpha ? withAlpha(next, alpha) : next);
            }}
          />
          <input
            type="text"
            className="ui-color-picker__hex"
            aria-label={`${label} hex value`}
            aria-invalid={draftValid ? undefined : true}
            value={draft}
            disabled={disabled}
            spellCheck={false}
            onFocus={() => {
              hexFocused.current = true;
            }}
            onBlur={() => {
              hexFocused.current = false;
              const normalized = normalizeHex(draft);
              if (!normalized) {
                setDraft(value);
                return;
              }
              const next =
                allowAlpha && !hasAlpha(normalized)
                  ? withAlpha(normalized, alpha)
                  : normalized;
              setDraft(next);
              if (next !== value) onChange(next);
            }}
            onChange={(event) => {
              const raw = event.currentTarget.value;
              setDraft(raw);
              const normalized = normalizeHex(raw);
              if (!normalized) return;
              emitHex(normalized);
            }}
          />
          {allowAlpha && (
            <label className="ui-color-picker__alpha">
              <span className="ui-color-picker__alpha-label">Alpha</span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={alpha}
                aria-valuetext={`${alpha}%`}
                disabled={disabled}
                onChange={(event) =>
                  onChange(withAlpha(value, Number(event.currentTarget.value)))
                }
              />
              <span className="ui-color-picker__alpha-value">{alpha}%</span>
            </label>
          )}
          {presets.length > 0 && (
            <div
              className="ui-color-picker__presets"
              role="group"
              aria-label={`${label} presets`}
            >
              {presets.map((preset, index) => {
                const token = presetToken(preset);
                return (
                  <button
                    key={`${token}-${index}`}
                    type="button"
                    className="ui-color-picker__preset"
                    style={{ backgroundColor: `var(--color-${token})` }}
                    disabled={disabled}
                    aria-label={`Use ${presetLabel(preset)}`}
                    onClick={() => selectPreset(preset)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </Popover>
    </div>
  );
}
