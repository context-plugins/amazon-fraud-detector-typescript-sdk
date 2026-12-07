import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import { dataTypeSchema, type DataType } from "./data-type.js";

export type Variable = {
  /** The name of the variable. */
  name?: string;
  /** The data type of the variable. For more information see Variable types. */
  dataType?: DataType;
  /** The data source of the variable. */
  dataSource?: DataSource;
  /** The default value of the variable. */
  defaultValue?: string;
  /** The description of the variable. */
  description?: string;
  /**
   * The variable type of the variable. Valid Values: AUTH_CODE | AVS | BILLING_ADDRESS_L1 |
   * BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE |
   * BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS |
   * FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE |
   * PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 |
   * SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE |
   * SHIPPING_ZIP | USERAGENT
   */
  variableType?: string;
  /** The time when variable was last updated. */
  lastUpdatedTime?: string;
  /** The time when the variable was created. */
  createdTime?: string;
  /** The ARN of the variable. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variableSchema: Schema<Variable> = s.object<Variable>(
  {
    name: s.optional(s.string()),
    dataType: s.optional(s.lazy(() => dataTypeSchema)),
    dataSource: s.optional(s.lazy(() => dataSourceSchema)),
    defaultValue: s.optional(s.string()),
    description: s.optional(s.string()),
    variableType: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    createdTime: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
