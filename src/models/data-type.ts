import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the variable. For more information see Variable types. */
export const DataType = {
  String: "STRING",
  Integer: "INTEGER",
  Float: "FLOAT",
  Boolean: "BOOLEAN",
  Datetime: "DATETIME",
} as const;
export type DataType = (typeof DataType)[keyof typeof DataType] | (string & {});

export const dataTypeSchema: EnumSchema<DataType> = s.enumOf<DataType>(DataType);
