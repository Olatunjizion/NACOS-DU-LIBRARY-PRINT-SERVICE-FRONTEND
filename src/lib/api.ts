import { treaty } from '@elysia/eden'
import type { App } from '../server-types/index.js'
import { QueryClient } from '@tanstack/svelte-query'

const IS_DEV = false

export const client = treaty<App>(IS_DEV ? 'localhost:3000' : 'nacosdu-library-print-service.vercel.app')


export const queryClient = new QueryClient()