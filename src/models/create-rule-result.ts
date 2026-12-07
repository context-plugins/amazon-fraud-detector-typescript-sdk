import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type CreateRuleResult = {
  rule?: Rule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRuleResultSchema: Schema<CreateRuleResult> = s.object<CreateRuleResult>(
  {
    rule: s.optional(s.lazy(() => ruleSchema)),
  },
  { additionalProperties: s.json() },
);
