import { memo, type ReactNode } from 'react';

import {
    findUserList,
    getFindUserListQueryKey,
    useFindMe,
} from '@/api/orval/generated/endpoints/user';
import Skeleton from '@/features/shared/components/atoms/Skeleton';
import Typography from '@/features/shared/components/atoms/Typography';
import { UserRoles } from '@/features/shared/enums/userRole';
import { useInfiniteQuery } from '@/features/shared/hooks/useInfiniteQuery';
import { getApiResponse } from '@/features/shared/utils/getApiResponse';

import Item from './Item';

function Content(): ReactNode {
    const meRequest = useFindMe({
        query: {
            select: getApiResponse,
        },
    });

    const listRequest = useInfiniteQuery({
        queryKey: getFindUserListQueryKey(),
        queryFn: ({ pageParam }) =>
            findUserList({
                cursor: pageParam,
            }).then(getApiResponse),
        enabled: meRequest?.data?.role === UserRoles.OWNER,
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.nextCursor : undefined),
    });

    if (listRequest.isError) {
        return (
            <div className="flex items-center justify-center">
                <Typography>Failed to fetch the user list</Typography>
            </div>
        );
    }

    if (listRequest.isLoading) {
        return (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 20 }).map((_, index) => (
                    <Skeleton key={index} className="min-h-[56.5px] w-full" />
                ))}
            </div>
        );
    }

    if (listRequest.isSuccess && listRequest.total <= 0) {
        return (
            <div className="flex items-center justify-center">
                <Typography>No users created yet</Typography>
            </div>
        );
    }

    if (listRequest.isSuccess && listRequest.total > 0) {
        const { ref } = listRequest;

        return (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                {listRequest.items.map((item) => (
                    <Item key={item.id} user={item} />
                ))}
                {listRequest.isFetchingNextPage &&
                    Array.from({ length: 3 }).map((_, index) => (
                        <Skeleton key={index} className="min-h-[56.5px] w-full" />
                    ))}
                {listRequest.hasNextPage && <div ref={ref}></div>}
            </div>
        );
    }

    return null;
}

export default memo(Content);
