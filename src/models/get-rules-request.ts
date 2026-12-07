import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRulesRequest = {
  /** The rule ID. */
  ruleId?: string;
  /** The detector ID. */
  detectorId: string;
  /** The rule version. */
  ruleVersion?: string;
  /** The next page token. */
  nextToken?: string;
  /** The maximum number of rules to return for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRulesRequestSchema: Schema<GetRulesRequest> = s.object<GetRulesRequest>(
  {
    ruleId: s.optional(s.string()),
    detectorId: s.string(),
    ruleVersion: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
