import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVariablesRequest = {
  /** The name of the variable. */
  name?: string;
  /** The next page token of the get variable request. */
  nextToken?: string;
  /** The max size per page determined for the get variable request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVariablesRequestSchema: Schema<GetVariablesRequest> = s.object<GetVariablesRequest>(
  {
    name: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
