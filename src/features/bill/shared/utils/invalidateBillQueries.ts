import { queryClient } from '@/app/providers/QueryProvider';

const BILL_API_PATH = '/v1/api/bills';

export function invalidateBillQueries() {
    return queryClient.invalidateQueries({
        predicate: ({ queryKey }) => {
            const key = queryKey[0];
            return (
                typeof key === 'string' && (key === BILL_API_PATH || key.startsWith(BILL_API_PATH))
            );
        },
    });
}
