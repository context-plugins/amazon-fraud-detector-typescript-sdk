import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelVersionDetailSchema, type ModelVersionDetail } from "./model-version-detail.js";

export type DescribeModelVersionsResult = {
  /** The model version details. */
  modelVersionDetails?: ModelVersionDetail[];
  /** The next token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeModelVersionsResultSchema: Schema<DescribeModelVersionsResult> =
  s.object<DescribeModelVersionsResult>(
    {
      modelVersionDetails: s.optional(s.array(s.lazy(() => modelVersionDetailSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
