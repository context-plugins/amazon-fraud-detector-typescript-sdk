import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBatchPredictionJobsRequest = {
  /** The batch prediction job for which to get the details. */
  jobId?: string;
  /** The maximum number of objects to return for the request. */
  maxResults?: number;
  /** The next token from the previous request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchPredictionJobsRequestSchema: Schema<GetBatchPredictionJobsRequest> =
  s.object<GetBatchPredictionJobsRequest>(
    {
      jobId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
