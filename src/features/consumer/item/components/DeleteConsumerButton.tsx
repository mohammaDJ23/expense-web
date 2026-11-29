import { useCallback, useEffect, useState, type ReactElement } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router';

import { useDeleteConsumer } from '@/api/orval/generated/endpoints/consumer';
import { getGlobalSearchQueryKey } from '@/api/orval/generated/endpoints/search';
import { invalidateBillQueries } from '@/features/bill/shared/utils/invalidateBillQueries';
import { invalidateConsumerQueries } from '@/features/consumer/shared/utils/invalidateConsumerQueries';
import Button from '@/features/shared/components/atoms/Button';
import Message from '@/features/shared/components/atoms/Message';
import Typography from '@/features/shared/components/atoms/Typography';
import Modal from '@/features/shared/components/molecules/Modal';
import { getApiErrorMessage } from '@/features/shared/utils/getApiErrorMessage';

function DeleteConsumerButton(): ReactElement {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const params = useParams();

    const id = params.id;

    const request = useDeleteConsumer();
    const isPending = request.isPending;

    const onDeleteClick = useCallback(() => {
        if (id && !isPending) {
            request.reset();

            request
                .mutateAsync({ id })
                .then(() =>
                    Promise.all([
                        invalidateConsumerQueries(),
                        invalidateBillQueries(),
                        queryClient.invalidateQueries({ queryKey: getGlobalSearchQueryKey() }),
                    ]),
                )
                .then(() => setIsOpen(false))
                .then(() => request.reset())
                .then(() => navigate('/consumers'));
        }
    }, [request, isPending, id, queryClient, navigate]);

    useEffect(() => {
        if (!isOpen && !isPending) {
            request.reset();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, isPending]);

    const errorMessage = getApiErrorMessage(request.error);

    return (
        <>
            <Button onClick={() => !isPending && setIsOpen(true)} variant="danger">
                Delete
            </Button>
            <Modal isOpen={isOpen} onClose={() => !isPending && setIsOpen(false)}>
                <div className="flex flex-col gap-4">
                    <Typography truncate={false} variant="heading-4" className="text-center">
                        Are you sure to delete the consumer?
                    </Typography>
                    <div className="flex items-center justify-center gap-4">
                        <Button
                            variant="danger"
                            className="flex-1"
                            onClick={onDeleteClick}
                            disabled={isPending}
                        >
                            Delete
                        </Button>
                        <Button
                            onClick={() => !isPending && setIsOpen(false)}
                            variant="secondary"
                            className="flex-1"
                            disabled={isPending}
                        >
                            Cancel
                        </Button>
                    </div>
                    <Message message={errorMessage} variant="error" />
                </div>
            </Modal>
        </>
    );
}

export default DeleteConsumerButton;
