import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutDetectorRequest = {
  /** The detector ID. */
  detectorId: string;
  /** The description of the detector. */
  description?: string;
  /** The name of the event type. */
  eventTypeName: string;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDetectorRequestSchema: Schema<PutDetectorRequest> = s.object<PutDetectorRequest>(
  {
    detectorId: s.string(),
    description: s.optional(s.string()),
    eventTypeName: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
