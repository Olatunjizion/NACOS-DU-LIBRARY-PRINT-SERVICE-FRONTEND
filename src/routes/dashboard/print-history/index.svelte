<script lang="ts">
    import { createQuery } from "@tanstack/svelte-query";
    import { client } from "../../../lib/api.js";
    import { CircleXIcon, LoaderIcon } from "@lucide/svelte";
    import FileCard from "../../../components/FileCard.svelte";

    const query = createQuery(() => ({
        queryKey: ["my-files"],
        queryFn: async () => {
            try {
                const { data, error } = await client.api.v1[
                    "print-service"
                ].files.mine.get({
                    fetch: { credentials: "include" },
                });

                if (error) throw new Error(error.value);

                return data.data;
            } catch (error) {
                throw error;
            }
        },
        staleTime: 10 * 60 * 1000,
    }));
</script>

<main class="size-full flex flex-col gap-4 p-4">
    <h2>Your Print History</h2>

    {#if query.isPending}
        <div
            class="flex-1 w-full flex flex-col items-center justify-center gap-4"
        >
            <LoaderIcon size={32} class="animate-spin" />
            <h3>Retrieving your files</h3>
        </div>
    {/if}

    {#if query.isError}
        <div
            class="flex-1 w-full flex flex-col items-center justify-center gap-4"
        >
            <CircleXIcon size={32} />
            <h3>Oop's, Something went wrong</h3>
            <p>{query.error.message}</p>
        </div>
    {/if}

    {#if query.isSuccess}
        <div class="flex-1 w-full overflow-y-scroll">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {#each query.data as file}
                    <FileCard {file}/>
                {/each}
            </div>
        </div>
    {/if}
</main>
