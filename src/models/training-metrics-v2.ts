import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { atiTrainingMetricsValueSchema, type AtiTrainingMetricsValue } from "./ati-training-metrics-value.js";
import { ofiTrainingMetricsValueSchema, type OfiTrainingMetricsValue } from "./ofi-training-metrics-value.js";
import { tfiTrainingMetricsValueSchema, type TfiTrainingMetricsValue } from "./tfi-training-metrics-value.js";

export type TrainingMetricsV2 = {
  ofi?: OfiTrainingMetricsValue;
  tfi?: TfiTrainingMetricsValue;
  ati?: AtiTrainingMetricsValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingMetricsV2Schema: Schema<TrainingMetricsV2> = s.object<TrainingMetricsV2>(
  {
    ofi: s.optional(s.lazy(() => ofiTrainingMetricsValueSchema)),
    tfi: s.optional(s.lazy(() => tfiTrainingMetricsValueSchema)),
    ati: s.optional(s.lazy(() => atiTrainingMetricsValueSchema)),
  },
  { additionalProperties: s.json() },
);
