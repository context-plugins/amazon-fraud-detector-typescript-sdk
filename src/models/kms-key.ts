import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsKey = {
  /** The encryption key ARN. */
  kmsEncryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsKeySchema: Schema<KmsKey> = s.object<KmsKey>(
  {
    kmsEncryptionKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
