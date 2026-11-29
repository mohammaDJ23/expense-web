import { memo, useCallback, type ReactElement } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import {
    getGlobalSearchQueryKey,
    useSyncGlobalSearch,
} from '@/api/orval/generated/endpoints/search';
import Button from '@/features/shared/components/atoms/Button';
import Message from '@/features/shared/components/atoms/Message';
import { getApiErrorMessage } from '@/features/shared/utils/getApiErrorMessage';

function SearchSync(): ReactElement {
    const queryClient = useQueryClient();

    const request = useSyncGlobalSearch();
    const isPending = request.isPending;

    const onButtonClick = useCallback(() => {
        if (isPending) {
            return;
        }

        request.reset();

        request
            .mutateAsync()
            .then(() => queryClient.invalidateQueries({ queryKey: getGlobalSearchQueryKey() }));
    }, [request, isPending, queryClient]);

    const errorMessage = getApiErrorMessage(request.error);

    return (
        <div className="flex flex-col gap-4">
            <Button disabled={isPending} onClick={onButtonClick}>
                Sync the entire search
            </Button>
            <Message message={errorMessage} variant="error" />
        </div>
    );
}

export default memo(SearchSync);
