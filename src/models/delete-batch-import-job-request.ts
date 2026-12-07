import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBatchImportJobRequest = {
  /** The ID of the batch import job to delete. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBatchImportJobRequestSchema: Schema<DeleteBatchImportJobRequest> =
  s.object<DeleteBatchImportJobRequest>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
