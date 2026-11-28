import { queryClient } from '@/app/providers/QueryProvider';

const CONSUMER_API_PATH = '/v1/api/consumers';

export function invalidateConsumerQueries() {
    return queryClient.invalidateQueries({
        predicate: ({ queryKey }) => {
            const key = queryKey[0];
            return (
                typeof key === 'string' &&
                (key === CONSUMER_API_PATH || key.startsWith(CONSUMER_API_PATH))
            );
        },
    });
}
