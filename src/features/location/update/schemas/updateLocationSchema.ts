import { z } from 'zod';

import { idSchema } from '@/features/shared/schemas/idSchema';
import { nameSchema } from '@/features/shared/schemas/nameSchema';

export const updateLocationSchema = z.object({
    id: idSchema,
    name: nameSchema,
});

export type TUpdateLocationSchema = z.infer<typeof updateLocationSchema>;
