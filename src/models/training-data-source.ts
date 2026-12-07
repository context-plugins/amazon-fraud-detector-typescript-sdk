import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The training data source location in Amazon S3. */
export const TrainingDataSource = {
  ExternalEvents: "EXTERNAL_EVENTS",
  IngestedEvents: "INGESTED_EVENTS",
} as const;
export type TrainingDataSource = (typeof TrainingDataSource)[keyof typeof TrainingDataSource] | (string & {});

export const trainingDataSourceSchema: EnumSchema<TrainingDataSource> =
  s.enumOf<TrainingDataSource>(TrainingDataSource);
