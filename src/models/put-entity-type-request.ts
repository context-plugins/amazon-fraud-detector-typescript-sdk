import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutEntityTypeRequest = {
  /** The name of the entity type. */
  name: string;
  /** The description. */
  description?: string;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEntityTypeRequestSchema: Schema<PutEntityTypeRequest> = s.object<PutEntityTypeRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
