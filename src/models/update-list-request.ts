import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateModeSchema, type UpdateMode } from "./update-mode.js";

export type UpdateListRequest = {
  /** The name of the list to update. */
  name: string;
  /**
   * One or more list elements to add or replace. If you are providing the elements, make sure to
   * specify the updateMode to use. If you are deleting all elements from the list, use REPLACE for
   * the updateMode and provide an empty list (0 elements).
   */
  elements?: string[];
  /** The new description. */
  description?: string;
  /**
   * The update mode (type). Use APPEND if you are adding elements to the list. Use REPLACE if you
   * replacing existing elements in the list. Use REMOVE if you are removing elements from the list.
   */
  updateMode?: UpdateMode;
  /**
   * The variable type you want to assign to the list. You cannot update a variable type of a list
   * that already has a variable type assigned to it. You can assign a variable type to a list only
   * if the list does not already have a variable type.
   */
  variableType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateListRequestSchema: Schema<UpdateListRequest> = s.object<UpdateListRequest>(
  {
    name: s.string(),
    elements: s.optional(s.array(s.string())),
    description: s.optional(s.string()),
    updateMode: s.optional(s.lazy(() => updateModeSchema)),
    variableType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
