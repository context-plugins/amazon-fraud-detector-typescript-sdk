import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the batch import job. */
export const Status = {
  InProgressInitializing: "IN_PROGRESS_INITIALIZING",
  InProgress: "IN_PROGRESS",
  CancelInProgress: "CANCEL_IN_PROGRESS",
  Canceled: "CANCELED",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
