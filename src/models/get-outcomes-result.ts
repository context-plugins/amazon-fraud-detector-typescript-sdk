import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outcomeSchema, type Outcome } from "./outcome.js";

export type GetOutcomesResult = {
  /** The outcomes. */
  outcomes?: Outcome[];
  /** The next page token for subsequent requests. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutcomesResultSchema: Schema<GetOutcomesResult> = s.object<GetOutcomesResult>(
  {
    outcomes: s.optional(s.array(s.lazy(() => outcomeSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
