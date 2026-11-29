'use client';

import { useState, useEffect } from 'react';
import FoodCard from '@/components/FoodCard';
import { public_api } from '@/api/axios';
import { cashedDish } from '@/lib/dish_cashe';
import type { DishPublic } from '@/types/dish_type';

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

    useEffect(() => {
        const loadCatalog = async () => {
            try {
                const response = await public_api.get<Category[]>(
                    '/dishes/categories?limit=50&offset=0'
                );

                setCategories(response.data);

                const dish_response = await public_api.get<DishPublic[]>(
                    '/dishes/public?limit=10&offset=0'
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
                </>
            )}

            {/* Каталог ресторанов */}
            {mode === 'restaurants' && (
                <>
                    <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#252822]">
                        Заведения города
                    </h2>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                        {/* Временные карточки ресторанов */}
                        {[1, 2, 3, 4].map((id) => (
                            <article
                                key={id}
                                className="min-w-0 rounded-2xl border border-[#DEDFD8] bg-white p-1.5"
                            >
                                <div className="aspect-[3/4] w-full rounded-xl bg-[#EEEFE9]" />

                                <div className="space-y-2 p-3">
                                    <p className="text-xs text-[#81847B]">
                                        Заведение
                                    </p>

                                    <h3 className="font-semibold text-[#252822]">
                                        Ресторан {id}
                                    </h3>

                                    <div className="flex items-center justify-between border-t border-[#DEDFD8] pt-3">
                                        <span className="text-sm text-[#81847B]">
                                            Смотреть меню
                                        </span>

                                        <span className="text-xl text-[#252822]">
                                            ↗
                                        </span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
