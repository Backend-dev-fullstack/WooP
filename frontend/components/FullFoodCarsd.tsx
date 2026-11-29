'use client';

import { useState } from 'react';
import type { DishPublic } from '@/types/dish_type';
import Link from 'next/link';
interface FullFoodCardsProps {
    dish: DishPublic;
    mode?: 'restaurant' | 'catalog';
}

export default function FullFoodCards({
    dish,
    mode = 'catalog',
}: FullFoodCardsProps) {
    const prices = dish.dish_variants.map((variant) => variant.price);

    const minPrice = prices.length ? Math.min(...prices) : null;
    const [showIngredients, setShowIngredients] = useState(false);
    console.log('Блюдо:', dish);
    console.log('Состав:', dish.ingredients);
    console.log('Аллергены:', dish.allergens);
    return (
        <article className="mx-auto w-full max-w-5xl rounded-3xl border border-[#DEDFD8] bg-white p-3">
            {/* Основная сетка */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {/* Медиа-блок */}
                {/* Медиа-блок */}
                <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl">
                    {/* Холст */}
                    <div className="relative aspect-square overflow-hidden bg-zinc-100 md:aspect-[3/4]">
                        {showIngredients ? (
                            <div className="absolute inset-0 overflow-y-auto bg-[#EEEFE9] p-5 md:p-6">
                                {/* Состав */}
                                <h2 className="text-2xl font-semibold text-[#252822]">
                                    Состав
                                </h2>

                                <p className="mt-4 text-sm leading-relaxed break-words whitespace-pre-line text-[#252822]">
                                    {dish.ingredients ||
                                        'Информация о составе не предоставлена'}
                                </p>

                                {/* Аллергены */}
                                <div className="mt-6 border-t border-[#CDD0C5] pt-5">
                                    <h3 className="text-lg font-semibold text-[#252822]">
                                        Аллергены
                                    </h3>

                                    <p className="mt-3 text-sm leading-relaxed break-words whitespace-pre-line text-[#81847B]">
                                        {dish.allergens ||
                                            'Информация об аллергенах не предоставлена'}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            dish.image_url && (
                                <img
                                    src={dish.image_url}
                                    alt={dish.name}
                                    className="h-full w-full object-cover"
                                />
                            )
                        )}
                    </div>

                    {/* Панель управления холстом */}

                    {/* Панель управления холстом */}
                    <div className="grid grid-cols-1 gap-1 bg-[#EEEFE9] p-1">
                        <button
                            type="button"
                            onClick={() => setShowIngredients((prev) => !prev)}
                            className="rounded-xl p-3 text-sm text-[#252822]"
                        >
                            {showIngredients
                                ? 'Вернуться к фото'
                                : 'Посмотреть состав'}
                        </button>
                    </div>
                </div>

                {/* Информационный блок */}
                <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#DEDFD8] p-4 md:p-6">
                    {/* Ресторан */}
                    <span className="text-sm text-[#81847B]">
                        {dish.restaurant.name}
                    </span>

                    {/* Название и описание */}
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-[#252822] md:text-4xl">
                            {dish.name}
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-[#81847B]">
                            {dish.description}
                        </p>
                    </div>

                    {/* Варианты блюда */}
                    <div className="divide-y divide-[#DEDFD8]">
                        {dish.dish_variants.map((variant) => (
                            <div
                                key={variant.id}
                                className="flex items-center justify-between gap-3 py-3 text-[#252822]"
                            >
                                <span>
                                    {variant.value} {variant.unit}
                                </span>

                                <span className="font-semibold">
                                    {variant.price} ₽
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Нижняя панель */}
            <div className="mt-3 grid grid-cols-2 gap-3">
                {/* Минимальная стоимость */}
                <div className="rounded-2xl border border-[#DEDFD8] p-4">
                    <p className="text-sm text-[#81847B]">Стоимость</p>

                    <p className="mt-1 text-xl font-semibold text-[#252822] md:text-2xl">
                        {minPrice !== null ? `от ${minPrice} ₽` : 'Нет цены'}
                    </p>
                </div>

                {/* Переход к ресторану */}
                <Link
                    className="rounded-2xl bg-[#252822] p-4 font-medium text-white transition-colors hover:bg-zinc-700"
                    href={
                        mode === 'restaurant'
                            ? `/restaurant/${dish.restaurant.slug}#menu`
                            : `/restaurant/${dish.restaurant.slug}`
                    }
                >
                    {mode === 'restaurant' ? '← Назад к меню' : 'Где это? ↗'}
                </Link>
            </div>
        </article>
    );
}
