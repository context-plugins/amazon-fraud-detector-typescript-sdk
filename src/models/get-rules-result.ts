import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleDetailSchema, type RuleDetail } from "./rule-detail.js";

export type GetRulesResult = {
  /** The details of the requested rule. */
  ruleDetails?: RuleDetail[];
  /** The next page token to be used in subsequent requests. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRulesResultSchema: Schema<GetRulesResult> = s.object<GetRulesResult>(
  {
    ruleDetails: s.optional(s.array(s.lazy(() => ruleDetailSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
