import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowDenyListSchema, type AllowDenyList } from "./allow-deny-list.js";

export type GetListsMetadataResult = {
  /** The metadata of the specified list or all lists under the account. */
  lists?: AllowDenyList[];
  /** The next page token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getListsMetadataResultSchema: Schema<GetListsMetadataResult> = s.object<GetListsMetadataResult>(
  {
    lists: s.optional(s.array(s.lazy(() => allowDenyListSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
