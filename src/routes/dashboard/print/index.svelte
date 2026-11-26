<script lang="ts">
    import { CheckIcon } from "@lucide/svelte";
    import ConfirmAndPay from "../../../components/print/ConfirmAndPay.svelte";
    import SelectFileStage from "../../../components/print/SelectFileStage.svelte";
    import { printStagesStore } from "../../../lib/stores.js";
    import { PrintStages } from "../../../lib/types.js";

    const steps = [
        { step: PrintStages.SELECT , label: "Select File" },
        { step: PrintStages.CONFIRM_AND_PAY , label: "Confirm And Pay" },
    ]

</script>

<main class="size-full p-4 flex flex-col">
    <div class="p-2">
        <h1>Print New Document</h1>
    </div>
    <div class="flex-1 w-full flex items-center border-t border-muted">
        <section
            class="not-md:hidden w-75 border-r border-muted h-full flex flex-col items-center gap-4 py-8"
        >
            {#each steps as { step , label }}
                <div class={[
                    "w-full flex items-center gap-2",
                    step < $printStagesStore.currentStep && "line-through opacity-70",
                    step == $printStagesStore.currentStep && "animate-pulse",
                ]}>
                    <div class={[
                        "size-8 rounded-full flex items-center justify-center",
                        step <= $printStagesStore.currentStep ? "border border-primary" : "border border-muted",
                        step < $printStagesStore.currentStep && "bg-primary text-white",
                    ]}>
                        {#if step < $printStagesStore.currentStep}
                            <CheckIcon size={24}/>
                        {/if}
                    </div>

                    <p>{label}</p>
                </div>
            {/each}
        </section>

        <section class="flex-1 h-full flex items-center justify-center">
            {#key $printStagesStore.currentStep}
                {#if $printStagesStore.currentStep == PrintStages.SELECT}
                    <SelectFileStage />
                {/if}
                {#if $printStagesStore.currentStep == PrintStages.CONFIRM_AND_PAY}
                    <ConfirmAndPay />
                {/if}
            {/key}
        </section>
    </div>
</main>
