import { useCallback, type ReactElement } from 'react';
import { useNavigate } from 'react-router';

import EntityCard from '@/features/shared/components/molecules/EntityCard';

import type { LocationResponseDto } from '@/api/orval/generated/models';

interface IProps {
    location: LocationResponseDto;
}

function Item({ location }: Readonly<IProps>): ReactElement {
    const navigate = useNavigate();

    const onInfoClick = useCallback(
        (entity: LocationResponseDto) => {
            navigate(`/locations/${entity.id}`);
        },
        [navigate],
    );

    return <EntityCard entity={location} onInfoClick={onInfoClick} />;
}

export default Item;
