import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";

export type GetEntityTypesResult = {
  /** An array of entity types. */
  entityTypes?: EntityType[];
  /** The next page token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEntityTypesResultSchema: Schema<GetEntityTypesResult> = s.object<GetEntityTypesResult>(
  {
    entityTypes: s.optional(s.array(s.lazy(() => entityTypeSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
