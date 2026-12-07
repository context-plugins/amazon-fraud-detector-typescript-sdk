import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleResult = {
  /** The rule ID that was matched, based on the rule execution mode. */
  ruleId?: string;
  /** The outcomes of the matched rule, based on the rule execution mode. */
  outcomes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleResultSchema: Schema<RuleResult> = s.object<RuleResult>(
  {
    ruleId: s.optional(s.string()),
    outcomes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
