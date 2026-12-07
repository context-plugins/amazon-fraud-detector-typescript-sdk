import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelSourceSchema, type ModelSource } from "./model-source.js";

export type ExternalModelSummary = {
  /** The endpoint of the Amazon SageMaker model. */
  modelEndpoint?: string;
  /** The source of the model. */
  modelSource?: ModelSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalModelSummarySchema: Schema<ExternalModelSummary> = s.object<ExternalModelSummary>(
  {
    modelEndpoint: s.optional(s.string()),
    modelSource: s.optional(s.lazy(() => modelSourceSchema)),
  },
  { additionalProperties: s.json() },
);
