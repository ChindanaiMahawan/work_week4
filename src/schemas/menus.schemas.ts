import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);

export const CreateMenuSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่อเมนู').max(100),
  shop: z.string().trim().min(1, 'ต้องระบุชื่อร้าน').max(100),
  category: MenuCategorySchema,
  price: z
    .number()
    .int('ราคาต้องเป็นจำนวนเต็ม')
    .min(0, 'ราคาต้องไม่ติดลบ')
    .max(10000),
  spicyLevel: z
    .number()
    .int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องไม่ติดลบ')
    .max(5, 'ระดับความเผ็ดต้องไม่เกิน 5'),
  sku: z.string().trim()
    .min(1, 'sku ต้องไม่เป็นข้อความว่าง')
    .max(20, 'sku ต้องยาวไม่เกิน 20 อักขระ')
    .optional(),
});

export const UpdateMenuSchema = CreateMenuSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryMenusSchema = z.object({
  shop: z.string().trim().min(1, 'shop ต้องไม่เป็นค่าว่าง').optional(),
  maxPrice: z.coerce
    .number()
    .int('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export const MenuIdSchema = z.object({
  id: z
    .string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(
      z
        .number()
        .int()
        .min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT')
        .max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT'),
    ),
});

export type MenuIdDto = z.infer<typeof MenuIdSchema>;
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;