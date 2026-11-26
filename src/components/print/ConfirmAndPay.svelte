<script lang="ts">
    import { createMutation } from "@tanstack/svelte-query";
    import { printStagesStore } from "../../lib/stores.js";
    import { formatCurrency, formatFileSize } from "../../lib/utils.js";
    import { client, queryClient } from "../../lib/api.js";
    import { PrintStages, type PrintFile } from "../../lib/types.js";

    const mutation = createMutation(() => ({
        mutationFn: async (file: PrintFile) => {
            const { data, error } = await client.api.v1["print-service"].files[
                "payment-link"
            ]({ fileId: file.id }).get({ fetch: { credentials: "include" } });

            if (error)
                throw new Error(
                    typeof error.value == "string"
                        ? error.value
                        : "Something went wrong",
                );

            const a = document.createElement('a')

            a.href = data.data.authorization_url

            a.target = '_blank'

            a.click()

            queryClient.invalidateQueries({
                queryKey: ['my-files']
            })

            return data.data;
        },
    }));

    const handleRestart = () => {
        printStagesStore.set({
            file: null,
            fileRecord: null,
            currentStep: PrintStages.SELECT,
            texture: 'black and white'
        })
    }
</script>

<div class="size-full p-4 flex flex-col gap-4">
    <div
        class="flex-1 w-full grid grid-cols-1 md:grid-cols-2 border border-muted"
    >
        {#if $printStagesStore.fileRecord}
            {@const { fileRecord } = $printStagesStore}
            <div
                class="flex flex-col gap-1 p-4 border-b md:border-r border-muted"
            >
                <b>File Name</b>
                <p>{fileRecord?.fileName}</p>
            </div>
            <div class="flex flex-col gap-1 p-4 border-b border-muted">
                <b>File Size</b>
                <p>{formatFileSize(fileRecord?.fileSize)}</p>
            </div>
            <div
                class="flex flex-col gap-1 p-4 border-b md:border-r border-muted"
            >
                <b>Page Count</b>
                <p>{fileRecord?.pages}</p>
            </div>
            <div class="flex flex-col gap-1 p-4 border-b border-muted">
                <b>Texture</b>
                <p>{fileRecord?.texture}</p>
            </div>
            <div class="flex flex-col gap-1 col-span-1 p-4">
                <b>Total Price</b>
                <h3>{formatCurrency((fileRecord?.amount || 100) / 100)}</h3>
            </div>
        {/if}
    </div>

    <div class="w-full flex flex-col md:flex-row gap-4 items-center justify-between">
        <button 
        onclick={handleRestart}
        class="btn btn-secondary not-md:w-full"
        >
            Cancel & Restart
        </button>

        <button
            onclick={_ => mutation.mutate($printStagesStore.fileRecord!)}
            class="btn btn-primary not-md:w-full"
            disabled={!$printStagesStore.fileRecord || mutation.isPending}
        >
            {#if mutation.isPending}
                Redirecting...
            {:else}
                Proceed To Pay
            {/if}
        </button>
    </div>
</div>
