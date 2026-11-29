import { Info } from 'lucide-react';

import Card from '@/features/shared/components/atoms/Card';
import Icon from '@/features/shared/components/atoms/Icon';
import Typography from '@/features/shared/components/atoms/Typography';

import type { ReactElement } from 'react';

interface IDefalutEntity {
    name: string;
    createdAt: string;
}

interface IProps<TEntity> {
    entity: TEntity;
    onInfoClick?(entity: TEntity): void;
}

function EntityCard<TEntity extends IDefalutEntity>({
    entity,
    onInfoClick = () => {},
}: Readonly<IProps<TEntity>>): ReactElement {
    return (
        <Card className="flex items-center justify-between gap-4">
            <div className="flex items-center justify-between gap-4 truncate flex-1">
                <Typography variant="heading-4">{entity.name}</Typography>
                <Typography variant="caption" className="shrink-0">
                    {new Date(entity.createdAt).toLocaleDateString()}
                </Typography>
            </div>
            <Icon
                onClick={() => onInfoClick(entity)}
                className="shrink-0 cursor-pointer"
                icon={Info}
                size="18px"
            />
        </Card>
    );
}

export default EntityCard;
