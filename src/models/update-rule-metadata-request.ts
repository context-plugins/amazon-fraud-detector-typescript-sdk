import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type UpdateRuleMetadataRequest = {
  rule: Rule;
  /** The rule description. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRuleMetadataRequestSchema: Schema<UpdateRuleMetadataRequest> =
  s.object<UpdateRuleMetadataRequest>(
    {
      rule: ruleSchema,
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
