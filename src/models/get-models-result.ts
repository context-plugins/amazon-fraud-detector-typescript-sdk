import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelSchema, type Model } from "./model.js";

export type GetModelsResult = {
  /** The next page token to be used in subsequent requests. */
  nextToken?: string;
  /** The array of models. */
  models?: Model[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelsResultSchema: Schema<GetModelsResult> = s.object<GetModelsResult>(
  {
    nextToken: s.optional(s.string()),
    models: s.optional(s.array(s.lazy(() => modelSchema))),
  },
  { additionalProperties: s.json() },
);
