import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonFraudDetectorBatchPredictionJobApiSchema,
  type StatusAmazonFraudDetectorBatchPredictionJobApi,
} from "./status-amazon-fraud-detector-batch-prediction-job-api.js";

export type BatchPrediction = {
  /** The job ID for the batch prediction. */
  jobId?: string;
  /** The batch prediction status. */
  status?: StatusAmazonFraudDetectorBatchPredictionJobApi;
  /** The reason a batch prediction job failed. */
  failureReason?: string;
  /** Timestamp of when the batch prediction job started. */
  startTime?: string;
  /** Timestamp of when the batch prediction job completed. */
  completionTime?: string;
  /** Timestamp of most recent heartbeat indicating the batch prediction job was making progress. */
  lastHeartbeatTime?: string;
  /** The Amazon S3 location of your training file. */
  inputPath?: string;
  /** The Amazon S3 location of your output file. */
  outputPath?: string;
  /** The name of the event type. */
  eventTypeName?: string;
  /** The name of the detector. */
  detectorName?: string;
  /** The detector version. */
  detectorVersion?: string;
  /** The ARN of the IAM role to use for this job request. */
  iamRoleArn?: string;
  /** The ARN of batch prediction job. */
  arn?: string;
  /** The number of records processed by the batch prediction job. */
  processedRecordsCount?: number;
  /** The total number of records in the batch prediction job. */
  totalRecordsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPredictionSchema: Schema<BatchPrediction> = s.object<BatchPrediction>(
  {
    jobId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonFraudDetectorBatchPredictionJobApiSchema)),
    failureReason: s.optional(s.string()),
    startTime: s.optional(s.string()),
    completionTime: s.optional(s.string()),
    lastHeartbeatTime: s.optional(s.string()),
    inputPath: s.optional(s.string()),
    outputPath: s.optional(s.string()),
    eventTypeName: s.optional(s.string()),
    detectorName: s.optional(s.string()),
    detectorVersion: s.optional(s.string()),
    iamRoleArn: s.optional(s.string()),
    arn: s.optional(s.string()),
    processedRecordsCount: s.optional(s.int()),
    totalRecordsCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
