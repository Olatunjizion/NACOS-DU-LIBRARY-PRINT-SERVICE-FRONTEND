<script lang="ts">
  import { createMutation, useQueryClient } from "@tanstack/svelte-query";
  import { CheckIcon, LoaderCircleIcon } from "@lucide/svelte";
  import { client } from "../lib/api.js";

  type Props = {
    file: { id: string; fileName: string; status: string };
    deleteAfterConfirmation?: boolean;
  };

  let { file, deleteAfterConfirmation = false }: Props = $props();

  const queryClient = useQueryClient();

  const mutation = createMutation(() => ({
    mutationFn: async () => {
      const { data, error } = await client.api.v1["print-service"].files[
        "mark-as-printed"
      ]({ fileId: file.id }).patch(
        { deleteAfterConfirmation },
        { fetch: { credentials: "include" } },
      );
      if (error) throw new Error(String(error.value));
      return data.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["files"] }),
    onError: (e) => alert(e.message),
  }));

  function handleClick() {
    const msg = deleteAfterConfirmation
      ? `Mark "${file.fileName}" as printed? The file will be permanently deleted.`
      : `Mark "${file.fileName}" as printed?`;
    if (confirm(msg)) mutation.mutate();
  }
</script>

<button
  class="btn btn-primary px-3"
  title="Mark as printed"
  disabled={file.status !== "in queue" || mutation.isPending}
  onclick={handleClick}
>
  {#if mutation.isPending}
    <LoaderCircleIcon class="size-4 animate-spin" />
  {:else}
    <CheckIcon class="size-4" />
  {/if}
  <span class="hidden lg:inline">Printed</span>
</button>