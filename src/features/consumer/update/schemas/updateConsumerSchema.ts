import { z } from 'zod';

import { idSchema } from '@/features/shared/schemas/idSchema';
import { nameSchema } from '@/features/shared/schemas/nameSchema';

export const updateConsumerSchema = z.object({
    id: idSchema,
    name: nameSchema,
});

export type TUpdateConsumerSchema = z.infer<typeof updateConsumerSchema>;
