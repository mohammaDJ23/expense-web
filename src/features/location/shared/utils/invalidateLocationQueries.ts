import { queryClient } from '@/app/providers/QueryProvider';

const LOCATION_API_PATH = '/v1/api/locations';

export function invalidateLocationQueries() {
    return queryClient.invalidateQueries({
        predicate: ({ queryKey }) => {
            const key = queryKey[0];
            return (
                typeof key === 'string' &&
                (key === LOCATION_API_PATH || key.startsWith(LOCATION_API_PATH))
            );
        },
    });
}
