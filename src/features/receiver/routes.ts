import { authenticatedMiddleware } from '@/app/routes/middlewares/authenticatedMiddleware';
import { createRoute } from '@/features/receiver/create/route';
import { itemRoute } from '@/features/receiver/item/route';
import { listRoute } from '@/features/receiver/list/route';
import { updateRoute } from '@/features/receiver/update/route';

import type { RouteObject } from 'react-router';

export const receiverRoutes: RouteObject = {
    path: 'receivers',
    middleware: [authenticatedMiddleware],
    lazy: async () => {
        const { default: Page } = await import('@/app/layouts/MainLayout');

        return { Component: Page };
    },
    children: [listRoute, createRoute, updateRoute, itemRoute],
};
