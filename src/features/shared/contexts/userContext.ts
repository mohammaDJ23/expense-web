import { createContext } from 'react-router';

import type { UserResponseDto } from '@/api/orval/generated/models';

export const userContext = createContext<UserResponseDto | null>(null);
