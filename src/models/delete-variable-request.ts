import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVariableRequest = {
  /** The name of the variable to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVariableRequestSchema: Schema<DeleteVariableRequest> = s.object<DeleteVariableRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
