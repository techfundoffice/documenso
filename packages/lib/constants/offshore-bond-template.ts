import { FieldType } from '@documenso/prisma/client';

import {
  FIELD_DATE_META_DEFAULT_VALUES,
  FIELD_NAME_META_DEFAULT_VALUES,
  FIELD_SIGNATURE_META_DEFAULT_VALUES,
  FIELD_TEXT_META_DEFAULT_VALUES,
  type TFieldMetaNotOptionalSchema,
} from '../types/field-meta';

export const OFFSHORE_INVESTOR_EMAIL = 'investor@example.com';
export const OFFSHORE_COMPANY_EMAIL = 'company.signatory@example.com';
const INVESTOR_EMAIL = OFFSHORE_INVESTOR_EMAIL;
const COMPANY_EMAIL = OFFSHORE_COMPANY_EMAIL;

const textMeta = (label: string, placeholder: string): TFieldMetaNotOptionalSchema => ({
  ...FIELD_TEXT_META_DEFAULT_VALUES,
  label,
  placeholder,
  required: true,
});

// Percentages of the page measured from the printed boxes in assets/offshore-perpetual-bond-subscription-agreement.pdf.
export const offshoreTemplateFields: Array<{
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
    recipientEmail: INVESTOR_EMAIL,
    type: FieldType.TEXT,
    page: 5,
    positionX: 8.8235,
    positionY: 42.9293,
    width: 82.3529,
    height: 6.5657,
    fieldMeta: textMeta('Approved Country from Schedule A & Full Foreign Address', 'Country and full foreign address'),
  },
  {
    recipientEmail: INVESTOR_EMAIL,
    type: FieldType.NAME,
    page: 5,
    positionX: 8.8235,
    positionY: 54.2929,
    width: 52.2876,
    height: 4.5455,
    fieldMeta: FIELD_NAME_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: INVESTOR_EMAIL,
    type: FieldType.DATE,
    page: 5,
    positionX: 64.0523,
    positionY: 54.2929,
    width: 27.1242,
    height: 4.5455,
    fieldMeta: FIELD_DATE_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: INVESTOR_EMAIL,
    type: FieldType.SIGNATURE,
    page: 5,
    positionX: 8.8235,
    positionY: 63.7626,
    width: 82.3529,
    height: 8.0808,
    fieldMeta: FIELD_SIGNATURE_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.TEXT,
    page: 6,
    positionX: 8.8235,
    positionY: 26.5152,
    width: 82.3529,
    height: 4.798,
    fieldMeta: textMeta('Company Name', 'Legal company name'),
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.NAME,
    page: 6,
    positionX: 8.8235,
    positionY: 36.6162,
    width: 52.2876,
    height: 4.798,
    fieldMeta: FIELD_NAME_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.TEXT,
    page: 6,
    positionX: 64.0523,
    positionY: 36.6162,
    width: 27.1242,
    height: 4.798,
    fieldMeta: textMeta('Officer Title', 'Authorized officer title'),
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.SIGNATURE,
    page: 6,
    positionX: 8.8235,
    positionY: 46.7172,
    width: 52.2876,
    height: 8.0808,
    fieldMeta: FIELD_SIGNATURE_META_DEFAULT_VALUES,
  },
  {
    recipientEmail: COMPANY_EMAIL,
    type: FieldType.DATE,
    page: 6,
    positionX: 64.0523,
    positionY: 46.7172,
    width: 27.1242,
    height: 4.798,
    fieldMeta: FIELD_DATE_META_DEFAULT_VALUES,
  },
];
