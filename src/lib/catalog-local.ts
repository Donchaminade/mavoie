import { seedCatalog } from "@/lib/seed";
import { readStore, writeStore } from "@/lib/storage";
import type { Catalog, CatalogKind } from "@/lib/types";

export type CatalogEdit = {
  kind: CatalogKind;
  id: string;
  title: string;
  summary: string;
  deleted?: boolean;
};

const EDITABLE: CatalogKind[] = ["careers", "formations", "scholarships", "events", "guides", "mentors"];

export function readEdits(): CatalogEdit[] {
  return readStore<CatalogEdit[]>("catalog-edits", []);
}

export function writeEdits(edits: CatalogEdit[]): void {
  writeStore("catalog-edits", edits);
}

export function localCatalog(): Catalog {
  const catalog = seedCatalog();
  const edits = readEdits();
  for (const kind of EDITABLE) {
    const list = catalog[kind] as Array<Record<string, unknown> & { id: string }>;
    const next = list
      .filter((item) => !edits.some((edit) => edit.kind === kind && edit.id === item.id && edit.deleted))
      .map((item) => {
        const edit = edits.find((entry) => entry.kind === kind && entry.id === item.id && !entry.deleted);
        if (!edit) return item;
        return {
          ...item,
          title: edit.title || item.title,
          name: edit.title || item.name,
          displayName: edit.title || item.displayName,
          summary: edit.summary || item.summary,
          bio: edit.summary || item.bio,
          audience: edit.summary || item.audience,
        };
      });
    (catalog[kind] as unknown) = next;
  }
  return catalog;
}
