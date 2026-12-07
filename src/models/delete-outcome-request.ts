import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteOutcomeRequest = {
  /** The name of the outcome to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOutcomeRequestSchema: Schema<DeleteOutcomeRequest> = s.object<DeleteOutcomeRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
