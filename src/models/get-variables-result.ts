import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variableSchema, type Variable } from "./variable.js";

export type GetVariablesResult = {
  /** The names of the variables returned. */
  variables?: Variable[];
  /** The next page token to be used in subsequent requests. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVariablesResultSchema: Schema<GetVariablesResult> = s.object<GetVariablesResult>(
  {
    variables: s.optional(s.array(s.lazy(() => variableSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
