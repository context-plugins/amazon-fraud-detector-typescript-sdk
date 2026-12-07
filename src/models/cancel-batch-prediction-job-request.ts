import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelBatchPredictionJobRequest = {
  /** The ID of the batch prediction job to cancel. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelBatchPredictionJobRequestSchema: Schema<CancelBatchPredictionJobRequest> =
  s.object<CancelBatchPredictionJobRequest>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
