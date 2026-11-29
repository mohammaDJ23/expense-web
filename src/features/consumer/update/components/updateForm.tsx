import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';

import { useUpdateConsumer } from '@/api/orval/generated/endpoints/consumer';
import { getGlobalSearchQueryKey } from '@/api/orval/generated/endpoints/search';
import { invalidateBillQueries } from '@/features/bill/shared/utils/invalidateBillQueries';
import { invalidateConsumerQueries } from '@/features/consumer/shared/utils/invalidateConsumerQueries';
import {
    updateConsumerSchema,
    type TUpdateConsumerSchema,
} from '@/features/consumer/update/schemas/updateConsumerSchema';
import Button from '@/features/shared/components/atoms/Button';
import Card from '@/features/shared/components/atoms/Card';
import Input from '@/features/shared/components/atoms/Input';
import Message from '@/features/shared/components/atoms/Message';
import FormController from '@/features/shared/components/molecules/FormController';
import { getApiErrorMessage } from '@/features/shared/utils/getApiErrorMessage';

import type { ConsumerResponseDto } from '@/api/orval/generated/models';
import type { ReactElement, SubmitEvent } from 'react';

interface IProps {
    consumer: ConsumerResponseDto;
}

function UpdateForm({ consumer }: Readonly<IProps>): ReactElement {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const params = useParams();

    const id = params.id;

    const request = useUpdateConsumer();
    const isPending = request.isPending;

    const form = useForm<TUpdateConsumerSchema>({
        resolver: zodResolver(updateConsumerSchema),
        mode: 'onChange',
        defaultValues: {
            id: consumer.id || '',
            name: consumer.name || '',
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
                        invalidateConsumerQueries(),
                        invalidateBillQueries(),
                        queryClient.invalidateQueries({ queryKey: getGlobalSearchQueryKey() }),
                    ]),
                )
                .then(() => form.reset())
                .then(() => request.reset())
                .then(() => navigate(`/consumers/${id}`));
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
