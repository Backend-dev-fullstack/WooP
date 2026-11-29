'use client';

import { parseMaxPostponedStateSize } from 'next/dist/server/config-shared';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { public_api } from '@/api/axios';
import type { Restaurant } from '@/types/restaurant';
import type { Dish, DishPublic } from '@/types/dish_type';
import FullRestaurantCard from '@/components/FullRestaurantCard';
import FoodCard from '@/components/FoodCard';
export default function RestuarantPage() {
    const params = useParams<{ slug: string }>();

    const [restaurant, setRestauratn] = useState<Restaurant>();
    const [dishes, setDishes] = useState<DishPublic[]>([]);
    useEffect(() => {
        const get_restaurent = async (slug: string) => {
            const response = await public_api.get(`/restaurants/${slug}`);
            setRestauratn(response.data);
        };
        get_restaurent(params.slug);
    }, [params.slug]);

    useEffect(() => {
        if (!restaurant) return;

        const getDishes = async () => {
            const response = await public_api.get<DishPublic[]>(
                `/dishes/public?restaurant_id=${restaurant.id}`
            );

            setDishes(response.data);
        };

        getDishes();
    }, [restaurant?.id]);
    if (!restaurant) {
        return <div>Загрузка...</div>;
    }
    return (
        <main className="mx-auto w-full max-w-5xl bg-[#EEEFE9] px-3 py-5">
            <FullRestaurantCard restaurant={restaurant} />

            <section id="menu" className="mt-8 scroll-mt-5">
                <h2 className="mb-4 text-2xl font-semibold text-[#252822]">
                    Меню ресторана
                </h2>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                    {dishes.map((dish) => (
                        <FoodCard key={dish.id} dish={dish} mode="restaurant" />
                    ))}
                </div>
            </section>
        </main>
    );
}
