import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLabelRequest = {
  /** The name of the label to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLabelRequestSchema: Schema<DeleteLabelRequest> = s.object<DeleteLabelRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
