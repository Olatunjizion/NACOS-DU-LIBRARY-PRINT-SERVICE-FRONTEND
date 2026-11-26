import type { Hooks } from 'sv-router';
import { get } from 'svelte/store';
import { currentUser } from '../../lib/stores.js';
import { navigate } from 'sv-router/generated';
import { client, queryClient } from '../../lib/api.js';

export default {
	async beforeLoad() {
		const user = get(currentUser)

		if (!user) {
			const { data, error } = await queryClient.query({
				queryKey: ['auth-current-user'],
				queryFn: async () => {
					return await client.api.v1.auth.me.get({
						fetch: { credentials: 'include' }
					})
				},
				staleTime: 10 * 60 * 1000
			})

			if (error) {
				switch (error.status) {
					case 401:
						throw navigate('/auth')
					case 403:
						throw navigate('/dashboard')
					default:
						throw new Error("Something Went Wrong!")

				}
			}

			currentUser.set(data.data)
		}
	},
	afterLoad() {
		// Execute after route loads
	},
	onPreload() {
		// Execute when the route is preloaded
	},
	onError() {
		// Execute when route components fail to load or beforeLoad hooks throw an error
	},
} satisfies Hooks;