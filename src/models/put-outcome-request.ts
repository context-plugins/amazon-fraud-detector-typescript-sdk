import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutOutcomeRequest = {
  /** The name of the outcome. */
  name: string;
  /** The outcome description. */
  description?: string;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putOutcomeRequestSchema: Schema<PutOutcomeRequest> = s.object<PutOutcomeRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
