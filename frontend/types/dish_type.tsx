import type { RestaurantShort } from './restaurant';

export interface DishVariant {
    id: number;
    label: string;
    value: number;
    unit: string;
    price: number;
    is_available: boolean;
    created_at: string;
}

export interface Dish {
    id: number;
    name: string;
    description: string | null;
    image_url: string | null;
    is_active: boolean;
    ingredients: string | null;
    allergens: string | null;
    restaurant_id: number;
    dish_category_id: number;
    dish_variants: DishVariant[];
}

export interface DishPublic extends Dish {
    restaurant: RestaurantShort;
}
