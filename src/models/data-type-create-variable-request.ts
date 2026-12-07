import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the variable. */
export const DataTypeCreateVariableRequest = {
  String: "STRING",
  Integer: "INTEGER",
  Float: "FLOAT",
  Boolean: "BOOLEAN",
  Datetime: "DATETIME",
} as const;
export type DataTypeCreateVariableRequest =
  | (typeof DataTypeCreateVariableRequest)[keyof typeof DataTypeCreateVariableRequest]
  | (string & {});

export const dataTypeCreateVariableRequestSchema: EnumSchema<DataTypeCreateVariableRequest> =
  s.enumOf<DataTypeCreateVariableRequest>(DataTypeCreateVariableRequest);
