'use client';

import { useState, useEffect } from 'react';
import FoodCard from '@/components/FoodCard';
import { public_api } from '@/api/axios';
import { cashedDish } from '@/lib/dish_cashe';
import type { DishPublic } from '@/types/dish_type';
import RestaurantCard from '@/components/RestaurantCard';
import { MyGrid } from '@/components/Grid';
import type { Restaurant } from '@/types/restaurant';
import { InfiniteScrollTrigger } from '@/components/utilities/InfiniteScrollTrigger';
interface Category {
    id: number;
    parent_id: number | null;
    name: string;
}

export default function Catalog() {
    const [mode, setMode] = useState<'dishes' | 'restaurants'>('dishes');

    const [activeCategory, setActiveCategory] = useState<number | null>(null);

    const [categories, setCategories] = useState<Category[]>([]);
    const [dishes, setDishes] = useState<DishPublic[]>([]);
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    useEffect(() => {
        const loadCatalog = async () => {
            try {
                const response = await public_api.get<Category[]>(
                    '/dishes/categories?limit=50&offset=0'
                );

                setCategories(response.data);

                const dish_response = await public_api.get<DishPublic[]>(
                    '/dishes/public?limit=30&offset=0'
                );

                dish_response.data.forEach((d) => {
                    cashedDish.set(d.id, d);
                });

                setDishes(dish_response.data);
            } catch (e) {
                console.error(e);
            }
        };

        loadCatalog();
    }, []);
    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const response =
                    await public_api.get<Restaurant[]>('/restaurants');

                setRestaurants(response.data);
            } catch (error) {
                console.error('Ошибка загрузки ресторанов:', error);
            }
        };

        fetchRestaurants();
    }, []);

    const filteredDishes =
        activeCategory === null
            ? dishes
            : dishes.filter((dish) => dish.dish_category_id === activeCategory);

    return (
        <section className="mx-auto w-full max-w-7xl rounded-2xl bg-[#F5F4EF] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {/* Переключатель каталогов */}
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-2xl bg-[#E7E7E0] p-1">
                <button
                    type="button"
                    onClick={() => setMode('dishes')}
                    aria-pressed={mode === 'dishes'}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                        mode === 'dishes'
                            ? 'bg-[#252822] text-white'
                            : 'text-[#81847B] hover:text-[#252822]'
                    }`}
                >
                    Блюда
                </button>

                <button
                    type="button"
                    onClick={() => setMode('restaurants')}
                    aria-pressed={mode === 'restaurants'}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                        mode === 'restaurants'
                            ? 'bg-[#252822] text-white'
                            : 'text-[#81847B] hover:text-[#252822]'
                    }`}
                >
                    Рестораны
                </button>
            </div>

            {/* Каталог блюд */}
            {mode === 'dishes' && (
                <>
                    {/* Категории */}
                    <nav
                        aria-label="Категории блюд"
                        className="mb-8 rounded-2xl bg-[#EEEFE9] p-3"
                    >
                        <div className="flex gap-2 overflow-x-auto pb-1">
                            <button
                                type="button"
                                onClick={() => setActiveCategory(null)}
                                aria-pressed={activeCategory === null}
                                className={`h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${
                                    activeCategory === null
                                        ? 'bg-[#252822] text-white'
                                        : 'bg-white text-[#252822]'
                                }`}
                            >
                                Все
                            </button>

                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveCategory(cat.id)}
                                    aria-pressed={activeCategory === cat.id}
                                    className={`h-10 shrink-0 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                                        activeCategory === cat.id
                                            ? 'bg-[#252822] text-white'
                                            : 'bg-white text-[#252822]'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </nav>

                    <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#252822]">
                        Блюда города
                    </h2>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                        {filteredDishes.map((dish) => (
                            <FoodCard
                                key={dish.id}
                                dish={dish}
                                mode="catalog"
                            />
                        ))}
                    </div>
                    <InfiniteScrollTrigger
                        onIntersect={() => console.log('hello')}
                        disabled={false}
                    />
                </>
            )}

            {/* Каталог ресторанов */}
            {mode === 'restaurants' && (
                <>
                    <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#252822]">
                        Заведения города
                    </h2>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                        {restaurants.map((restaurant) => (
                            <RestaurantCard
                                key={restaurant.id}
                                restaurant={restaurant}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
