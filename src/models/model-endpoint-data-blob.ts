import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelEndpointDataBlob = {
  /** The byte buffer of the Amazon SageMaker model endpoint input data blob. */
  byteBuffer?: string;
  /** The content type of the Amazon SageMaker model endpoint input data blob. */
  contentType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelEndpointDataBlobSchema: Schema<ModelEndpointDataBlob> = s.object<ModelEndpointDataBlob>(
  {
    byteBuffer: s.optional(s.string()),
    contentType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
