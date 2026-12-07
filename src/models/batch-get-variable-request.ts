import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetVariableRequest = {
  /** The list of variable names to get. */
  names: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetVariableRequestSchema: Schema<BatchGetVariableRequest> =
  s.object<BatchGetVariableRequest>(
    {
      names: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
