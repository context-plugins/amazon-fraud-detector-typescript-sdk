import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySchema, type Entity } from "./entity.js";
import { modelEndpointDataBlobSchema, type ModelEndpointDataBlob } from "./model-endpoint-data-blob.js";

export type GetEventPredictionRequest = {
  /** The detector ID. */
  detectorId: string;
  /** The detector version ID. */
  detectorVersionId?: string;
  /** The unique ID used to identify the event. */
  eventId: string;
  /** The event type associated with the detector specified for the prediction. */
  eventTypeName: string;
  /**
   * The entity type (associated with the detector's event type) and specific entity ID representing
   * who performed the event. If an entity id is not available, use "UNKNOWN."
   */
  entities: Entity[];
  /**
   * Timestamp that defines when the event under evaluation occurred. The timestamp must be
   * specified using ISO 8601 standard in UTC.
   */
  eventTimestamp: string;
  /**
   * Names of the event type's variables you defined in Amazon Fraud Detector to represent data
   * elements and their corresponding values for the event you are sending for evaluation. You must
   * provide at least one eventVariable To ensure most accurate fraud prediction and to simplify
   * your data preparation, Amazon Fraud Detector will replace all missing variables or values as
   * follows: For Amazon Fraud Detector trained models: If a null value is provided explicitly for a
   * variable or if a variable is missing, model will replace the null value or the missing variable
   * (no variable name in the eventVariabl
   */
  eventVariables: Record<string, string>;
  /** The Amazon SageMaker model endpoint input data blobs. */
  externalModelEndpointDataBlobs?: Record<string, ModelEndpointDataBlob>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventPredictionRequestSchema: Schema<GetEventPredictionRequest> =
  s.object<GetEventPredictionRequest>(
    {
      detectorId: s.string(),
      detectorVersionId: s.optional(s.string()),
      eventId: s.string(),
      eventTypeName: s.string(),
      entities: s.array(s.lazy(() => entitySchema)),
      eventTimestamp: s.string(),
      eventVariables: s.record(s.string(), s.string()),
      externalModelEndpointDataBlobs: s.optional(
        s.record(
          s.string(),
          s.lazy(() => modelEndpointDataBlobSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
