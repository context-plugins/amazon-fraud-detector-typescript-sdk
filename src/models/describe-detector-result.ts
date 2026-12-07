import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detectorVersionSummarySchema, type DetectorVersionSummary } from "./detector-version-summary.js";

export type DescribeDetectorResult = {
  /** The detector ID. */
  detectorId?: string;
  /** The status and description for each detector version. */
  detectorVersionSummaries?: DetectorVersionSummary[];
  /** The next token to be used for subsequent requests. */
  nextToken?: string;
  /** The detector ARN. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDetectorResultSchema: Schema<DescribeDetectorResult> = s.object<DescribeDetectorResult>(
  {
    detectorId: s.optional(s.string()),
    detectorVersionSummaries: s.optional(s.array(s.lazy(() => detectorVersionSummarySchema))),
    nextToken: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
