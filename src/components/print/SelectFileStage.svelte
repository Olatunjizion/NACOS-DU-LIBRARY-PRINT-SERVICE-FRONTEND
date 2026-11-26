<script lang="ts">
    import { CircleXIcon, CloudUploadIcon, FileIcon } from "@lucide/svelte";
    import { createMutation } from "@tanstack/svelte-query";
    import { client } from "../../lib/api.js";
    import axios from "axios";
    import SelectFileForm from "./SelectFileForm.svelte";
    import { printStagesStore } from "../../lib/stores.js";
    import { PrintStages } from "../../lib/types.js";

    let uploadState = $state<"idle" | "uploading" | "error">("idle");

    let selectedFile = $state<File | null | undefined>(null);

    let uploadProgress = $state(0);

    let inputEl = $state<HTMLInputElement | null>(null);

    const { mutate, error } = createMutation(() => ({
        mutationFn: async (file: File) => {
            try {
                uploadState = "uploading";

                const { data: fileRecord, error: uploadError } =
                    await client.api.v1["print-service"].files[
                        "get-upload-url"
                    ].post(
                        {
                            fileName: file.name,
                            fileSize: file.size,
                            fileType: file.type as any,
                        },
                        { fetch: { credentials: "include" } },
                    );

                if (uploadError || !fileRecord)
                    throw new Error(
                        typeof uploadError.value == "string"
                            ? uploadError.value
                            : "Cloudn't Upload file.",
                    );

                const response = await axios.put(
                    fileRecord.data.presignedUploadUrl,
                    file,
                    {
                        onUploadProgress({ progress }) {
                            console.log(progress)
                            if (progress) uploadProgress = Math.floor(progress * 100);
                        },
                    },
                );

                const { data: confirmedRecord, error: confirmError } =
                    await client.api.v1["print-service"].files[
                        "confirm-upload"
                    ]({ id: fileRecord.data.fileId }).post(
                        { texture: $printStagesStore.texture },
                        { fetch: { credentials: "include" } },
                    );

                if (confirmError || !confirmedRecord)
                    throw new Error(
                        typeof confirmError.value == "string"
                            ? confirmError.value
                            : "Cloudn't Upload file.",
                    );

                uploadState = "idle";

                selectedFile = null;

                $printStagesStore.currentStep = PrintStages.CONFIRM_AND_PAY
                $printStagesStore.fileRecord = confirmedRecord.data
            } catch (error) {
                uploadState = "error";
                throw error;
            }
        },
    }));
</script>

<input
    onchange={(e) => (selectedFile = e.currentTarget.files?.[0])}
    class="hidden"
    type="file"
    accept="application/pdf,image/jpeg,image/png,/image/jpg"
    bind:this={inputEl}
/>

<div class="size-full p-4 flex flex-col gap-4">
    {#if !selectedFile}
        <div
            class="w-full flex-1 flex flex-col items-center justify-center gap-4 p-2 bg-[#F8FAFC]"
        >
            <CloudUploadIcon size={32} />

            <h3>Choose A File</h3>

            <small class="text-muted">JPEG, PNG, JPG, PDF, up to 10MB</small>

            <button
                class="btn btn-primary mt-8 w-full md:w-75"
                onclick={(_) => inputEl?.click()}
            >
                Select File
            </button>
        </div>
    {/if}

    {#if selectedFile && uploadState == "idle"}
        <div
            class="size-full flex flex-col items-center justify-center gap-4 p-2 bg-[#F8FAFC]"
        >
            <FileIcon size={32} />

            <h3 class="not-md:text-2xl text-center">{selectedFile.name}</h3>

            <small class="text-muted"
                >File picked successfully. Click the button at the bottom right
                corner to proceed with payment.</small
            >

            <SelectFileForm />

            <button
                class="btn btn-secondary mt-8 w-full md:w-75"
                onclick={(_) => inputEl?.click()}
            >
                I picked the wrong file
            </button>
        </div>
    {/if}

    {#if selectedFile && uploadState == "uploading"}
        <div
            class="size-full flex flex-col items-center justify-center gap-4 p-2 bg-[#F8FAFC]"
        >
            <CloudUploadIcon size={32} class="animate-pulse" />

            <h3 class="not-md:text-2xl text-center">
                Uploading {uploadProgress}%
            </h3>

            <div class="w-full md:w-75 border border-primary h-4">
                <div
                    style:width={uploadProgress + "%"}
                    class="bg-primary h-full"
                ></div>
            </div>
        </div>
    {/if}

    {#if selectedFile && uploadState == "error"}
        <div
            class="size-full flex flex-col items-center justify-center gap-4 p-2 bg-[#F8FAFC]"
        >
            <CircleXIcon size={32} />

            <h3 class="not-md:text-2xl text-center">Something went wrong</h3>

            {#if error}
                <small class="text-muted">{error?.message}</small>
            {/if}
        </div>
    {/if}

    <div class="w-full p-2 flex items-center justify-between">
        <div></div>

        <button
            onclick={(_) => mutate(selectedFile!)}
            disabled={!selectedFile ||
                uploadState == "uploading" ||
                !$printStagesStore.texture.trim()}
            class="btn btn-primary font-bold not-md:w-full"
        >
            {#if uploadState == "idle"}
                NEXT
            {:else if uploadState == "uploading"}
                UPLOADING...
            {:else}
                TRY AGAIN
            {/if}
        </button>
    </div>
</div>
