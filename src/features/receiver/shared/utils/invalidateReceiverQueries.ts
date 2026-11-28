import { queryClient } from '@/app/providers/QueryProvider';

const RECEIVER_API_PATH = '/v1/api/receivers';

export function invalidateReceiverQueries() {
    return queryClient.invalidateQueries({
        predicate: ({ queryKey }) => {
            const key = queryKey[0];
            return (
                typeof key === 'string' &&
                (key === RECEIVER_API_PATH || key.startsWith(RECEIVER_API_PATH))
            );
        },
    });
}
