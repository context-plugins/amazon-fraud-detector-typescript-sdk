import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the data. */
export const DataSourceCreateVariableRequest = {
  Event: "EVENT",
  ModelScore: "MODEL_SCORE",
  ExternalModelScore: "EXTERNAL_MODEL_SCORE",
} as const;
export type DataSourceCreateVariableRequest =
  | (typeof DataSourceCreateVariableRequest)[keyof typeof DataSourceCreateVariableRequest]
  | (string & {});

export const dataSourceCreateVariableRequestSchema: EnumSchema<DataSourceCreateVariableRequest> =
  s.enumOf<DataSourceCreateVariableRequest>(DataSourceCreateVariableRequest);
