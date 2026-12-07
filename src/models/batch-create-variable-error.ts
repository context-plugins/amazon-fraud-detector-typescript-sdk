import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchCreateVariableError = {
  /** The name. */
  name?: string;
  /** The error code. */
  code?: number;
  /** The error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateVariableErrorSchema: Schema<BatchCreateVariableError> =
  s.object<BatchCreateVariableError>(
    {
      name: s.optional(s.string()),
      code: s.optional(s.int()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
