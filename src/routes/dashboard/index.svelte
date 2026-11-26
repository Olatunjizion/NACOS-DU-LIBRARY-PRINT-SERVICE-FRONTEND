<script>
    import { createQuery } from "@tanstack/svelte-query";
    import { currentUser } from "../../lib/stores.js";
    import { client } from "../../lib/api.js";
    import { PrinterIcon } from "@lucide/svelte";
    import FileCard from "../../components/FileCard.svelte";
    import { navigate } from "sv-router/generated";
    import PrinterStatusBadge from "../../components/PrinterStatusBadge.svelte";

    const query = createQuery(() => ({
        queryKey: ["my-files"],
        queryFn: async () => {
            const { data, error } = await client.api.v1[
                "print-service"
            ].files.mine.get({
                fetch: { credentials: "include" },
            });

            if (error) throw new Error(error.value);

            return data.data;
        },
    }));
</script>

{#if currentUser}
    <main class="size-full p-4 flex flex-col gap-2">

        <PrinterStatusBadge />

        <div class="w-full">
            <div
                class="w-full gradient-bg p-4 flex items-center justify-center rounded-2xl"
            >
                <h1 class="not-md:text-2xl">NACOS DU LIBRARY PRINT SERVICE</h1>
            </div>
        </div>

        <div class="w-full grid grid-cols-2 h-50 p-4">
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
                onclick={_ => navigate('/dashboard/print')}
                class="flex flex-col justify-around items-center border-primary border bg-primary/10 text-primary cursor-pointer"
            >
                <PrinterIcon size={48} />

                <h4 class="text-center not-sm:text-2xl">Print Document</h4>
            </div>
        </div>

        <h3 class="mt-8 mb-4">Your recent files</h3>
        {#if query.isLoading}
            <div class="w-full flex-1 bg-muted animate-pulse">

            </div>
        {:else if query.isSuccess}
            <div class="w-full flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                {#each query.data as file}
                    <FileCard {file}/>
                {/each}
            </div>
        {/if}
    </main>
{/if}
