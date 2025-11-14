<script lang="ts">
    import { goto } from "$app/navigation";
    import DishForm from "$lib/components/DishForm.svelte";
    import type { DishInput } from "$lib/types/dish";

    let { form } = $props();

    const handleSubmit = (dish:  DishInput) => {
      console.log("redirecting...")
      console.log(dish)
        //goto('/dishes');
    }
</script>

<div class="mt-4 flex flex-col justify-center items-center">
  <h1 class="text-xl uppercase font-semibold">Thêm món</h1>
  <DishForm onSubmit={handleSubmit} actionUrl="?/create"></DishForm>
</div>
<!-- {#if form?.success}
  <p>Thêm thành công!</p>
{/if} -->