import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data source of the variable. */
export const DataSource = {
  Event: "EVENT",
  ModelScore: "MODEL_SCORE",
  ExternalModelScore: "EXTERNAL_MODEL_SCORE",
} as const;
export type DataSource = (typeof DataSource)[keyof typeof DataSource] | (string & {});

export const dataSourceSchema: EnumSchema<DataSource> = s.enumOf<DataSource>(DataSource);
