<script lang="ts">
    import SignupForm from "../../components/auth/SignupForm.svelte";
    import type { User } from "../../lib/types.js";

    let user = $state<User | null>(null);
</script>

<div class="h-svh w-full flex flex-col items-center justify-center gap-8 px-4">
    {#if user}
        <small>NACOS DU LIBRARY PRINT SERVICE</small>
        <h1>Account Created</h1>
        <h3 class="text-center">A verifiction email has been sent to {user.email}</h3>
    {:else}
        <div class="flex flex-col items-center">
            <small>NACOS DU LIBRARY PRINT SERVICE</small>
            <h1>Create Account</h1>
        </div>
        <SignupForm success={(v) => (user = v)} />
    {/if}
</div>
