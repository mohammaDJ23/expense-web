import { useCallback, type ReactElement } from 'react';
import { useNavigate } from 'react-router';

import EntityCard from '@/features/shared/components/molecules/EntityCard';

import type { ReceiverResponseDto } from '@/api/orval/generated/models';

interface IProps {
    receiver: ReceiverResponseDto;
}

function Item({ receiver }: Readonly<IProps>): ReactElement {
    const navigate = useNavigate();

    const onInfoClick = useCallback(
        (entity: ReceiverResponseDto) => {
            navigate(`/receivers/${entity.id}`);
        },
        [navigate],
    );

    return <EntityCard entity={receiver} onInfoClick={onInfoClick} />;
}

export default Item;
