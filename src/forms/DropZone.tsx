"use client";

import * as React from "react";
import { cn } from "../cn";
import { UploadIcon } from "../foundations/Icons";
import {
  FieldFooter,
  FieldLabel,
  describedBy,
  hasContent,
  useFieldIds,
} from "./internal/field";

export type DropZoneType = "file" | "image" | "video";

export interface DropZoneValidationContext {
  accept?: string;
  maxSize?: number;
  type: DropZoneType;
}

export interface DropZoneProps {
  label: React.ReactNode;
  labelHidden?: boolean;
  accept?: string;

  type?: DropZoneType;

  maxSize?: number;
  allowMultiple?: boolean;
  disabled?: boolean;
  error?: React.ReactNode;

  customValidator?: (
    file: File,
    context: DropZoneValidationContext,
  ) => boolean | string | undefined;

  overlayText?: React.ReactNode;
  title?: React.ReactNode;
  hint?: React.ReactNode;

  onDrop: (files: File[], accepted: File[], rejected: File[]) => void;
  children?: React.ReactNode;
  id?: string;
  className?: string;
}

function matchesAccept(file: File, accept: string): boolean {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token === "*" || token === "*/*") return true;
      if (token.startsWith(".")) return name.endsWith(token);
      if (token.endsWith("/*")) {
        return type.length > 0 && type.startsWith(token.slice(0, -1));
      }
      return type === token;
    });
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${Math.round(bytes / (1024 * 1024))} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

export function DropZone({
  label,
  labelHidden = false,
  accept,
  type = "file",
  maxSize,
  allowMultiple = false,
  disabled = false,
  error,
  customValidator,
  overlayText,
  title,
  hint,
  onDrop,
  children,
  id,
  className,
}: DropZoneProps) {
  const { fieldId, errorId } = useFieldIds(id);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);
  const [rejection, setRejection] = React.useState<string | null>(null);

  const trimmedAccept = accept?.trim();
  const effectiveAccept =
    trimmedAccept ||
    (type === "image" ? "image/*" : type === "video" ? "video/*" : undefined);

  const rejectionId = `${fieldId}-rejection`;
  const showError = hasContent(error);
  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [Boolean(rejection), rejectionId],
  ]);

  const rejectReason = (file: File): string | null => {
    if (effectiveAccept && !matchesAccept(file, effectiveAccept)) {
      return `${file.name} is not an accepted file type.`;
    }
    if (maxSize !== undefined && Number.isFinite(maxSize) && file.size > maxSize) {
      return `${file.name} is larger than ${formatBytes(maxSize)}.`;
    }
    if (customValidator) {
      const result = customValidator(file, {
        accept: effectiveAccept,
        maxSize,
        type,
      });
      if (result === false) return `${file.name} was rejected.`;
      if (typeof result === "string") return result;
    }
    return null;
  };

  const acceptFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const all = Array.from(list);
    const accepted: File[] = [];
    const rejected: File[] = [];
    let firstReason: string | null = null;

    for (const file of all) {
      const reason = rejectReason(file);
      if (reason) {
        rejected.push(file);
        firstReason ??= reason;
      } else {
        accepted.push(file);
      }
    }

    if (!allowMultiple && accepted.length > 1) {
      rejected.push(...accepted.slice(1));
      accepted.splice(1);
    }

    setFiles((previous) =>
      allowMultiple ? [...previous, ...accepted] : accepted,
    );
    setRejection(
      firstReason ??
        (rejected.length > 0 ? "Some files were rejected." : null),
    );
    onDrop(all, accepted, rejected);
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    if (disabled) return;
    event.dataTransfer.dropEffect = "copy";
    setDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    if (disabled) return;
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setDragOver(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragOver(false);
    if (disabled) return;
    acceptFiles(event.dataTransfer.files);
  };

  return (
    <div className={cn("ui-drop-zone-field", className)}>
      <FieldLabel
        fieldId={fieldId}
        label={label}
        labelHidden={labelHidden}
      />
      <label
        htmlFor={fieldId}
        className={cn(
          "ui-drop-zone",
          dragOver && "ui-drop-zone--drag-over",
          disabled && "ui-drop-zone--disabled",
          (showError || rejection) && "ui-drop-zone--invalid",
        )}
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onKeyDown={(event) => {
          if (event.target === inputRef.current) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          id={fieldId}
          type="file"
          className="ui-visually-hidden"
          accept={effectiveAccept}
          multiple={allowMultiple}
          disabled={disabled}
          aria-label={typeof label === "string" ? label : "Upload files"}
          aria-invalid={showError || rejection ? true : undefined}
          aria-describedby={ariaDescribedBy}
          onChange={(event) => {
            acceptFiles(event.currentTarget.files);
            event.currentTarget.value = "";
          }}
        />
        <span className="ui-drop-zone__icon" aria-hidden="true">
          <UploadIcon size={24} />
        </span>
        <span className="ui-drop-zone__content">
          {children ?? (
            <>
              <span className="ui-drop-zone__title">
                {title ??
                  (type === "image"
                    ? "Drop images here to upload"
                    : type === "video"
                      ? "Drop videos here to upload"
                      : "Drop files here to upload")}
              </span>
              <span className="ui-drop-zone__hint">
                {hint ?? (
                  <>
                    or click to browse
                    {effectiveAccept ? ` — ${effectiveAccept}` : ""}
                    {maxSize !== undefined ? ` (max ${formatBytes(maxSize)})` : ""}
                  </>
                )}
              </span>
            </>
          )}
        </span>
        {files.length > 0 ? (
          <ul className="ui-drop-zone__files">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                className="ui-drop-zone__file"
              >
                {file.name}
              </li>
            ))}
          </ul>
        ) : null}
        {dragOver && hasContent(overlayText) ? (
          <span className="ui-drop-zone__overlay">{overlayText}</span>
        ) : null}
      </label>
      {rejection ? (
        <p id={rejectionId} role="alert" className="ui-drop-zone__rejection">
          {rejection}
        </p>
      ) : null}
      <FieldFooter error={error} errorId={errorId} />
    </div>
  );
}
