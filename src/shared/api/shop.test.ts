import { describe, expect, it } from 'vitest';
import shopFixture from '@/test/fixtures/shop.json';
import { shopResponseSchema } from './shop';

describe('shopResponseSchema', () => {
  it('разбирает ответ Fortnite Shop API из фикстуры', () => {
    const result = shopResponseSchema.parse(shopFixture);

    expect(result.status).toBe(200);
    expect(result.data.entries).toHaveLength(3);
    expect(result.data.entries[0]?.brItems[0]?.name).toBe('Зубочистка');
  });

  it('отклоняет ответ с некорректной записью', () => {
    const invalid = {
      ...shopFixture,
      data: {
        ...shopFixture.data,
        entries: [{ ...shopFixture.data.entries[0], offerId: 123 }],
      },
    };

    expect(() => shopResponseSchema.parse(invalid)).toThrow();
  });

  it('отбрасывает поля, не нужные для отображения магазина', () => {
    const result = shopResponseSchema.parse(shopFixture);
    const entry = result.data.entries[0];

    expect(entry).not.toHaveProperty('devName');
    expect(entry).not.toHaveProperty('layoutId');
    expect(entry?.layout).not.toHaveProperty('rank');
    expect(entry?.brItems[0]?.type).not.toHaveProperty('backendValue');
    expect(entry?.newDisplayAsset.renderImages[0]).not.toHaveProperty(
      'fileName',
    );
  });
});
