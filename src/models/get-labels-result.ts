import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelSchema, type Label } from "./label.js";

export type GetLabelsResult = {
  /** An array of labels. */
  labels?: Label[];
  /** The next page token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLabelsResultSchema: Schema<GetLabelsResult> = s.object<GetLabelsResult>(
  {
    labels: s.optional(s.array(s.lazy(() => labelSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
