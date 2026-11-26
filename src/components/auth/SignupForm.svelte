<script lang="ts">
    import { createForm } from "@tanstack/svelte-form";
    import FormFieldInfo from "../FormFieldInfo.svelte";
    import { createMutation } from "@tanstack/svelte-query";
    import { client } from "../../lib/api.js";
    import { signUpSchema, type SignUpSchema } from "../../lib/schemas.js";
    import { LoaderIcon } from "@lucide/svelte";
    import type { User } from "../../lib/types.js";

    type $$Props = {
        success: (user: User) => void
    }

    const { success } : $$Props = $props()

    const mutation = createMutation(() => ({
        mutationFn: async (payload: SignUpSchema) => {
            const { data, error } = await client.api.v1.auth.signup.post({
                ...payload,
            } , { fetch: { credentials: 'include' } });

            if (error)
                throw new Error(
                    typeof error.value == "string"
                        ? error.value
                        : "Something went wrong",
                );

            success(data.data)

            return data.data;
        },
    }));

    const form = createForm(() => ({
        defaultValues: {
            email: "",
            firstName: "",
            lastName: "",
            password: "",
        },
        validators: {
            onChange: signUpSchema,
        },
        async onSubmit({ value }) {
            mutation.mutate(value);
        },
    }));
</script>

<form
    onsubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
    }}
    class="w-full md:w-100 flex flex-col gap-4"
>
    {#if mutation.isError}        
        <div class="w-full bg-red-500 text-white flex items-center justify-center p-2 rounded">
            <p>{mutation.error.message}</p>
        </div>
    {/if}
    <form.Field name="firstName">
        {#snippet children(field)}
            <div class="flex flex-col gap-1">
                <input
                    id={field.name}
                    type="text"
                    class="inp"
                    placeholder="Your Firstname, e.g Ore"
                    value={field.state.value}
                    onblur={() => field.handleBlur()}
                    oninput={(e: Event) => {
                        const target = e.target as HTMLInputElement;
                        field.handleChange(target.value);
                    }}
                />
                <FormFieldInfo {field} />
            </div>
        {/snippet}
    </form.Field>
    <form.Field name="lastName">
        {#snippet children(field)}
            <div class="flex flex-col gap-1">
                <input
                    id={field.name}
                    type="text"
                    class="inp"
                    placeholder="Your Lastname, e.g Agbako"
                    value={field.state.value}
                    onblur={() => field.handleBlur()}
                    oninput={(e: Event) => {
                        const target = e.target as HTMLInputElement;
                        field.handleChange(target.value);
                    }}
                />
                <FormFieldInfo {field} />
            </div>
        {/snippet}
    </form.Field>
    <form.Field name="email">
        {#snippet children(field)}
            <div class="flex flex-col gap-1">
                <input
                    id={field.name}
                    type="email"
                    class="inp"
                    placeholder="Your Email e.g agbako@gmail.com"
                    value={field.state.value}
                    onblur={() => field.handleBlur()}
                    oninput={(e: Event) => {
                        const target = e.target as HTMLInputElement;
                        field.handleChange(target.value);
                    }}
                />
                <FormFieldInfo {field} />
            </div>
        {/snippet}
    </form.Field>
    <form.Field name="password">
        {#snippet children(field)}
            <div class="flex flex-col gap-1">
                <input
                    id={field.name}
                    type="password"
                    class="inp"
                    placeholder="Your Password"
                    value={field.state.value}
                    onblur={() => field.handleBlur()}
                    oninput={(e: Event) => {
                        const target = e.target as HTMLInputElement;
                        field.handleChange(target.value);
                    }}
                />
                <FormFieldInfo {field} />
            </div>
        {/snippet}
    </form.Field>

    <form.Subscribe>
        {#snippet children(f)}
            <div class="flex flex-col gap-4 items-center">
                <button
                    disabled={!f.canSubmit || f.isSubmitting || mutation.isPending}
                    class="btn btn-primary w-full"
                >
                    {#if mutation.isPending}
                        <LoaderIcon class="animate-spin" />
                    {:else}
                        Sign Up
                    {/if}
                </button>

                <a href="/auth/login" class="text text-primary underline"
                    >I already have an account</a
                >
            </div>
        {/snippet}
    </form.Subscribe>
</form>
