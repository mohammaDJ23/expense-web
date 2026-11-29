import { memo, useEffect, useRef, useState, type ReactElement } from 'react';
import { getErrorMessage } from 'react-error-boundary';
import { useDebounce } from 'use-debounce';

import { useGlobalSearch } from '@/api/orval/generated/endpoints/search';
import Input from '@/features/shared/components/atoms/Input';
import Message from '@/features/shared/components/atoms/Message';
import Skeleton from '@/features/shared/components/atoms/Skeleton';
import Typography from '@/features/shared/components/atoms/Typography';
import { MIN_SEARCH_LENGTH, SEARCH_TIME_DELAY } from '@/features/shared/constants';
import { getApiResponse } from '@/features/shared/utils/getApiResponse';

import SearchResult from './SearchResult';
import SearchSync from './SearchSync';

function Content(): ReactElement {
    const searchElementRef = useRef<HTMLInputElement | null>(null);

    const [search, setSearch] = useState<string>('');

    const [debouncedSearch] = useDebounce(search, SEARCH_TIME_DELAY);

    const request = useGlobalSearch(
        {
            limit: 10,
            q: debouncedSearch,
        },
        {
            query: {
                enabled: debouncedSearch.length >= MIN_SEARCH_LENGTH,
                select: getApiResponse,
            },
        },
    );

    useEffect(() => {
        if (request.isSuccess) {
            searchElementRef.current?.focus();
        }
    }, [request.isSuccess]);

    const errorMessage = getErrorMessage(request.error);

    return (
        <div className="flex flex-col gap-4">
            <SearchSync />
            <Input
                ref={searchElementRef}
                name="search"
                placeholder="search"
                type="text"
                value={search}
                disabled={request.isFetching}
                onChange={(event) => setSearch(event.target.value)}
            />
            <Message message={errorMessage} variant="error" />
            {request.isError && (
                <div className="flex items-center justify-center">
                    <Typography>Failed to fetch the search result</Typography>
                </div>
            )}
            {request.isFetching && (
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <Skeleton key={index} className="min-h-[56.5px] w-full" />
                    ))}
                </div>
            )}
            {request.isSuccess && <SearchResult data={request.data} />}
        </div>
    );
}

export default memo(Content);
