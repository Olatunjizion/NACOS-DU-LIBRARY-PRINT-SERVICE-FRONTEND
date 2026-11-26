<script lang="ts">
    import { LoaderIcon } from "@lucide/svelte";
    import { createMutation } from "@tanstack/svelte-query";
    import { client, queryClient } from "../../lib/api.js";
    import { navigate } from "sv-router/generated";
    import { currentUser } from "../../lib/stores.js";

    type $$Props = {
        class?: string
    }

    const { class: className } : $$Props = $props()

    const mutation = createMutation(() => ({
        mutationFn: async () => {
            const { error } = await client.api.v1.auth.logout.get({
                fetch: {
                    credentials: 'include'
                }
            })

            if(error) throw new Error("Something went wrong")

            await queryClient.invalidateQueries()

            currentUser.set(null)

            navigate('/auth')
        },
    }));
</script>

<button 
onclick={_ => mutation.mutate()}
disabled={mutation.isPending}
class={[
    "btn btn-primary",
    className
]}>
    {#if mutation.isPending}
        <LoaderIcon class="animate-spin" />
    {:else}
        Logout
    {/if}
</button>
