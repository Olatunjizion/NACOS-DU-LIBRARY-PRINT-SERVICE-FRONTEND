<script lang="ts">
    import { QueryClientProvider } from '@tanstack/svelte-query';
    import { Router } from "sv-router";
    import 'sv-router/generated';
    import { queryClient } from './lib/api.js';
</script>

<QueryClientProvider client={queryClient}>
    <Router />
</QueryClientProvider>