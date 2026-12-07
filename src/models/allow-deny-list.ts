import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllowDenyList = {
  /** The name of the list. */
  name: string;
  /** The description of the list. */
  description?: string;
  /** The variable type of the list. */
  variableType?: string;
  /** The time the list was created. */
  createdTime?: string;
  /** The time the list was last updated. */
  updatedTime?: string;
  /** The ARN of the list. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowDenyListSchema: Schema<AllowDenyList> = s.object<AllowDenyList>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    variableType: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    updatedTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
