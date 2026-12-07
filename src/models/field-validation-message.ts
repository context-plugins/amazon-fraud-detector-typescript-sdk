import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldValidationMessage = {
  /** The field name. */
  fieldName?: string;
  /** The message ID. */
  identifier?: string;
  /** The message title. */
  title?: string;
  /** The message content. */
  content?: string;
  /** The message type. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValidationMessageSchema: Schema<FieldValidationMessage> = s.object<FieldValidationMessage>(
  {
    fieldName: s.optional(s.string()),
    identifier: s.optional(s.string()),
    title: s.optional(s.string()),
    content: s.optional(s.string()),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
