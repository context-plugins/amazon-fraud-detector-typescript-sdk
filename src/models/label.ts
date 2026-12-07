import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Label = {
  /** The label name. */
  name?: string;
  /** The label description. */
  description?: string;
  /** Timestamp of when the label was last updated. */
  lastUpdatedTime?: string;
  /** Timestamp of when the event type was created. */
  createdTime?: string;
  /** The label ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const labelSchema: Schema<Label> = s.object<Label>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
