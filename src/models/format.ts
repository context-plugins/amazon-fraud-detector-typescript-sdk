import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the model input configuration. The format differs depending on if it is passed
 * through to SageMaker or constructed by Amazon Fraud Detector.
 */
export const Format = {
  TextCsv: "TEXT_CSV",
  ApplicationJson: "APPLICATION_JSON",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
