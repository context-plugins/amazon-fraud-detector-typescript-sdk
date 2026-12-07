import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VariableEntry = {
  /** The name of the variable. */
  name?: string;
  /** The data type of the variable. */
  dataType?: string;
  /** The data source of the variable. */
  dataSource?: string;
  /** The default value of the variable. */
  defaultValue?: string;
  /** The description of the variable. */
  description?: string;
  /**
   * The type of the variable. For more information see Variable types. Valid Values: AUTH_CODE |
   * AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME |
   * BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE |
   * EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID |
   * PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 |
   * SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE |
   * SHIPPING_STATE | SHIPPING_ZIP | USERAGENT
   */
  variableType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variableEntrySchema: Schema<VariableEntry> = s.object<VariableEntry>(
  {
    name: s.optional(s.string()),
    dataType: s.optional(s.string()),
    dataSource: s.optional(s.string()),
    defaultValue: s.optional(s.string()),
    description: s.optional(s.string()),
    variableType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
