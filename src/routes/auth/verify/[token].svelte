<script lang="ts">
    import { createQuery } from "@tanstack/svelte-query";
    import { route } from "sv-router/generated";
    import { client } from "../../../lib/api.js";
    import { currentUser } from "../../../lib/stores.js";

    const { token } = route.params;

    const query = createQuery(() => ({
        queryKey: ["auth-verify"],
        queryFn: async () => {
            if (!token) throw new Error("Missing verification token in url");

            const { data, error } = await client.api.v1.auth
                .verify({
                    token,
                })
                .get({ fetch: { credentials: "include" } });

            if (error) throw error.value;

            if(!data.success) throw new Error(data.message)

            currentUser.set(data.data)

            return data.data;
        },
    }));
</script>

<div class="size-full flex flex-col items-center justify-center gap-4">
    {#if query.isPending}
        <h3>Verifying account...</h3>
    {:else if query.isError}
        <p>Error: {query.error.message}</p>
    {:else if query.isSuccess}
        {@const { firstName } = query.data}
        <h3 class="text-center">Account verified successfully</h3>
        <h4>Welcome {firstName}</h4>
        <a href="/dashboard" class="btn btn-secondary">Proceed to Dashboard</a>
    {/if}
</div>
