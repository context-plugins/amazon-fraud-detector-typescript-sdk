import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the model. */
export const ModelSource = {
  Sagemaker: "SAGEMAKER",
} as const;
export type ModelSource = (typeof ModelSource)[keyof typeof ModelSource] | (string & {});

export const modelSourceSchema: EnumSchema<ModelSource> = s.enumOf<ModelSource>(ModelSource);
