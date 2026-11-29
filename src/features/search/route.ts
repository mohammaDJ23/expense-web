import { authenticatedMiddleware } from '@/app/routes/middlewares/authenticatedMiddleware';

import type { RouteObject } from 'react-router';

export const searchRoute: RouteObject = {
    middleware: [authenticatedMiddleware],
    lazy: async () => {
        const { default: Page } = await import('@/app/layouts/MainLayout');

        return { Component: Page };
    },
    children: [
        {
            path: 'search',
            lazy: async () => {
                const { default: Page } = await import('./Page');

                return { Component: Page };
            },
        },
    ],
};
