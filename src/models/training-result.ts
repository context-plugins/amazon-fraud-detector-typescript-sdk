import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValidationMetricsSchema, type DataValidationMetrics } from "./data-validation-metrics.js";
import { trainingMetricsSchema, type TrainingMetrics } from "./training-metrics.js";
import {
  variableImportanceMetricsSchema,
  type VariableImportanceMetrics,
} from "./variable-importance-metrics.js";

export type TrainingResult = {
  dataValidationMetrics?: DataValidationMetrics;
  trainingMetrics?: TrainingMetrics;
  variableImportanceMetrics?: VariableImportanceMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingResultSchema: Schema<TrainingResult> = s.object<TrainingResult>(
  {
    dataValidationMetrics: s.optional(s.lazy(() => dataValidationMetricsSchema)),
    trainingMetrics: s.optional(s.lazy(() => trainingMetricsSchema)),
    variableImportanceMetrics: s.optional(s.lazy(() => variableImportanceMetricsSchema)),
  },
  { additionalProperties: s.json() },
);
