import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregatedVariablesImportanceMetricsSchema,
  type AggregatedVariablesImportanceMetrics,
} from "./aggregated-variables-importance-metrics.js";
import { dataValidationMetricsSchema, type DataValidationMetrics } from "./data-validation-metrics.js";
import { trainingMetricsV2Schema, type TrainingMetricsV2 } from "./training-metrics-v2.js";
import {
  variableImportanceMetricsSchema,
  type VariableImportanceMetrics,
} from "./variable-importance-metrics.js";

export type TrainingResultV2 = {
  dataValidationMetrics?: DataValidationMetrics;
  trainingMetricsV2?: TrainingMetricsV2;
  variableImportanceMetrics?: VariableImportanceMetrics;
  aggregatedVariablesImportanceMetrics?: AggregatedVariablesImportanceMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingResultV2Schema: Schema<TrainingResultV2> = s.object<TrainingResultV2>(
  {
    dataValidationMetrics: s.optional(s.lazy(() => dataValidationMetricsSchema)),
    trainingMetricsV2: s.optional(s.lazy(() => trainingMetricsV2Schema)),
    variableImportanceMetrics: s.optional(s.lazy(() => variableImportanceMetricsSchema)),
    aggregatedVariablesImportanceMetrics: s.optional(
      s.lazy(() => aggregatedVariablesImportanceMetricsSchema),
    ),
  },
  { additionalProperties: s.json() },
);
