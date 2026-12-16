/**
 * Marks where a section's data comes from. It documents the source in the
 * code, next to the section, and when NEXT_PUBLIC_SHOW_DATA_SOURCES=1 it also
 * shows a label on the page so the team can see which sections are live.
 *
 *   crm    nudipu-api (the NUDIPU CRM), read on the server with an API key
 *   cms    Payload CMS, edited by NUDIPU staff
 *   static fixed in the code
 *   form   sends what a visitor types to a service
 */
export type DataSourceKind = "crm" | "cms" | "static" | "form";

const LABEL: Record<DataSourceKind, string> = {
  crm: "CRM API",
  cms: "CMS",
  static: "Static",
  form: "Form",
};

export function DataSource({ kind, detail }: { kind: DataSourceKind; detail: string }) {
  if (process.env.NEXT_PUBLIC_SHOW_DATA_SOURCES !== "1") return null;
  return (
    <span className={`data-source data-source--${kind}`} aria-hidden="true">
      <strong>{LABEL[kind]}</strong> {detail}
    </span>
  );
}
