import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type BatchImport = {
  /** The ID of the batch import job. */
  jobId?: string;
  /** The status of the batch import job. */
  status?: Status;
  /** The reason batch import job failed. */
  failureReason?: string;
  /** Timestamp of when the batch import job started. */
  startTime?: string;
  /** Timestamp of when batch import job completed. */
  completionTime?: string;
  /** The Amazon S3 location of your data file for batch import. */
  inputPath?: string;
  /** The Amazon S3 location of your output file. */
  outputPath?: string;
  /** The name of the event type. */
  eventTypeName?: string;
  /** The ARN of the IAM role to use for this job request. */
  iamRoleArn?: string;
  /** The ARN of the batch import job. */
  arn?: string;
  /** The number of records processed by batch import job. */
  processedRecordsCount?: number;
  /** The number of records that failed to import. */
  failedRecordsCount?: number;
  /** The total number of records in the batch import job. */
  totalRecordsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchImportSchema: Schema<BatchImport> = s.object<BatchImport>(
  {
    jobId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    failureReason: s.optional(s.string()),
    startTime: s.optional(s.string()),
    completionTime: s.optional(s.string()),
    inputPath: s.optional(s.string()),
    outputPath: s.optional(s.string()),
    eventTypeName: s.optional(s.string()),
    iamRoleArn: s.optional(s.string()),
    arn: s.optional(s.string()),
    processedRecordsCount: s.optional(s.int()),
    failedRecordsCount: s.optional(s.int()),
    totalRecordsCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
