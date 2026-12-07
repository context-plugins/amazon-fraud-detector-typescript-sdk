import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteExternalModelRequest = {
  /** The endpoint of the Amazon Sagemaker model to delete. */
  modelEndpoint: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteExternalModelRequestSchema: Schema<DeleteExternalModelRequest> =
  s.object<DeleteExternalModelRequest>(
    {
      modelEndpoint: s.string(),
    },
    { additionalProperties: s.json() },
  );
