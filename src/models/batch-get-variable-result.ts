import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetVariableErrorSchema, type BatchGetVariableError } from "./batch-get-variable-error.js";
import { variableSchema, type Variable } from "./variable.js";

export type BatchGetVariableResult = {
  /** The returned variables. */
  variables?: Variable[];
  /** The errors from the request. */
  errors?: BatchGetVariableError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetVariableResultSchema: Schema<BatchGetVariableResult> = s.object<BatchGetVariableResult>(
  {
    variables: s.optional(s.array(s.lazy(() => variableSchema))),
    errors: s.optional(s.array(s.lazy(() => batchGetVariableErrorSchema))),
  },
  { additionalProperties: s.json() },
);
