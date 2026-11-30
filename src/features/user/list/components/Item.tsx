import { useCallback, useMemo, type ReactElement } from 'react';
import { useNavigate } from 'react-router';

import EntityCard from '@/features/shared/components/molecules/EntityCard';

import type { UserResponseDto } from '@/api/orval/generated/models';

interface IProps {
    user: UserResponseDto;
}

function Item({ user }: Readonly<IProps>): ReactElement {
    const navigate = useNavigate();

    const userName = useMemo(() => {
        if (user.firstName && user.lastName) {
            return `${user.firstName} ${user.lastName}`;
        }
        if (user.firstName) {
            return user.firstName;
        }
        if (user.lastName) {
            return user.lastName;
        }
        return user.id;
    }, [user]);

    const userEntity = {
        name: userName,
        ...user,
    };

    const onInfoClick = useCallback(
        (entity: typeof userEntity) => {
            navigate(`/users/${entity.id}`);
        },
        [navigate],
    );

    return <EntityCard entity={userEntity} onInfoClick={onInfoClick} />;
}

export default Item;
