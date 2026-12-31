import type { ProjectSpec } from "../types/ecosystem";

export interface StatusTagProps {
  readonly status: ProjectSpec["status"];
}

export function StatusTag({ status }: StatusTagProps) {
  const variant =
    status === "Active"
      ? "status-active"
      : status === "Preview"
        ? "status-preview"
        : "status-planned";

  return <span className={`status-tag ${variant}`}>{status}</span>;
}
