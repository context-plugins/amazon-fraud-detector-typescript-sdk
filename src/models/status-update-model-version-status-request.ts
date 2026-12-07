import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The model version status. */
export const StatusUpdateModelVersionStatusRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  TrainingCancelled: "TRAINING_CANCELLED",
} as const;
export type StatusUpdateModelVersionStatusRequest =
  | (typeof StatusUpdateModelVersionStatusRequest)[keyof typeof StatusUpdateModelVersionStatusRequest]
  | (string & {});

export const statusUpdateModelVersionStatusRequestSchema: EnumSchema<StatusUpdateModelVersionStatusRequest> =
  s.enumOf<StatusUpdateModelVersionStatusRequest>(StatusUpdateModelVersionStatusRequest);
