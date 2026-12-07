import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalModelSchema, type ExternalModel } from "./external-model.js";

export type GetExternalModelsResult = {
  /** Gets the Amazon SageMaker models. */
  externalModels?: ExternalModel[];
  /** The next page token to be used in subsequent requests. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExternalModelsResultSchema: Schema<GetExternalModelsResult> =
  s.object<GetExternalModelsResult>(
    {
      externalModels: s.optional(s.array(s.lazy(() => externalModelSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
