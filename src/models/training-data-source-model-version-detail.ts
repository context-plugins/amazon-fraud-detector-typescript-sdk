import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The model version training data source. */
export const TrainingDataSourceModelVersionDetail = {
  ExternalEvents: "EXTERNAL_EVENTS",
  IngestedEvents: "INGESTED_EVENTS",
} as const;
export type TrainingDataSourceModelVersionDetail =
  | (typeof TrainingDataSourceModelVersionDetail)[keyof typeof TrainingDataSourceModelVersionDetail]
  | (string & {});

export const trainingDataSourceModelVersionDetailSchema: EnumSchema<TrainingDataSourceModelVersionDetail> =
  s.enumOf<TrainingDataSourceModelVersionDetail>(TrainingDataSourceModelVersionDetail);
