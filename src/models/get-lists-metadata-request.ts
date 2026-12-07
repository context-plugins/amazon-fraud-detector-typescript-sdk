import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetListsMetadataRequest = {
  /** The name of the list. */
  name?: string;
  /** The next token for the subsequent request. */
  nextToken?: string;
  /** The maximum number of objects to return for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getListsMetadataRequestSchema: Schema<GetListsMetadataRequest> =
  s.object<GetListsMetadataRequest>(
    {
      name: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
