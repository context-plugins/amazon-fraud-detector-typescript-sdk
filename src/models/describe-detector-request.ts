import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDetectorRequest = {
  /** The detector ID. */
  detectorId: string;
  /** The next token from the previous response. */
  nextToken?: string;
  /** The maximum number of results to return for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDetectorRequestSchema: Schema<DescribeDetectorRequest> =
  s.object<DescribeDetectorRequest>(
    {
      detectorId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
