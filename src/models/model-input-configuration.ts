import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type ModelInputConfiguration = {
  /** The event type name. */
  eventTypeName?: string;
  /**
   * The format of the model input configuration. The format differs depending on if it is passed
   * through to SageMaker or constructed by Amazon Fraud Detector.
   */
  format?: Format;
  /** The event variables. */
  useEventVariables: boolean;
  /**
   * Template for constructing the JSON input-data sent to SageMaker. At event-evaluation, the
   * placeholders for variable names in the template will be replaced with the variable values
   * before being sent to SageMaker.
   */
  jsonInputTemplate?: string;
  /**
   * Template for constructing the CSV input-data sent to SageMaker. At event-evaluation, the
   * placeholders for variable-names in the template will be replaced with the variable values
   * before being sent to SageMaker.
   */
  csvInputTemplate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInputConfigurationSchema: Schema<ModelInputConfiguration> =
  s.object<ModelInputConfiguration>(
    {
      eventTypeName: s.optional(s.string()),
      format: s.optional(s.lazy(() => formatSchema)),
      useEventVariables: s.boolean(),
      jsonInputTemplate: s.optional(s.string()),
      csvInputTemplate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
