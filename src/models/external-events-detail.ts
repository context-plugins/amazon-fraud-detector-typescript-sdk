import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExternalEventsDetail = {
  /** The Amazon S3 bucket location for the data. */
  dataLocation: string;
  /** The ARN of the role that provides Amazon Fraud Detector access to the data location. */
  dataAccessRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalEventsDetailSchema: Schema<ExternalEventsDetail> = s.object<ExternalEventsDetail>(
  {
    dataLocation: s.string(),
    dataAccessRoleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
