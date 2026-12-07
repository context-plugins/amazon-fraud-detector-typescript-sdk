import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileValidationMessage = {
  /** The message title. */
  title?: string;
  /** The message content. */
  content?: string;
  /** The message type. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileValidationMessageSchema: Schema<FileValidationMessage> = s.object<FileValidationMessage>(
  {
    title: s.optional(s.string()),
    content: s.optional(s.string()),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
