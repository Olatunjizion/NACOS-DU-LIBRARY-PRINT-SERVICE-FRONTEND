<script lang="ts">
    import { createMutation } from "@tanstack/svelte-query";
    import { client } from "../../lib/api.js";
    import { LoaderIcon } from "@lucide/svelte";
    import { currentUser } from "../../lib/stores.js";

    const mutation = createMutation(() => ({
        mutationFn: async () => {
            const { data, error } = await client.api.v1.auth[
                "resend-verification-link"
            ].get({ fetch: { credentials: "include" } });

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
    {#if mutation.isPending}
        <LoaderIcon class="animate-spin" />
        <h3>Sending verification email</h3>
    {:else if mutation.isSuccess}
        <h3>Email has been sent to {$currentUser?.email}.</h3>
    {:else if mutation.isError}
        <h3>Oop's, Something went wrong</h3>
        <p>{mutation.error.message}</p>
        <button onclick={_ => mutation.mutate()} class="btn btn-primary">Try Again</button>
    {:else}
        <h3>Your email has not been verified</h3>
        <button class="btn btn-primary" onclick={_ => mutation.mutate()}>Resend Verification Link</button>
    {/if}
</div>
