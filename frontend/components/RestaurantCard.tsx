'use client';

import Link from 'next/link';
import { Oswald } from 'next/font/google';
import type { Restaurant } from '@/types/restaurant';

const oswald = Oswald({
    subsets: ['latin', 'cyrillic'],
    weight: ['500', '600', '700'],
});

interface RestaurantCardProps {
    restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
    return (
        <article
            className={`${oswald.className} flex h-full w-full min-w-0 flex-col gap-2`}
        >
            {/* Фотография */}
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-zinc-100">
                {restaurant.image_url && (
                    <img
                        src={restaurant.image_url}
                        alt={restaurant.name}
                        loading="lazy"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                        className="h-full w-full object-cover"
                    />
                )}
            </div>

            {/* Информация */}
            <div className="flex flex-1 flex-col rounded-2xl border border-[#E6E5DF] bg-white p-3">
                <h3 className="truncate text-base font-semibold text-[#252822]">
                    {restaurant.name}
                </h3>

                {/* Краткое описание */}
                <p className="mt-1 h-4 truncate text-xs text-[#81847B]">
                    {restaurant.description}
                </p>

                {/* Адрес и переход */}
                <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="min-w-0 truncate text-sm text-[#252822]">
                        {restaurant.address}
                    </span>

                    <Link
                        href={`/restaurant/${restaurant.slug}`}
                        aria-label={`Подробнее: ${restaurant.name}`}
                        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#252822] text-white transition-colors hover:bg-zinc-700"
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                    </Link>
                </div>
            </div>
        </article>
    );
}
