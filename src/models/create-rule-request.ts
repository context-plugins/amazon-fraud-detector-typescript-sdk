import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateRuleRequest = {
  /** The rule ID. */
  ruleId: string;
  /** The detector ID for the rule's parent detector. */
  detectorId: string;
  /** The rule description. */
  description?: string;
  /** The rule expression. */
  expression: string;
  /** The language of the rule. @default "DETECTORPL" */
  language?: "DETECTORPL";
  /** The outcome or outcomes returned when the rule expression matches. */
  outcomes: string[];
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRuleRequestSchema: Schema<CreateRuleRequest> = s.object<CreateRuleRequest>(
  {
    ruleId: s.string(),
    detectorId: s.string(),
    description: s.optional(s.string()),
    expression: s.string(),
    language: s.defaulted(s.literal("DETECTORPL"), "DETECTORPL"),
    outcomes: s.array(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
