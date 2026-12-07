import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelTypeSchema, type ModelType } from "./model-type.js";

export type DescribeModelVersionsRequest = {
  /** The model ID. */
  modelId?: string;
  /** The model version number. */
  modelVersionNumber?: string;
  /** The model type. */
  modelType?: ModelType;
  /** The next token from the previous results. */
  nextToken?: string;
  /** The maximum number of results to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeModelVersionsRequestSchema: Schema<DescribeModelVersionsRequest> =
  s.object<DescribeModelVersionsRequest>(
    {
      modelId: s.optional(s.string()),
      modelVersionNumber: s.optional(s.string()),
      modelType: s.optional(s.lazy(() => modelTypeSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
