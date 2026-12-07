import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { variableEntrySchema, type VariableEntry } from "./variable-entry.js";

export type BatchCreateVariableRequest = {
  /** The list of variables for the batch create variable request. */
  variableEntries: VariableEntry[];
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateVariableRequestSchema: Schema<BatchCreateVariableRequest> =
  s.object<BatchCreateVariableRequest>(
    {
      variableEntries: s.array(s.lazy(() => variableEntrySchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
