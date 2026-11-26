<script>
    import { createQuery } from "@tanstack/svelte-query";
    import { client } from "../lib/api.js";

    const query = createQuery(() => ({
        queryKey: ['printer-status'],
        queryFn: async () => {
            return await client.api.v1["print-service"].status.get({
                fetch: { credentials: 'include' }
            })
        },
        staleTime: 5 * 1000
    }))
</script>

<div class={[
    "px-4 rounded-full flex items-center uppercase p-2",
    query.data?.data?.data?.status == 'active' && "bg-emerald-500/10 text-emerald-500",
    query.isPending && "bg-gray-500/10 text-gray-500",
    query.isError && "bg-red-500/10 text-red-500",
]}>
    {#if query.isPending}
        <small>printer status: checking</small>
    {:else if query.isError}
        <small>printer status: error</small>
    {:else if query.isSuccess && !query.data.error}
        {@const status = query.data.data.data?.status}
        <small>printer status: {status}</small>
    {/if}
</div>