import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Outcome = {
  /** The outcome name. */
  name?: string;
  /** The outcome description. */
  description?: string;
  /** The timestamp when the outcome was last updated. */
  lastUpdatedTime?: string;
  /** The timestamp when the outcome was created. */
  createdTime?: string;
  /** The outcome ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outcomeSchema: Schema<Outcome> = s.object<Outcome>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
