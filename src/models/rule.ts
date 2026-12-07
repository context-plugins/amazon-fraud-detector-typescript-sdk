import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rule = {
  /** The detector for which the rule is associated. */
  detectorId: string;
  /** The rule ID. */
  ruleId: string;
  /** The rule version. */
  ruleVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    detectorId: s.string(),
    ruleId: s.string(),
    ruleVersion: s.string(),
  },
  { additionalProperties: s.json() },
);
