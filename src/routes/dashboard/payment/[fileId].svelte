<script>
    import { createQuery } from "@tanstack/svelte-query";
    import { route } from "sv-router/generated";
    import { client } from "../../../lib/api.js";
    import { LoaderIcon } from "@lucide/svelte";

    const { fileId } = route.params;

    const query = createQuery(() => ({
        queryKey: ["payment", fileId],
        queryFn: async () => {
            if (!fileId) throw new Error("Missing File ID in url");

            const { data, error } = await client.api.v1["print-service"].files
                .mine({ fileId })
                .get({ fetch: { credentials: "include" } });

            if (error)
                throw new Error(
                    typeof error.value == "string"
                        ? error.value
                        : "Something went wrong",
                );

            return data.data;
        },
    }));
</script>

<div class="size-full flex flex-col items-center justify-center gap-4">
    {#if query.isPending}
        <LoaderIcon size={48} class="animate-spin" />
    {:else if query.isSuccess}
        <h1 class="text-center">Pickup code is <span class="text-primary">{query.data.pickupCode}</span></h1>
        <h4 class="text-center">
            Payment for <span class="underline decoration-primary">{query.data.fileName}</span> 

            {#if query.data.status == 'in queue' || query.data.status == 'printed'}
                was successful    
            {:else}
                is being processed
            {/if}
        </h4>
        <a href="/dashboard" class="btn btn-primary"> Go Back </a>
    {:else if query.isError}
        <h1>Oop's, Something went wrong</h1>
        <p>{query.error.message}</p>
        <a href="/dashboard" class="btn btn-primary"> Go Back </a>
    {/if}
</div>
