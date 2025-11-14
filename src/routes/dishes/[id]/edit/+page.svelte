<script lang="ts">
    import DishForm from '$lib/components/DishForm.svelte';
	import type { DishInput } from '$lib/types/dish.js';
	import type { PageProps } from './$types';

    const { data }:PageProps = $props();
    console.log("DATA");
    
    const dish = data.dish;
    console.log(dish);
    const handleSubmit = (dish:  DishInput) => {
      console.log("redirecting...")
      console.log(dish)
        //goto('/dishes');
    }
</script>

<div class="mt-4 flex flex-col justify-center items-center">
    <h2 class="text-xl uppercase font-semibold">Sửa món</h2>
    <DishForm onSubmit={handleSubmit} actionUrl="?/edit" initialData={dish}/>
</div>
