import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBatchImportJobsRequest = {
  /** The ID of the batch import job to get. */
  jobId?: string;
  /** The maximum number of objects to return for request. */
  maxResults?: number;
  /** The next token from the previous request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchImportJobsRequestSchema: Schema<GetBatchImportJobsRequest> =
  s.object<GetBatchImportJobsRequest>(
    {
      jobId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
