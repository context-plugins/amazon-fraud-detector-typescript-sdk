import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateVariableErrorSchema,
  type BatchCreateVariableError,
} from "./batch-create-variable-error.js";

export type BatchCreateVariableResult = {
  /** Provides the errors for the BatchCreateVariable request. */
  errors?: BatchCreateVariableError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateVariableResultSchema: Schema<BatchCreateVariableResult> =
  s.object<BatchCreateVariableResult>(
    {
      errors: s.optional(s.array(s.lazy(() => batchCreateVariableErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
