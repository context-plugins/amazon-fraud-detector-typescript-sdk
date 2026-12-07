import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelSchemaSchema, type LabelSchema } from "./label-schema.js";

export type TrainingDataSchema = {
  /** The training data schema variables. */
  modelVariables: string[];
  labelSchema?: LabelSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingDataSchemaSchema: Schema<TrainingDataSchema> = s.object<TrainingDataSchema>(
  {
    modelVariables: s.array(s.string()),
    labelSchema: s.optional(s.lazy(() => labelSchemaSchema)),
  },
  { additionalProperties: s.json() },
);
