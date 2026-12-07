import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";
import { tagSchema, type Tag } from "./tag.js";

export type UpdateRuleVersionRequest = {
  rule: Rule;
  /** The description. */
  description?: string;
  /** The rule expression. */
  expression: string;
  /** The language. @default "DETECTORPL" */
  language?: "DETECTORPL";
  /** The outcomes. */
  outcomes: string[];
  /** The tags to assign to the rule version. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRuleVersionRequestSchema: Schema<UpdateRuleVersionRequest> =
  s.object<UpdateRuleVersionRequest>(
    {
      rule: ruleSchema,
      description: s.optional(s.string()),
      expression: s.string(),
      language: s.defaulted(s.literal("DETECTORPL"), "DETECTORPL"),
      outcomes: s.array(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
