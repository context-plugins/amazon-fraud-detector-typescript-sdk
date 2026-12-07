import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchPredictionSchema, type BatchPrediction } from "./batch-prediction.js";

export type GetBatchPredictionJobsResult = {
  /** An array containing the details of each batch prediction job. */
  batchPredictions?: BatchPrediction[];
  /** The next token for the subsequent request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchPredictionJobsResultSchema: Schema<GetBatchPredictionJobsResult> =
  s.object<GetBatchPredictionJobsResult>(
    {
      batchPredictions: s.optional(s.array(s.lazy(() => batchPredictionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
