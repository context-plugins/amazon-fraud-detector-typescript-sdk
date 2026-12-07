import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBatchPredictionJobRequest = {
  /** The ID of the batch prediction job to delete. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBatchPredictionJobRequestSchema: Schema<DeleteBatchPredictionJobRequest> =
  s.object<DeleteBatchPredictionJobRequest>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
