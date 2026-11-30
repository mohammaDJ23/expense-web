import type { RouteObject } from 'react-router';

export const meRoute: RouteObject = {
    path: 'me',
    lazy: async () => {
        const { default: Page } = await import('./Page');

        return { Component: Page };
    },
};
