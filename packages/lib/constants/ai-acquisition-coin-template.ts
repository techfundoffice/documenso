import { FieldType } from '@documenso/prisma/client';

import {
  FIELD_DATE_META_DEFAULT_VALUES,
  FIELD_NAME_META_DEFAULT_VALUES,
  FIELD_SIGNATURE_META_DEFAULT_VALUES,
  FIELD_TEXT_META_DEFAULT_VALUES,
  type TFieldMetaNotOptionalSchema,
} from '../types/field-meta';

export const AIAC_PURCHASER_EMAIL = 'purchaser@example.com';
export const AIAC_COMPANY_EMAIL = 'company.signatory@example.com';
const PURCHASER_EMAIL = AIAC_PURCHASER_EMAIL;
const COMPANY_EMAIL = AIAC_COMPANY_EMAIL;

const textMeta = (label: string, placeholder: string): TFieldMetaNotOptionalSchema => ({
  ...FIELD_TEXT_META_DEFAULT_VALUES,
  label,
  placeholder,
  required: true,
});

// Percentages of the page measured from the printed boxes in assets/ai-acquisition-coin-subscription-agreement.pdf.
// Page 4 is the Purchaser execution page; page 5 is the Company execution page.
export const aiacTemplateFields: Array<{
  recipientEmail: string;
  type: FieldType;
  page: number;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  fieldMeta: TFieldMetaNotOptionalSchema;
}> = [
  {
    recipientEmail: PURCHASER_EMAIL,
    type: FieldType.TEXT,
    page: 4,
    positionX: 8.8235,
    positionY: 23.9899,
    width: 82.3529,
    height: 5.8081,
    fieldMeta: textMeta('Approved Jurisdiction from Schedule A and full address', 'Country and full address'),
  },
  {
    recipientEmail: PURCHASER_EMAIL,
    type: FieldType.TEXT,
    page: 4,
    positionX: 8.8235,
    positionY: 34.3434,
    width: 82.3529,
    height: 3.5354,
    fieldMeta: textMeta('Approved Solana wallet address', 'Solana wallet address'),
  },
  {
    recipientEmail: PURCHASER_EMAIL,
    type: FieldType.NAME,
    page: 4,
    positionX: 8.8235,
    positionY: 42.4242,
    width: 51.0588,
    height: 3.7879,
    fieldMeta: FIELD_NAME_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: PURCHASER_EMAIL,
    type: FieldType.DATE,
    page: 4,
    positionX: 61.8431,
    positionY: 42.4242,
    width: 29.3333,
    height: 3.7879,
    fieldMeta: FIELD_DATE_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: PURCHASER_EMAIL,
    type: FieldType.SIGNATURE,
    page: 4,
    positionX: 8.8235,
    positionY: 50.7576,
    width: 82.3529,
    height: 7.5758,
    fieldMeta: FIELD_SIGNATURE_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.TEXT,
    page: 5,
    positionX: 8.8235,
    positionY: 23.9899,
    width: 82.3529,
    height: 3.7879,
    fieldMeta: textMeta('Company Name', 'Cloud Computer AI Inc.'),
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.NAME,
    page: 5,
    positionX: 8.8235,
    positionY: 32.3232,
    width: 51.0588,
    height: 3.7879,
    fieldMeta: FIELD_NAME_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.TEXT,
    page: 5,
    positionX: 61.8431,
    positionY: 32.3232,
    width: 29.3333,
    height: 3.7879,
    fieldMeta: { ...textMeta('Officer Title', 'Chief Executive Officer'), text: 'Chief Executive Officer' },
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.SIGNATURE,
    page: 5,
    positionX: 8.8235,
    positionY: 40.6566,
    width: 51.0588,
    height: 7.5758,
    fieldMeta: FIELD_SIGNATURE_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.DATE,
    page: 5,
    positionX: 61.8431,
    positionY: 40.6566,
    width: 29.3333,
    height: 3.7879,
    fieldMeta: FIELD_DATE_META_DEFAULT_VALUES,
  },
];
