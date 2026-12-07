import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The update mode (type). Use APPEND if you are adding elements to the list. Use REPLACE if you
 * replacing existing elements in the list. Use REMOVE if you are removing elements from the list.
 */
export const UpdateMode = {
  Replace: "REPLACE",
  Append: "APPEND",
  Remove: "REMOVE",
} as const;
export type UpdateMode = (typeof UpdateMode)[keyof typeof UpdateMode] | (string & {});

export const updateModeSchema: EnumSchema<UpdateMode> = s.enumOf<UpdateMode>(UpdateMode);
