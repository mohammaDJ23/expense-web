import { memo, type ReactNode } from 'react';

import { useFindMe } from '@/api/orval/generated/endpoints/user';
import Card from '@/features/shared/components/atoms/Card';
import Skeleton from '@/features/shared/components/atoms/Skeleton';
import Typography from '@/features/shared/components/atoms/Typography';
import Avatar from '@/features/shared/components/molecules/Avatar';
import { getApiResponse } from '@/features/shared/utils/getApiResponse';

function Content(): ReactNode {
    const request = useFindMe({
        query: {
            select: getApiResponse,
        },
    });

    if (request.isError) {
        return (
            <div className="flex items-center justify-center">
                <Typography>Failed to fetch the user details</Typography>
            </div>
        );
    }

    if (request.isLoading) {
        return (
            <div className="flex flex-col gap-4">
                <Skeleton className="min-h-[97.59px] w-full" />
                <Skeleton className="min-h-[97.59px] w-full" />
                <Skeleton className="min-h-[97.59px] w-full" />
            </div>
        );
    }

    if (request.isSuccess) {
        return (
            <div className="flex flex-col gap-4">
                <Card className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-4">
                        <Typography truncate={false}>
                            First name: {request.data.firstName || ''}
                        </Typography>
                        <Typography truncate={false}>
                            Last name: {request.data.lastName || ''}
                        </Typography>
                    </div>
                    {request.data.avatar && <Avatar src={request.data.avatar} />}
                </Card>
                <Card className="flex flex-col gap-4">
                    <Typography truncate={false}>Role: {request.data.role}</Typography>
                    <Typography truncate={false}>Phone: {request.data.phone || ''}</Typography>
                </Card>
                <Card className="flex flex-col gap-4">
                    <Typography truncate={false}>
                        Created at: {new Date(request.data.createdAt).toLocaleDateString()}
                    </Typography>
                    <Typography truncate={false}>
                        Updated at: {new Date(request.data.updatedAt).toLocaleDateString()}
                    </Typography>
                </Card>
            </div>
        );
    }

    return null;
}

export default memo(Content);
