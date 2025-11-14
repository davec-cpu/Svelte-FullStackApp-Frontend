import type { Actions } from './$types';
import type { DishInput } from '$lib/types/dish';
import { redirect } from '@sveltejs/kit';

export const actions: Actions = {
    create: async ({ request }) => {
        const formData = await request.formData();
        const data: DishInput = {
            name: String(formData.get('name')),
            price: Number(formData.get('price')),
            image: String(formData.get('image')),
            status: Boolean(formData.get('status'))
        };

        await fetch('http://localhost:5173/api/dishes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        throw redirect(303, '/dishes');
    }
};
