import { useCallback, type ReactElement } from 'react';
import { useNavigate } from 'react-router';

import EntityCard from '@/features/shared/components/molecules/EntityCard';

import type { ConsumerResponseDto } from '@/api/orval/generated/models';

interface IProps {
    consumer: ConsumerResponseDto;
}

function Item({ consumer }: Readonly<IProps>): ReactElement {
    const navigate = useNavigate();

    const onInfoClick = useCallback(
        (entity: ConsumerResponseDto) => {
            navigate(`/consumers/${entity.id}`);
        },
        [navigate],
    );

    return <EntityCard entity={consumer} onInfoClick={onInfoClick} />;
}

export default Item;
