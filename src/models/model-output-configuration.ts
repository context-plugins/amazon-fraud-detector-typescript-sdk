import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatModelOutputConfigurationSchema,
  type FormatModelOutputConfiguration,
} from "./format-model-output-configuration.js";

export type ModelOutputConfiguration = {
  /** The format of the model output configuration. */
  format: FormatModelOutputConfiguration;
  /** A map of JSON keys in response from SageMaker to the Amazon Fraud Detector variables. */
  jsonKeyToVariableMap?: Record<string, string>;
  /** A map of CSV index values in the SageMaker response to the Amazon Fraud Detector variables. */
  csvIndexToVariableMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelOutputConfigurationSchema: Schema<ModelOutputConfiguration> =
  s.object<ModelOutputConfiguration>(
    {
      format: formatModelOutputConfigurationSchema,
      jsonKeyToVariableMap: s.optional(s.record(s.string(), s.string())),
      csvIndexToVariableMap: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
