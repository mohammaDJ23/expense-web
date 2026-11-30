import { ownerMiddleware } from '@/app/routes/middlewares/ownerMiddleware';

import type { RouteObject } from 'react-router';

export const listRoute: RouteObject = {
    index: true,
    middleware: [ownerMiddleware],
    lazy: async () => {
        const { default: Page } = await import('./Page');

        return { Component: Page };
    },
};
