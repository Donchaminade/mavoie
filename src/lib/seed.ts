import { careers } from "@/data/careers";
import { events, formations, scholarships } from "@/data/formations";
import { guides } from "@/data/guides";
import { mentors } from "@/data/mentors";
import { questions } from "@/data/quiz";
import type { Catalog } from "@/lib/types";

export function seedCatalog(): Catalog {
  return {
    careers,
    formations,
    scholarships,
    events,
    guides,
    mentors,
    questions,
  };
}
