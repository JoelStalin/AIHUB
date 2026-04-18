import { readFileSync } from "node:fs";
import { join } from "node:path";

export const initialCoreSchemaPath = join(
  __dirname,
  "migrations",
  "001_initial_core.sql",
);

export function loadInitialCoreSchema(): string {
  return readFileSync(initialCoreSchemaPath, "utf8");
}
