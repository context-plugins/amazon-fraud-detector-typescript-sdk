import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateBatchPredictionJobRequest = {
  /** The ID of the batch prediction job. */
  jobId: string;
  /** The Amazon S3 location of your training file. */
  inputPath: string;
  /** The Amazon S3 location of your output file. */
  outputPath: string;
  /** The name of the event type. */
  eventTypeName: string;
  /** The name of the detector. */
  detectorName: string;
  /** The detector version. */
  detectorVersion?: string;
  /**
   * The ARN of the IAM role to use for this job request. The IAM Role must have read permissions to
   * your input S3 bucket and write permissions to your output S3 bucket. For more information about
   * bucket permissions, see User policy examples in the Amazon S3 User Guide.
   */
  iamRoleArn: string;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBatchPredictionJobRequestSchema: Schema<CreateBatchPredictionJobRequest> =
  s.object<CreateBatchPredictionJobRequest>(
    {
      jobId: s.string(),
      inputPath: s.string(),
      outputPath: s.string(),
      eventTypeName: s.string(),
      detectorName: s.string(),
      detectorVersion: s.optional(s.string()),
      iamRoleArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
