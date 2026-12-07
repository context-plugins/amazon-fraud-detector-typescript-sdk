import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldValidationMessageSchema, type FieldValidationMessage } from "./field-validation-message.js";
import { fileValidationMessageSchema, type FileValidationMessage } from "./file-validation-message.js";

export type DataValidationMetrics = {
  /** The file-specific model training data validation messages. */
  fileLevelMessages?: FileValidationMessage[];
  /** The field-specific model training validation messages. */
  fieldLevelMessages?: FieldValidationMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataValidationMetricsSchema: Schema<DataValidationMetrics> = s.object<DataValidationMetrics>(
  {
    fileLevelMessages: s.optional(s.array(s.lazy(() => fileValidationMessageSchema))),
    fieldLevelMessages: s.optional(s.array(s.lazy(() => fieldValidationMessageSchema))),
  },
  { additionalProperties: s.json() },
);
