import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventIngestionPutEventTypeRequestSchema,
  type EventIngestionPutEventTypeRequest,
} from "./event-ingestion-put-event-type-request.js";
import { eventOrchestrationSchema, type EventOrchestration } from "./event-orchestration.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutEventTypeRequest = {
  /** The name. */
  name: string;
  /** The description of the event type. */
  description?: string;
  /** The event type variables. */
  eventVariables: string[];
  /** The event type labels. */
  labels?: string[];
  /** The entity type for the event type. Example entity types: customer, merchant, account. */
  entityTypes: string[];
  /** Specifies if ingestion is enabled or disabled. */
  eventIngestion?: EventIngestionPutEventTypeRequest;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  eventOrchestration?: EventOrchestration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventTypeRequestSchema: Schema<PutEventTypeRequest> = s.object<PutEventTypeRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    eventVariables: s.array(s.string()),
    labels: s.optional(s.array(s.string())),
    entityTypes: s.array(s.string()),
    eventIngestion: s.optional(s.lazy(() => eventIngestionPutEventTypeRequestSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    eventOrchestration: s.optional(s.lazy(() => eventOrchestrationSchema)),
  },
  { additionalProperties: s.json() },
);
