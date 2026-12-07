import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type DeleteRuleRequest = {
  rule: Rule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRuleRequestSchema: Schema<DeleteRuleRequest> = s.object<DeleteRuleRequest>(
  {
    rule: ruleSchema,
  },
  { additionalProperties: s.json() },
);
