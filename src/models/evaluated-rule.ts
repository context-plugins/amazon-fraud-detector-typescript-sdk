import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluatedRule = {
  /** The rule ID. */
  ruleId?: string;
  /** The rule version. */
  ruleVersion?: string;
  /** The rule expression. */
  expression?: string;
  /** The rule expression value. */
  expressionWithValues?: string;
  /** The rule outcome. */
  outcomes?: string[];
  /** Indicates whether the rule was evaluated. */
  evaluated?: boolean;
  /** Indicates whether the rule matched. */
  matched?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatedRuleSchema: Schema<EvaluatedRule> = s.object<EvaluatedRule>(
  {
    ruleId: s.optional(s.string()),
    ruleVersion: s.optional(s.string()),
    expression: s.optional(s.string()),
    expressionWithValues: s.optional(s.string()),
    outcomes: s.optional(s.array(s.string())),
    evaluated: s.optional(s.boolean()),
    matched: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
