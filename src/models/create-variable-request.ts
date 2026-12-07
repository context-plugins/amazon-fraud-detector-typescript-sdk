import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceCreateVariableRequestSchema,
  type DataSourceCreateVariableRequest,
} from "./data-source-create-variable-request.js";
import {
  dataTypeCreateVariableRequestSchema,
  type DataTypeCreateVariableRequest,
} from "./data-type-create-variable-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateVariableRequest = {
  /** The name of the variable. */
  name: string;
  /** The data type of the variable. */
  dataType: DataTypeCreateVariableRequest;
  /** The source of the data. */
  dataSource: DataSourceCreateVariableRequest;
  /** The default value for the variable when no value is received. */
  defaultValue: string;
  /** The description. */
  description?: string;
  /**
   * The variable type. For more information see Variable types. Valid Values: AUTH_CODE | AVS |
   * BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME |
   * BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE |
   * EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID |
   * PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 |
   * SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE |
   * SHIPPING_STATE | SHIPPING_ZIP | USERAGENT
   */
  variableType?: string;
  /** A collection of key and value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVariableRequestSchema: Schema<CreateVariableRequest> = s.object<CreateVariableRequest>(
  {
    name: s.string(),
    dataType: dataTypeCreateVariableRequestSchema,
    dataSource: dataSourceCreateVariableRequestSchema,
    defaultValue: s.string(),
    description: s.optional(s.string()),
    variableType: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
