import { z } from 'zod';

/*
 * Схемы ответа Fortnite Shop API (GET /v2/shop).
 * Описаны только поля, нужные для отображения магазина.
 * `z.object` отбрасывает остальные ключи ответа, поэтому новые поля
 * от API не ломают разбор и не попадают в результат.
 */

/** Цвета плитки товара в формате RGBA-hex. */
const colorsSchema = z.object({
  color1: z.string(),
  color2: z.string().optional(),
  color3: z.string(),
  textBackgroundColor: z.string(),
});

/** Макет витрины: для сетки нужен только тип отображения. */
const layoutSchema = z.object({
  displayType: z.string(),
});

/** Изображение-рендер лота. */
const renderImageSchema = z.object({
  image: z.string(),
});

/** Новый формат display asset (используется как картинка лота). */
const newDisplayAssetSchema = z.object({
  renderImages: z.array(renderImageSchema),
});

/** Пара значение/подпись, общая для type и rarity. */
const labeledValueSchema = z.object({
  value: z.string(),
  displayValue: z.string(),
});

/** Иконки предмета для режима LEGO (приходит не для всех предметов). */
const legoImagesSchema = z.object({
  small: z.string(),
  large: z.string(),
  wide: z.string(),
});

/** Иконки и изображения предмета. */
const imagesSchema = z.object({
  smallIcon: z.string(),
  icon: z.string(),
  featured: z.string(),
  lego: legoImagesSchema.optional(),
});

/** Предмет из каталога Battle Royale. */
export const brItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  type: labeledValueSchema,
  rarity: labeledValueSchema,
  series: z.object({ value: z.string() }).optional(),
  set: z.object({ value: z.string() }).optional(),
  images: imagesSchema,
});

/** Одна позиция магазина (лот). */
export const shopEntrySchema = z.object({
  offerId: z.string(),
  regularPrice: z.number(),
  finalPrice: z.number(),
  inDate: z.string(),
  outDate: z.string(),
  colors: colorsSchema,
  layout: layoutSchema,
  tileSize: z.string(),
  newDisplayAsset: newDisplayAssetSchema,
  brItems: z.array(brItemSchema),
});

/** Полный ответ эндпоинта магазина. */
export const shopResponseSchema = z.object({
  status: z.number(),
  data: z.object({
    hash: z.string(),
    date: z.string(),
    vbuckIcon: z.string(),
    entries: z.array(shopEntrySchema),
  }),
});

export type ShopResponse = z.infer<typeof shopResponseSchema>;
export type ShopData = ShopResponse['data'];
export type ShopEntry = z.infer<typeof shopEntrySchema>;
export type ShopBrItem = z.infer<typeof brItemSchema>;
