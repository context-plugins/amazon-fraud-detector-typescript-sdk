import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unlabeledEventsTreatmentSchema,
  type UnlabeledEventsTreatment,
} from "./unlabeled-events-treatment.js";

export type LabelSchema = {
  /**
   * The label mapper maps the Amazon Fraud Detector supported model classification labels (FRAUD,
   * LEGIT) to the appropriate event type labels. For example, if "FRAUD" and "LEGIT" are Amazon
   * Fraud Detector supported labels, this mapper could be: {"FRAUD" => ["0"], "LEGIT" => ["1"]} or
   * {"FRAUD" => ["false"], "LEGIT" => ["true"]} or {"FRAUD" => ["fraud", "abuse"], "LEGIT" =>
   * ["legit", "safe"]}. The value part of the mapper is a list, because you may have multiple label
   * variants from your event type for a single Amazon Fraud Detector label.
   */
  labelMapper?: Record<string, unknown>;
  /**
   * The action to take for unlabeled events. Use IGNORE if you want the unlabeled events to be
   * ignored. This is recommended when the majority of the events in the dataset are labeled. Use
   * FRAUD if you want to categorize all unlabeled events as “Fraud”. This is recommended when most
   * of the events in your dataset are fraudulent. Use LEGIT if you want to categorize all unlabeled
   * events as “Legit”. This is recommended when most of the events in your dataset are legitimate.
   * Use AUTO if you want Amazon Fraud Detector to decide how to use the unlabeled data. This is
   * recommended when there is significant
   */
  unlabeledEventsTreatment?: UnlabeledEventsTreatment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const labelSchemaSchema: Schema<LabelSchema> = s.object<LabelSchema>(
  {
    labelMapper: s.optional(s.record(s.string(), s.unknown())),
    unlabeledEventsTreatment: s.optional(s.lazy(() => unlabeledEventsTreatmentSchema)),
  },
  { additionalProperties: s.json() },
);
