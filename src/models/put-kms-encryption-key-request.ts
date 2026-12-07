import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutKmsEncryptionKeyRequest = {
  /**
   * The KMS encryption key ARN. The KMS key must be single-Region key. Amazon Fraud Detector does
   * not support multi-Region KMS key.
   */
  kmsEncryptionKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putKmsEncryptionKeyRequestSchema: Schema<PutKmsEncryptionKeyRequest> =
  s.object<PutKmsEncryptionKeyRequest>(
    {
      kmsEncryptionKeyArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
