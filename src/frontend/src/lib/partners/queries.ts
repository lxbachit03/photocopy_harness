import { partners } from "./seed";
import type { Partner } from "./types";

/** Async like the catalog layer so the Supabase swap (E03+) stays bounded. */
export async function getPartners(): Promise<Partner[]> {
  return [...partners].sort((a, b) => a.sortOrder - b.sortOrder);
}
