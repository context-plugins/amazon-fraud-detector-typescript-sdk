import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detectorSchema, type Detector } from "./detector.js";

export type GetDetectorsResult = {
  /** The detectors. */
  detectors?: Detector[];
  /** The next page token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDetectorsResultSchema: Schema<GetDetectorsResult> = s.object<GetDetectorsResult>(
  {
    detectors: s.optional(s.array(s.lazy(() => detectorSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
