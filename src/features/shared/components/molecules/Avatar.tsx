import Image from '@/features/shared/components/atoms/Image';

import type { ReactElement } from 'react';

interface IProps {
    src: string;
}

function Avatar({ src }: Readonly<IProps>): ReactElement {
    return (
        <div className="shrink-0 flex size-10 items-center justify-center rounded-full bg-background overflow-hidden">
            <Image src={src} alt="avatar" />
        </div>
    );
}

export default Avatar;
