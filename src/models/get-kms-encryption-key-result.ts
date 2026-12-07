import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsKeySchema, type KmsKey } from "./kms-key.js";

export type GetKmsEncryptionKeyResult = {
  kmsKey?: KmsKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKmsEncryptionKeyResultSchema: Schema<GetKmsEncryptionKeyResult> =
  s.object<GetKmsEncryptionKeyResult>(
    {
      kmsKey: s.optional(s.lazy(() => kmsKeySchema)),
    },
    { additionalProperties: s.json() },
  );
