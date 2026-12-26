import { describe, expect, it } from 'vitest';

import { AIAC_COMPANY_EMAIL, AIAC_PURCHASER_EMAIL, aiacTemplateFields } from './ai-acquisition-coin-template';

describe('AI Acquisition Coin template execution fields', () => {
  it('assigns separate execution pages and one signature to each signer', () => {
    expect(aiacTemplateFields).toHaveLength(10);
    const purchaser = aiacTemplateFields.filter((field) => field.recipientEmail === AIAC_PURCHASER_EMAIL);
    const company = aiacTemplateFields.filter((field) => field.recipientEmail === AIAC_COMPANY_EMAIL);
    expect(purchaser.map((field) => field.page)).toEqual([4, 4, 4, 4, 4]);
    expect(company.map((field) => field.page)).toEqual([5, 5, 5, 5, 5]);
    expect(purchaser.filter((field) => field.type === 'SIGNATURE')).toHaveLength(1);
    expect(company.filter((field) => field.type === 'SIGNATURE')).toHaveLength(1);
    expect(aiacTemplateFields.filter((field) => field.type === 'TEXT').every((field) => field.fieldMeta.required)).toBe(true);
  });

  it('keeps every field within the page without overlapping another field', () => {
    for (const field of aiacTemplateFields) {
      expect(field.positionX + field.width).toBeLessThanOrEqual(100);
      expect(field.positionY + field.height).toBeLessThanOrEqual(100);
      for (const other of aiacTemplateFields) {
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
