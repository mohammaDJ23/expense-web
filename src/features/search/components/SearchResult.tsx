import { memo, useCallback, type ReactElement } from 'react';
import { useNavigate } from 'react-router';

import Card from '@/features/shared/components/atoms/Card';
import Typography from '@/features/shared/components/atoms/Typography';
import BillCard from '@/features/shared/components/molecules/BillCard';
import EntityCard from '@/features/shared/components/molecules/EntityCard';

import type {
    ConsumerResponseDto,
    GlobalSearch200Data,
    LocationResponseDto,
    ReceiverResponseDto,
} from '@/api/orval/generated/models';

interface IProps {
    data: GlobalSearch200Data;
}

function SearchResult({ data }: Readonly<IProps>): ReactElement {
    const navigate = useNavigate();

    const isBillsExist = data.bills.length > 0;
    const isConsumersExist = data.consumers.length > 0;
    const isLocationsExist = data.locations.length > 0;
    const isReceiversExist = data.receivers.length > 0;

    const onConsumerInfoClick = useCallback(
        (entity: ConsumerResponseDto) => {
            navigate(`/consumers/${entity.id}`);
        },
        [navigate],
    );

    const onLocationInfoClick = useCallback(
        (entity: LocationResponseDto) => {
            navigate(`/locations/${entity.id}`);
        },
        [navigate],
    );

    const onReceiverInfoClick = useCallback(
        (entity: ReceiverResponseDto) => {
            navigate(`/receivers/${entity.id}`);
        },
        [navigate],
    );

    return (
        <div className="flex flex-col gap-4">
            {isBillsExist && (
                <div className="flex flex-col gap-4">
                    <Card className="p-0! px-8! py-1! z-10 sticky bottom-4 top-0 left-1/2 -translate-x-1/2 w-max">
                        <Typography className="text-center">Bills</Typography>
                    </Card>
                    {data.bills.map((bill) => (
                        <BillCard key={bill.id} bill={bill} />
                    ))}
                </div>
            )}
            {isConsumersExist && (
                <div className="flex flex-col gap-4">
                    <Card className="p-0! px-8! py-1! z-10 sticky bottom-4 top-0 left-1/2 -translate-x-1/2 w-max">
                        <Typography className="text-center">Consumers</Typography>
                    </Card>
                    {data.consumers.map((consumer) => (
                        <EntityCard
                            onInfoClick={onConsumerInfoClick}
                            key={consumer.id}
                            entity={consumer}
                        />
                    ))}
                </div>
            )}
            {isLocationsExist && (
                <div className="flex flex-col gap-4">
                    <Card className="p-0! px-8! py-1! z-10 sticky bottom-4 top-0 left-1/2 -translate-x-1/2 w-max">
                        <Typography className="text-center">Locations</Typography>
                    </Card>
                    {data.locations.map((location) => (
                        <EntityCard
                            onInfoClick={onLocationInfoClick}
                            key={location.id}
                            entity={location}
                        />
                    ))}
                </div>
            )}
            {isReceiversExist && (
                <div className="flex flex-col gap-4">
                    <Card className="p-0! px-8! py-1! z-10 sticky bottom-4 top-0 left-1/2 -translate-x-1/2 w-max">
                        <Typography className="text-center">Receivers</Typography>
                    </Card>
                    {data.receivers.map((receiver) => (
                        <EntityCard
                            onInfoClick={onReceiverInfoClick}
                            key={receiver.id}
                            entity={receiver}
                        />
                    ))}
                </div>
            )}
            {!isBillsExist && !isConsumersExist && !isLocationsExist && !isReceiversExist && (
                <div className="flex items-center justify-center gap-4">
                    <Typography>No results found</Typography>
                </div>
            )}
        </div>
    );
}

export default memo(SearchResult);
