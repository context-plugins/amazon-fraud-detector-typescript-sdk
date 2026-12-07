import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";

export type RuleDetail = {
  /** The rule ID. */
  ruleId?: string;
  /** The rule description. */
  description?: string;
  /** The detector for which the rule is associated. */
  detectorId?: string;
  /** The rule version. */
  ruleVersion?: string;
  /** The rule expression. */
  expression?: string;
  /** The rule language. */
  language?: Language;
  /** The rule outcomes. */
  outcomes?: string[];
  /** Timestamp of the last time the rule was updated. */
  lastUpdatedTime?: string;
  /** The timestamp of when the rule was created. */
  createdTime?: string;
  /** The rule ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleDetailSchema: Schema<RuleDetail> = s.object<RuleDetail>(
  {
    ruleId: s.optional(s.string()),
    description: s.optional(s.string()),
    detectorId: s.optional(s.string()),
    ruleVersion: s.optional(s.string()),
    expression: s.optional(s.string()),
    language: s.optional(s.lazy(() => languageSchema)),
    outcomes: s.optional(s.array(s.string())),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
