<script lang="ts">
    import {
        CheckIcon,
        CreditCardIcon,
        LoaderIcon,
        TrashIcon,
    } from "@lucide/svelte";
    import { PrintStages, type PrintFile } from "../lib/types.js";
    import { formatCurrency, formatDate } from "../lib/utils.js";
    import { printStagesStore } from "../lib/stores.js";
    import { navigate } from "sv-router/generated";
    import { createMutation } from "@tanstack/svelte-query";
    import { client, queryClient } from "../lib/api.js";

    type $$Props = {
        file: PrintFile;
    };

    const { file }: $$Props = $props();

    const handleMakePayment = () => {
        printStagesStore.update((v) => ({
            ...v,
            currentStep: PrintStages.CONFIRM_AND_PAY,
            fileRecord: file,
            texture: file.texture || "black and white",
        }));

        navigate("/dashboard/print");
    };

    const mutation = createMutation(() => ({
        mutationFn: async (fileId: string) => {
            const { data, error } = await client.api.v1["print-service"].files
                .mine({ fileId })
                .delete({}, { fetch: { credentials: "include" } });

            if (error)
                throw new Error(
                    typeof error.value == "string"
                        ? error.value
                        : "Something went wrong",
                );

            queryClient.invalidateQueries({
                queryKey: ["my-files"],
            });

            return data.data;
        },
    }));
</script>

<div class="flex flex-col justify-between border border-muted p-2">
    <div class="flex flex-col gap-1 border-b border-b-muted py-4">
        <b>{file.fileName}</b>
        <div class="flex items-center gap-2">
            {#if file.status == "in queue"}
                <div class="bg-green-500/10 text-green-500 px-2 flex items-center gap-1">
                    <small> Paid </small>
                    <CheckIcon size={20}/>
                </div>
            {/if}
            <small class="bg-primary/10 text-primary px-2">{file.status}</small>
            <small class="bg-primary text-primary-foreground px-2">{file.pickupCode}</small>
        </div>
    </div>

    {#if file.amount}
        <div class="border-b border-b-muted py-4">
            <h4>{formatCurrency(file.amount / 100)}</h4>
        </div>
    {/if}

    <div class="flex flex-col gap-2 py-4">
        {#if file.uploadedAt}
            <small>Uploaded at {formatDate(file.uploadedAt)}</small>
        {/if}
        {#if file.paymentCompletedAt}
            <small>Paid for on {formatDate(file.paymentCompletedAt)}</small>
        {:else}
            <small>Not paid for yet</small>
        {/if}
        {#if file.printedAt}
            <small>Printed at {formatDate(file.printedAt)}</small>
        {:else}
            <small>Not printed yet</small>
        {/if}
    </div>

    <div class="flex flex-col gap-1 mt-4">
        {#if file.status == "awaiting payment"}
            <button
                onclick={handleMakePayment}
                class="btn btn-primary w-full justify-center"
            >
                Make payment
                <CreditCardIcon />
            </button>
        {/if}
        {#if file.status != "in queue" && file.status != "printed"}
            <button
                disabled={mutation.isPending}
                onclick={(_) => mutation.mutate(file.id)}
                class="btn btn-destructive w-full"
            >
                {#if mutation.isPending}
                    <LoaderIcon class="animate-spin" />
                {:else}
                    Delete File
                    <TrashIcon />
                {/if}
            </button>
        {/if}
    </div>
</div>
