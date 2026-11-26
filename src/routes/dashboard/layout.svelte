<script lang="ts">
    import { MenuIcon, XIcon } from "@lucide/svelte";
    import { currentUser } from "../../lib/stores.js";
    import { isActiveLink } from "sv-router";
    import LogoutButton from "../../components/auth/LogoutButton.svelte";
    import VerifyEmail from "../../components/auth/VerifyEmail.svelte";
    import { encodeEmail } from "../../lib/utils.js";

    let { children } = $props();

    let nav_open = $state(false);

    const links = [
        { label: "Home", href: "/dashboard" },
        { label: "Print", href: "/dashboard/print" },
        { label: "My History", href: "/dashboard/print-history" },
    ];
</script>

<div class="h-svh w-full flex flex-col">
    <header class="w-full flex items-center justify-between p-4">
        <h3>LPS</h3>
        <nav
            class={[
                "not-md:fixed not-md:size-full flex not-md:flex-col not-md:p-4 bg-background top-0 left-0 transition-transform z-10",
                nav_open ? "not-md:translate-x-0" : "not-md:translate-x-full",
            ]}
        >
            <div class="flex items-center justify-end md:hidden">
                <XIcon onclick={(_) => (nav_open = false)} />
            </div>

            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
                onclick={(_) => (nav_open = false)}
                class="flex-1 flex flex-col md:items-center md:flex-row gap-8 not-md:text-xl"
            >
                {#each links as { href, label }}
                    <a
                        {href}
                        {@attach isActiveLink({ className: "text-primary" })}
                        >{label}</a
                    >
                {/each}

                {#if $currentUser && $currentUser.role == "library staff"}
                    <a class="btn btn-primary" href="/dashboard/staff"
                        >Staff Dashboard</a
                    >
                {/if}
                {#if $currentUser && !$currentUser.telegramId}
                    <a
                        target="_blank"
                        class="btn btn-secondary"
                        href={`https://t.me/nacos_du_print_bot?start=authenticate_${encodeEmail($currentUser.email)}`}
                    >
                        CONNECT TO TELEGRAM
                    </a>
                {/if}
                <div class="not-md:block hidden w-full">
                    {#if $currentUser}
                        <LogoutButton class="w-full" />
                    {/if}
                </div>
            </div>
        </nav>

        <MenuIcon class="md:hidden" onclick={(_) => (nav_open = true)} />

        {#if $currentUser}
            <div
                class="not-md:hidden flex items-center gap-4 p-2 cursor-pointer"
            >
                <p>Welcome {$currentUser.firstName}</p>

                <LogoutButton />
            </div>
        {/if}
    </header>

    <div class="flex-1 w-full">
        {#if $currentUser && !$currentUser.emailVerified}
            <VerifyEmail />
        {:else}
            {@render children()}
        {/if}
    </div>
</div>
