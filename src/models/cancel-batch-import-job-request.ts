import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelBatchImportJobRequest = {
  /**
   * The ID of an in-progress batch import job to cancel. Amazon Fraud Detector will throw an error
   * if the batch import job is in FAILED, CANCELED, or COMPLETED state.
   */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelBatchImportJobRequestSchema: Schema<CancelBatchImportJobRequest> =
  s.object<CancelBatchImportJobRequest>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
