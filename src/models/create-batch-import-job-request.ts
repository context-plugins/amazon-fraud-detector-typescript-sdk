import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateBatchImportJobRequest = {
  /**
   * The ID of the batch import job. The ID cannot be of a past job, unless the job exists in
   * CREATE_FAILED state.
   */
  jobId: string;
  /** The URI that points to the Amazon S3 location of your data file. */
  inputPath: string;
  /** The URI that points to the Amazon S3 location for storing your results. */
  outputPath: string;
  /** The name of the event type. */
  eventTypeName: string;
  /**
   * The ARN of the IAM role created for Amazon S3 bucket that holds your data file. The IAM role
   * must have read permissions to your input S3 bucket and write permissions to your output S3
   * bucket. For more information about bucket permissions, see User policy examples in the Amazon
   * S3 User Guide.
   */
  iamRoleArn: string;
  /** A collection of key-value pairs associated with this request. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBatchImportJobRequestSchema: Schema<CreateBatchImportJobRequest> =
  s.object<CreateBatchImportJobRequest>(
    {
      jobId: s.string(),
      inputPath: s.string(),
      outputPath: s.string(),
      eventTypeName: s.string(),
      iamRoleArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
