import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOutcomesRequest = {
  /** The name of the outcome or outcomes to get. */
  name?: string;
  /** The next page token for the request. */
  nextToken?: string;
  /** The maximum number of objects to return for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutcomesRequestSchema: Schema<GetOutcomesRequest> = s.object<GetOutcomesRequest>(
  {
    name: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
