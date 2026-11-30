import { authenticatedMiddleware } from '@/app/routes/middlewares/authenticatedMiddleware';
import { listRoute } from '@/features/user/list/route';
import { meRoute } from '@/features/user/me/route';

import type { RouteObject } from 'react-router';

export const userRoutes: RouteObject = {
    path: 'users',
    middleware: [authenticatedMiddleware],
    lazy: async () => {
        const { default: Page } = await import('@/app/layouts/MainLayout');

        return { Component: Page };
    },
    children: [listRoute, meRoute],
};
