<script lang="ts">
  import { createForm } from "@tanstack/svelte-form";
  import FieldInfo from "../FormFieldInfo.svelte";
  import z from "zod";
  import { onMount } from "svelte";
  import { printStagesStore } from "../../lib/stores.js";

  const form = createForm(() => ({
    defaultValues: {
      texture: "black and white",
    },
    validators: {
      onChange: z.object({
        texture: z.enum(["black and white", "colored"]),
      }),
    },
  }));

  onMount(() => {
    form.setFieldValue('texture' , $printStagesStore.texture)

    form.store.subscribe((data) => {
      if (data.canSubmit) {
        printStagesStore.update((v) => ({
          ...v,
          texture: data.values.texture as any,
        }));
      } else {
        printStagesStore.update((v) => ({
          ...v,
          texture: "black and white",
        }));
      }
    });
  });
</script>

<form
  id="form"
  onsubmit={(e) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  }}
  class="flex items-center flex-col md:flex-row gap-4 border border-muted w-full md:w-[70%]"
>
  <form.Field name="texture">
    {#snippet children(field)}
      <div class="flex flex-col gap-1 flex-1 not-md:w-full p-2">
        <label for={field.name}>Texture</label>
        <select
          value={field.state.value}
          id={field.name}
          onchange={(e: Event) => {
            const target = e.target as HTMLInputElement;
            field.handleChange(target.value);
          }}
        >
          <option value="black and white">Black And White</option>
          <option value="colored">Colored</option>
        </select>
        <FieldInfo {field} />
      </div>
    {/snippet}
  </form.Field>
</form>
