<script lang="ts">
	import { goto } from "$app/navigation";
	import type { Dish } from "$lib/types/dish";
    import type { PageProps } from "./$types";

    let {data}: PageProps = $props();
    let dishes: Dish[] = data.dish;

    const addNewDish = () => {
        goto('/dishes/add');
    }

    const editDish = (id: number) => {
        goto(`dishes/${id}/edit `)
    }

    const deleteDish = async(id: number) => {
        if(!confirm("Bạn có chắc muốn xóa món này không")) return;

        try{
            const res = await fetch(`http://localhost:5173/api/dishes/${id}`, {
                method: "DELETE"
            });
            if(!res.ok)
            {
                const err = await res.text();
                alert("Xóa thất bại");
                return;
            }
            dishes = dishes.filter(d => d.id !== Number(id));
        }catch(error: unknown)
        {
            console.log(error);
        }
    }
</script>

<div class="px-16 pt-8 bg-gray-200">
    <div class="flex justify-end mb-4">
        <button class="text-center bg-amber-400 p-2 rounded-sm cursor-pointer" onclick={addNewDish}>Thêm món mới</button>
    </div>
    <div class="flex justify-around">
        {#each dishes as dish}
            <div class="dish  px-4 border-amber-700 shadow-2xl">
                <div class="img mb-2">
                    <a href="#" aria-label="product-img">
                        <picture>
                            <img src="https://picsum.photos/200/250" alt="hello">
                        </picture>
                    </a>
                </div>
                <div class="text-xl font-semibold text-amber-600 mb-2">
                    {dish.name}
                </div>
                <div class="mb-2">{dish.price} VNĐ</div>
                <div class="flex justify-between mb-2">
                    <button class="bg-yellow-600 p-2 rounded-sm font-medium text-yellow-300 cursor-pointer" onclick={() => editDish(dish.id)}>Chỉnh sửa</button>
                    <button class="bg-yellow-600 p-2 rounded-sm font-medium text-yellow-300 cursor-pointer" onclick={() => deleteDish(dish.id)}>Xóa</button>                   
                </div>
                <div>Đã bán: {dish.sold}</div>
            </div>
        {/each}
    </div>
</div>