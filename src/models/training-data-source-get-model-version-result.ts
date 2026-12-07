import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The training data source. */
export const TrainingDataSourceGetModelVersionResult = {
  ExternalEvents: "EXTERNAL_EVENTS",
  IngestedEvents: "INGESTED_EVENTS",
} as const;
export type TrainingDataSourceGetModelVersionResult =
  | (typeof TrainingDataSourceGetModelVersionResult)[keyof typeof TrainingDataSourceGetModelVersionResult]
  | (string & {});

export const trainingDataSourceGetModelVersionResultSchema: EnumSchema<TrainingDataSourceGetModelVersionResult> =
  s.enumOf<TrainingDataSourceGetModelVersionResult>(TrainingDataSourceGetModelVersionResult);
