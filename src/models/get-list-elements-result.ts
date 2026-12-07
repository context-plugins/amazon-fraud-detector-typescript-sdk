import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetListElementsResult = {
  /** The list elements. */
  elements?: string[];
  /** The next page token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getListElementsResultSchema: Schema<GetListElementsResult> = s.object<GetListElementsResult>(
  {
    elements: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
