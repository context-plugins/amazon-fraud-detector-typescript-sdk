import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the model output configuration. */
export const FormatModelOutputConfiguration = {
  TextCsv: "TEXT_CSV",
  ApplicationJsonlines: "APPLICATION_JSONLINES",
} as const;
export type FormatModelOutputConfiguration =
  | (typeof FormatModelOutputConfiguration)[keyof typeof FormatModelOutputConfiguration]
  | (string & {});

export const formatModelOutputConfigurationSchema: EnumSchema<FormatModelOutputConfiguration> =
  s.enumOf<FormatModelOutputConfiguration>(FormatModelOutputConfiguration);
