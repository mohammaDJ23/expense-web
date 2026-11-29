import BillCard from '@/features/shared/components/molecules/BillCard';

import type { BillResponseDto } from '@/api/orval/generated/models';
import type { ReactElement } from 'react';

interface IProps {
    bill: BillResponseDto;
}

function Item({ bill }: Readonly<IProps>): ReactElement {
    return <BillCard bill={bill} />;
}

export default Item;
