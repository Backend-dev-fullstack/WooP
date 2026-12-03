import type { Restaurant } from '@/types/restaurant';
import { Oswald, Inter } from 'next/font/google';
import { ReactNode } from 'react';
interface FullRestaurantCardProps {
    restaurant: Restaurant;
    action?: ReactNode;
}

const oswald = Oswald({
    subsets: ['latin', 'cyrillic'],
    weight: ['500', '600', '700'],
});

export default function FullRestaurantCard({
    restaurant,
    action,
}: FullRestaurantCardProps) {
    return (
        <article className="mx-auto w-full max-w-5xl rounded-3xl border border-[#DEDFD8] bg-white p-3">
            {/* Основная сетка */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {/* Медиа-блок */}
                <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl">
                    {/* Холст */}
                    <div className="relative aspect-square w-full overflow-hidden bg-zinc-100 md:aspect-[3/4]">
                        {restaurant.image_url && (
                            <img
                                src={restaurant.image_url}
                                alt={restaurant.name}
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        )}
                    </div>

                    {/* Панель управления холстом */}
                    <div className="grid gap-1 bg-[#EEEFE9] p-1">
                        <button
                            type="button"
                            className="rounded-xl p-3 text-sm text-[#252822]"
                        >
                            Фотографии
                        </button>
                    </div>
                </div>

                {/* Информационный блок */}
                <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#DEDFD8] p-4 md:p-6">
                    <span className="text-sm text-[#81847B]">Ресторан</span>

                    {/* Название и описание */}
                    <div>
                        <h1
                            className={` ${oswald.className} text-3xl font-semibold tracking-tight text-[#252822] md:text-4xl`}
                        >
                            {restaurant.name}
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-[#81847B]">
                            {restaurant.description}
                        </p>
                    </div>

                    {/* Информация о ресторане */}
                    <div className="divide-y divide-[#DEDFD8]">
                        <div className="py-3">
                            <span className="text-sm text-[#81847B]">
                                Адрес
                            </span>

                            <p className="mt-1 font-medium text-[#252822]">
                                {restaurant.address}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Нижняя панель */}
            <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#DEDFD8] p-4">
                    <p className="text-sm text-[#81847B]">Контакты</p>

                    <p className="mt-1 text-lg font-semibold break-words text-[#252822] md:text-xl">
                        {restaurant.phone_number || 'Не указаны'}
                    </p>
                </div>
                {action ?? (
                    <a
                        href="#menu"
                        className="flex items-center justify-center rounded-2xl bg-[#252822] p-4 text-center font-medium text-white transition-colors hover:bg-zinc-700"
                    >
                        Что поесть? ↓
                    </a>
                )}
            </div>
        </article>
    );
}
