import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logOddsMetricSchema, type LogOddsMetric } from "./log-odds-metric.js";

export type VariableImportanceMetrics = {
  /** List of variable metrics. */
  logOddsMetrics?: LogOddsMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variableImportanceMetricsSchema: Schema<VariableImportanceMetrics> =
  s.object<VariableImportanceMetrics>(
    {
      logOddsMetrics: s.optional(s.array(s.lazy(() => logOddsMetricSchema))),
    },
    { additionalProperties: s.json() },
  );
