import { createAuthClient } from 'better-auth/react';
import { jwtClient } from 'better-auth/client/plugins';
import { API } from './api';
export const authClient = createAuthClient({baseURL:API,fetchOptions:{credentials:'include'},plugins:[jwtClient()]});
