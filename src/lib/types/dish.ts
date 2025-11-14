export type Dish = {
    id: number;
    name: string;
    status: boolean;
    image: string;
    price: number;
    sold: number | null;
}

export type DishInput = {
    name: string;
    status: boolean;
    image: string;
    price: number;
}