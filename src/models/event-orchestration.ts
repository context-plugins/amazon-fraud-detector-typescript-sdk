import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventOrchestration = {
  /** Specifies if event orchestration is enabled through Amazon EventBridge. */
  eventBridgeEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventOrchestrationSchema: Schema<EventOrchestration> = s.object<EventOrchestration>(
  {
    eventBridgeEnabled: s.boolean(),
  },
  { additionalProperties: s.json() },
);
