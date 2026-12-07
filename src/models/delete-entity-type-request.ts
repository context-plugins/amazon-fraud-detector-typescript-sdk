import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEntityTypeRequest = {
  /** The name of the entity type to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEntityTypeRequestSchema: Schema<DeleteEntityTypeRequest> =
  s.object<DeleteEntityTypeRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
