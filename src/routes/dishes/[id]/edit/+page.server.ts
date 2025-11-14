import type { PageServerLoad, Actions } from './$types';
import type { DishInput } from '$lib/types/dish';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
    const res = await fetch(`http://localhost:5173/api/dishes/${params.id}`);
    const dish = await res.json();
    return { dish };
};

export const actions: Actions = {
    edit: async ({ request, params }) => {
        const formData = await request.formData();
        const data: DishInput = {
            name: String(formData.get('name')),
            price: Number(formData.get('price')),
            image: String(formData.get('image')),
            status: Boolean(formData.get('status'))
        };

        await fetch(`http://localhost:5173/api/dishes/${params.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        throw redirect(303, '/dishes');
    }
};
