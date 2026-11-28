import { z } from 'zod';

import { idSchema } from '@/features/shared/schemas/idSchema';
import { nameSchema } from '@/features/shared/schemas/nameSchema';

export const updateReceiverSchema = z.object({
    id: idSchema,
    name: nameSchema,
});

export type TUpdateReceiverSchema = z.infer<typeof updateReceiverSchema>;
