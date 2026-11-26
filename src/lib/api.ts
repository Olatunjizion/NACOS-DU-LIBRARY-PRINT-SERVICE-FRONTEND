import { treaty } from '@elysia/eden'
import type { App } from '../server-types/index.js'
import { QueryClient } from '@tanstack/svelte-query'

const IS_DEV = false

export const client = treaty<App>(IS_DEV ? 'localhost:3000' : 'nacos-du-lps.vercel.app')


export const queryClient = new QueryClient()