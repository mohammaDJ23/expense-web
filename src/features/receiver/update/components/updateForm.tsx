import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';

import { useUpdateReceiver } from '@/api/orval/generated/endpoints/receiver';
import { getGlobalSearchQueryKey } from '@/api/orval/generated/endpoints/search';
import { invalidateBillQueries } from '@/features/bill/shared/utils/invalidateBillQueries';
import { invalidateReceiverQueries } from '@/features/receiver/shared/utils/invalidateReceiverQueries';
import {
    updateReceiverSchema,
    type TUpdateReceiverSchema,
} from '@/features/receiver/update/schemas/updateReceiverSchema';
import Button from '@/features/shared/components/atoms/Button';
import Card from '@/features/shared/components/atoms/Card';
import Input from '@/features/shared/components/atoms/Input';
import Message from '@/features/shared/components/atoms/Message';
import FormController from '@/features/shared/components/molecules/FormController';
import { getApiErrorMessage } from '@/features/shared/utils/getApiErrorMessage';

import type { ReceiverResponseDto } from '@/api/orval/generated/models';
import type { ReactElement, SubmitEvent } from 'react';

interface IProps {
    receiver: ReceiverResponseDto;
}

function UpdateForm({ receiver }: Readonly<IProps>): ReactElement {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const params = useParams();

    const id = params.id;

    const request = useUpdateReceiver();
    const isPending = request.isPending;

    const form = useForm<TUpdateReceiverSchema>({
        resolver: zodResolver(updateReceiverSchema),
        mode: 'onChange',
        defaultValues: {
            id: receiver.id || '',
            name: receiver.name || '',
        },
    });

    const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isPending || !id) {
            return;
        }

        form.handleSubmit((data) => {
            request.reset();

            request
                .mutateAsync({ data })
                .then(() =>
                    Promise.all([
                        invalidateReceiverQueries(),
                        invalidateBillQueries(),
                        queryClient.invalidateQueries({ queryKey: getGlobalSearchQueryKey() }),
                    ]),
                )
                .then(() => form.reset())
                .then(() => request.reset())
                .then(() => navigate(`/receivers/${id}`));
        })();
    };

    const errorMessage = getApiErrorMessage(request.error);

    return (
        <Card className="h-max">
            <form onSubmit={onSubmit} className="flex flex-col gap-4 overflow-hidden">
                <FormController
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <Input
                            placeholder="name"
                            name="name"
                            onChange={isPending ? () => {} : field.onChange}
                            value={field.value}
                            disabled={isPending}
                        />
                    )}
                />
                <Button type="submit" disabled={isPending}>
                    Update
                </Button>
                <Message message={errorMessage} variant="error" />
            </form>
        </Card>
    );
}

export default UpdateForm;
