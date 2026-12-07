import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntityType = {
  /** The entity type name. */
  name?: string;
  /** The entity type description. */
  description?: string;
  /** Timestamp of when the entity type was last updated. */
  lastUpdatedTime?: string;
  /** Timestamp of when the entity type was created. */
  createdTime?: string;
  /** The entity type ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityTypeSchema: Schema<EntityType> = s.object<EntityType>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
