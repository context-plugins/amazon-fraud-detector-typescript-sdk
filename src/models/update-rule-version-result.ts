import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type UpdateRuleVersionResult = {
  rule?: Rule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRuleVersionResultSchema: Schema<UpdateRuleVersionResult> =
  s.object<UpdateRuleVersionResult>(
    {
      rule: s.optional(s.lazy(() => ruleSchema)),
    },
    { additionalProperties: s.json() },
  );
