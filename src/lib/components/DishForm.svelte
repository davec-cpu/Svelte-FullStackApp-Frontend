<script lang="ts">
    import type { DishInput } from '$lib/types/dish'

    export let initialData: DishInput = {
        name: '',
        price: 0,
        image: '',
        status: true, 
    };

    export let onSubmit: (data: DishInput) => void;
    export let actionUrl: string = '?/create';

    let form: DishInput = {...initialData};

    const handleSubmit = (e: Event) => {
        // e.preventDefault();
        if(onSubmit) onSubmit(form);
    }
</script>

<div class="px-10 bg-amber-100 mt-3 py-4">
    <form on:submit={handleSubmit} method="POST" action="{actionUrl}">
        <div class="input-group">
            <label class="" for="name">Tên:</label>
            <input class="custom-input" id="name" type="text" name="name" bind:value={initialData.name} required/>
        </div>
        
        <div class="input-group">
            <label for="price">Giá:</label>
            <input class="custom-input" id="price" type="number" name="price" bind:value={initialData.price} required/>
        </div>

        <div class="input-group">
            <label for="image">Ảnh Url:</label>
            <input class="custom-input" type="text" name="image" bind:value={initialData.image} required/>
        </div>

        <div class="input-group">
            <label for="status">Trạng thái</label>
            <input id="status" type="checkbox" name="status" bind:checked={initialData.status}/>Activate
        </div>

        <div class="text-center mt-4">
            <button type="submit" class="bg-amber-500 text-amber-100 rounded-lg cursor-pointer w-full  font-medium">Lưu</button>
        </div>
    </form>
</div>
