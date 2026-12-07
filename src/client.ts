import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { BatchImportJob } from "./resources/batch-import-job.js";
import { BatchPredictionJob } from "./resources/batch-prediction-job.js";
import { DetectorVersion } from "./resources/detector-version.js";
import { Detectors } from "./resources/detectors.js";
import { EntityTypeApi } from "./resources/entity-type-api.js";
import { EventApi } from "./resources/event-api.js";
import { EventTypes } from "./resources/event-types.js";
import { ExternalModelApi } from "./resources/external-model-api.js";
import { Labels } from "./resources/labels.js";
import { List } from "./resources/list.js";
import { ModelVersionApi } from "./resources/model-version-api.js";
import { Models } from "./resources/models.js";
import { Operations } from "./resources/operations.js";
import { OutcomeApi } from "./resources/outcome-api.js";
import { Predictions } from "./resources/predictions.js";
import { Rules } from "./resources/rules.js";
import { Tags } from "./resources/tags.js";
import { VariableApi } from "./resources/variable-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Fraud Detector. 4 operation(s).
 */
export class AmazonFraudDetectorClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #batchImportJob?: BatchImportJob;
  #batchPredictionJob?: BatchPredictionJob;
  #detectorVersion?: DetectorVersion;
  #detectors?: Detectors;
  #entityTypeApi?: EntityTypeApi;
  #eventApi?: EventApi;
  #eventTypes?: EventTypes;
  #externalModelApi?: ExternalModelApi;
  #labels?: Labels;
  #list?: List;
  #modelVersionApi?: ModelVersionApi;
  #models?: Models;
  #operations?: Operations;
  #outcomeApi?: OutcomeApi;
  #predictions?: Predictions;
  #rules?: Rules;
  #tags?: Tags;
  #variableApi?: VariableApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_FRAUD_DETECTOR_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonFraudDetectorClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get batchImportJob(): BatchImportJob {
    return (this.#batchImportJob ??= new BatchImportJob(this.#rawClient, this.#servers, this.#auth));
  }

  get batchPredictionJob(): BatchPredictionJob {
    return (this.#batchPredictionJob ??= new BatchPredictionJob(this.#rawClient, this.#servers, this.#auth));
  }

  get detectorVersion(): DetectorVersion {
    return (this.#detectorVersion ??= new DetectorVersion(this.#rawClient, this.#servers, this.#auth));
  }

  get detectors(): Detectors {
    return (this.#detectors ??= new Detectors(this.#rawClient, this.#servers, this.#auth));
  }

  get entityTypeApi(): EntityTypeApi {
    return (this.#entityTypeApi ??= new EntityTypeApi(this.#rawClient, this.#servers, this.#auth));
  }

  get eventApi(): EventApi {
    return (this.#eventApi ??= new EventApi(this.#rawClient, this.#servers, this.#auth));
  }

  get eventTypes(): EventTypes {
    return (this.#eventTypes ??= new EventTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get externalModelApi(): ExternalModelApi {
    return (this.#externalModelApi ??= new ExternalModelApi(this.#rawClient, this.#servers, this.#auth));
  }

  get labels(): Labels {
    return (this.#labels ??= new Labels(this.#rawClient, this.#servers, this.#auth));
  }

  get list(): List {
    return (this.#list ??= new List(this.#rawClient, this.#servers, this.#auth));
  }

  get modelVersionApi(): ModelVersionApi {
    return (this.#modelVersionApi ??= new ModelVersionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get models(): Models {
    return (this.#models ??= new Models(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get outcomeApi(): OutcomeApi {
    return (this.#outcomeApi ??= new OutcomeApi(this.#rawClient, this.#servers, this.#auth));
  }

  get predictions(): Predictions {
    return (this.#predictions ??= new Predictions(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get variableApi(): VariableApi {
    return (this.#variableApi ??= new VariableApi(this.#rawClient, this.#servers, this.#auth));
  }
}
