import { redirect, type MiddlewareFunction } from 'react-router';

import { userContext } from '@/features/shared/contexts/userContext';
import { UserRoles } from '@/features/shared/enums/userRole';

export const ownerMiddleware: MiddlewareFunction = async ({ context }, next) => {
    const user = context.get(userContext);

    if (user?.role === UserRoles.OWNER) {
        // eslint-disable-next-line no-return-await
        return await next();
    }

    return redirect('/');
};
