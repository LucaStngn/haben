import { type SQL, sql } from "drizzle-orm";
import type { AnyPgColumn } from "drizzle-orm/pg-core";

/**
 * Die IDs als ein Array-Parameter statt als Liste: Alle offenen Eingänge können mehr sein, als der Treiber Parameter je
 * Abfrage nimmt (65 533), wie in rechnungen/zahlungsstand.ts
 */
export const unter = (spalte: AnyPgColumn, ids: readonly string[]): SQL => sql`${spalte} = any(${sql.param([...ids])}::uuid[])`;
