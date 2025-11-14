
import type { Dish } from '$lib/types/dish';

export async function load(){
    const res = await fetch('http://localhost:5173/api/dishes');
    if(!res.ok)
    {
        throw new Error("Failed to fetch");
    }
    const dishes = await res.json();
    return dishes;
}