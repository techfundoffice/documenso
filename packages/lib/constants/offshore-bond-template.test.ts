import { describe, expect, it } from 'vitest';

import { OFFSHORE_COMPANY_EMAIL, OFFSHORE_INVESTOR_EMAIL, offshoreTemplateFields } from './offshore-bond-template';

describe('offshore template execution fields', () => {
  it('assigns separate execution pages and one signature to each signer', () => {
    expect(offshoreTemplateFields).toHaveLength(9);
    const investor = offshoreTemplateFields.filter((field) => field.recipientEmail === OFFSHORE_INVESTOR_EMAIL);
    const company = offshoreTemplateFields.filter((field) => field.recipientEmail === OFFSHORE_COMPANY_EMAIL);
    expect(investor.map((field) => field.page)).toEqual([5, 5, 5, 5]);
    expect(company.map((field) => field.page)).toEqual([6, 6, 6, 6, 6]);
    expect(investor.filter((field) => field.type === 'SIGNATURE')).toHaveLength(1);
    expect(company.filter((field) => field.type === 'SIGNATURE')).toHaveLength(1);
    expect(offshoreTemplateFields.filter((field) => field.type === 'TEXT').every((field) => field.fieldMeta.required)).toBe(true);
  });

  it('keeps every field within the page without overlapping another field', () => {
    for (const field of offshoreTemplateFields) {
      expect(field.positionX + field.width).toBeLessThanOrEqual(100);
      expect(field.positionY + field.height).toBeLessThanOrEqual(100);
      for (const other of offshoreTemplateFields) {
        if (field === other || field.page !== other.page) {
          continue;
        }
        const isSeparated =
          field.positionX + field.width <= other.positionX ||
          other.positionX + other.width <= field.positionX ||
          field.positionY + field.height <= other.positionY ||
          other.positionY + other.height <= field.positionY;
        expect(isSeparated).toBe(true);
      }
    }
  });
});
