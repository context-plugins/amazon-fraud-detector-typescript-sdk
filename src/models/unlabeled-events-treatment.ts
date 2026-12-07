import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take for unlabeled events. Use IGNORE if you want the unlabeled events to be
 * ignored. This is recommended when the majority of the events in the dataset are labeled. Use
 * FRAUD if you want to categorize all unlabeled events as “Fraud”. This is recommended when most of
 * the events in your dataset are fraudulent. Use LEGIT if you want to categorize all unlabeled
 * events as “Legit”. This is recommended when most of the events in your dataset are legitimate.
 * Use AUTO if you want Amazon Fraud Detector to decide how to use the unlabeled data. This is
 * recommended when there is significant
 */
export const UnlabeledEventsTreatment = {
  Ignore: "IGNORE",
  Fraud: "FRAUD",
  Legit: "LEGIT",
  Auto: "AUTO",
} as const;
export type UnlabeledEventsTreatment =
  | (typeof UnlabeledEventsTreatment)[keyof typeof UnlabeledEventsTreatment]
  | (string & {});

export const unlabeledEventsTreatmentSchema: EnumSchema<UnlabeledEventsTreatment> =
  s.enumOf<UnlabeledEventsTreatment>(UnlabeledEventsTreatment);
