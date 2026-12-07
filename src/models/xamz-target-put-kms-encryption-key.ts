import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutKmsEncryptionKey = {
  AwsHawksNestServiceFacadePutKmsEncryptionKey: "AWSHawksNestServiceFacade.PutKMSEncryptionKey",
} as const;
export type XAmzTargetPutKmsEncryptionKey =
  | (typeof XAmzTargetPutKmsEncryptionKey)[keyof typeof XAmzTargetPutKmsEncryptionKey]
  | (string & {});

export const xAmzTargetPutKmsEncryptionKeySchema: EnumSchema<XAmzTargetPutKmsEncryptionKey> =
  s.enumOf<XAmzTargetPutKmsEncryptionKey>(XAmzTargetPutKmsEncryptionKey);
