import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetKmsEncryptionKey = {
  AwsHawksNestServiceFacadeGetKmsEncryptionKey: "AWSHawksNestServiceFacade.GetKMSEncryptionKey",
} as const;
export type XAmzTargetGetKmsEncryptionKey =
  | (typeof XAmzTargetGetKmsEncryptionKey)[keyof typeof XAmzTargetGetKmsEncryptionKey]
  | (string & {});

export const xAmzTargetGetKmsEncryptionKeySchema: EnumSchema<XAmzTargetGetKmsEncryptionKey> =
  s.enumOf<XAmzTargetGetKmsEncryptionKey>(XAmzTargetGetKmsEncryptionKey);
