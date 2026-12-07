import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Entity = {
  /** The entity type. */
  entityType: string;
  /**
   * The entity ID. If you do not know the entityId, you can pass unknown, which is areserved string
   * literal.
   */
  entityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitySchema: Schema<Entity> = s.object<Entity>(
  {
    entityType: s.string(),
    entityId: s.string(),
  },
  { additionalProperties: s.json() },
);
