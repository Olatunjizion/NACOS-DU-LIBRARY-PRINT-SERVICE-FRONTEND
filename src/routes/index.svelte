<script>
    import { createQuery } from "@tanstack/svelte-query";
    import { client } from "../lib/api.js";
    import { LoaderIcon } from "@lucide/svelte";
    import { currentUser } from "../lib/stores.js";

    const query = createQuery(() => ({
        queryKey: ["auth-current-user"],
        queryFn: async () => {
            const {data , error} = await client.api.v1.auth.me.get({
                fetch: { credentials: "include" },
            });

            if(error) throw new Error(error.value)

            currentUser.set(data.data)

            return data.data
        },
        staleTime: 10 * 60 * 1000,
    }));
</script>

<div
    class="w-full h-svh flex flex-col items-center justify-center gap-4 md:gap-8 px-4"
>
    <div class="gradient-bg px-4">
        <p>NACOS DU LIBRARY PRINT SERVICE</p>
    </div>

    <h1 class="text-center">
        <span class="text-primary">Upload, Pay and Pick up.</span> <br />
        Stop looking for flashdrive!
    </h1>

    <h4 class="text-center">
        NACOS DU Library Print Service is here for your printing needs.
    </h4>

    <a
    href={query.isSuccess && query.data ? "/dashboard" : "/auth/login"}
    class={[
        "btn btn-primary w-full md:w-75",
        query.isPending && "pointer-events-none opacity-50"
    ]}
    >
        {#if query.isPending}
            <LoaderIcon class="animate-spin"/>
            {:else if query.isSuccess}
            Go To Dashboard
            {:else}
            Login
        {/if}
    </a>
</div>
