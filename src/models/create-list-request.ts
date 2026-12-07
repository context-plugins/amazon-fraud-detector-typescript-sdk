import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateListRequest = {
  /** The name of the list. */
  name: string;
  /**
   * The names of the elements, if providing. You can also create an empty list and add elements
   * later using the UpdateList API.
   */
  elements?: string[];
  /**
   * The variable type of the list. You can only assign the variable type with String data type. For
   * more information, see Variable types.
   */
  variableType?: string;
  /** The description of the list. */
  description?: string;
  /** A collection of the key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createListRequestSchema: Schema<CreateListRequest> = s.object<CreateListRequest>(
  {
    name: s.string(),
    elements: s.optional(s.array(s.string())),
    variableType: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
