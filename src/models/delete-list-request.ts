import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteListRequest = {
  /** The name of the list to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteListRequestSchema: Schema<DeleteListRequest> = s.object<DeleteListRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
