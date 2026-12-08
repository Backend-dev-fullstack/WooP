'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MyGrid } from '@/components/Grid';
import FoodCard from '@/components/FoodCard';
import { useState, useEffect } from 'react';
import type { Restaurant } from '@/types/restaurant';
import type { DishPublic } from '@/types/dish_type';
import { instance } from '@/api/axios';
import FullRestaurantCard from '@/components/FullRestaurantCard';
function MeRestaurantPage() {
    const { restaurant_id } = useParams<{ restaurant_id: string }>();
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [dishes, setDishes] = useState<DishPublic[]>([]);
    useEffect(() => {
        const fetchRestaurant = async () => {
            try {
                const response = await instance.get(
                    `/me/restaurants/${restaurant_id}`
                );

                setRestaurant(response.data);
            } catch (error) {
                console.error('Ошибка загрузки ресторана:', error);
            }
        };

        fetchRestaurant();
    }, [restaurant_id]);
    useEffect(() => {
        const fetchDishes = async () => {
            try {
                const response = await instance.get<DishPublic[]>(
                    `/dishes/me/dishes/restaurant${restaurant_id}`
                );

                setDishes(response.data);
            } catch (error) {
                console.error('Ошибка загрузки блюд:', error);
            }
        };

        fetchDishes();
    }, [restaurant_id]);
    if (!restaurant) {
        return <div>Загрузка ресторана...</div>;
    }

    return (
        <main className="mx-auto w-full max-w-5xl gap-2">
            <FullRestaurantCard
                restaurant={restaurant}
                action={
                    <Link
                        href={`/me/restaurant/${restaurant.id}/edit`}
                        className="flex hidden items-center justify-center rounded-2xl bg-[#252822] p-4 text-center font-medium text-white"
                    >
                        Редактировать
                    </Link>
                }
            />
            <section className="mt-10 flex flex-col gap-5">
                <h2 className="pb-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Блюда ресторана
                </h2>

                <MyGrid>
                    {dishes.map((dish) => (
                        <FoodCard key={dish.id} dish={dish} mode="restaurant" />
                    ))}
                </MyGrid>
            </section>
        </main>
    );
}

export default MeRestaurantPage;
