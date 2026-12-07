import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateVariableRequest = {
  /** The name of the variable. */
  name: string;
  /** The new default value of the variable. */
  defaultValue?: string;
  /** The new description. */
  description?: string;
  /** The variable type. For more information see Variable types. */
  variableType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVariableRequestSchema: Schema<UpdateVariableRequest> = s.object<UpdateVariableRequest>(
  {
    name: s.string(),
    defaultValue: s.optional(s.string()),
    description: s.optional(s.string()),
    variableType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
