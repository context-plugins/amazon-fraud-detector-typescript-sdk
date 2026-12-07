import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The deletion status. */
export const EventsDeletionStatus = {
  InProgressInitializing: "IN_PROGRESS_INITIALIZING",
  InProgress: "IN_PROGRESS",
  CancelInProgress: "CANCEL_IN_PROGRESS",
  Canceled: "CANCELED",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type EventsDeletionStatus =
  | (typeof EventsDeletionStatus)[keyof typeof EventsDeletionStatus]
  | (string & {});

export const eventsDeletionStatusSchema: EnumSchema<EventsDeletionStatus> =
  s.enumOf<EventsDeletionStatus>(EventsDeletionStatus);
