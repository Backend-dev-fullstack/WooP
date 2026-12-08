import Link from 'next/link';

import { Restaurant } from '@/types/restaurant';

interface Props {
    restaurant: Restaurant;
    href: string;
}

export const OwnerRestaurantCard = ({ restaurant, href }: Props) => {
    return (
        <article className="flex min-w-0 flex-col gap-1.5 rounded-2xl border border-[#E6E5DF] bg-white p-1.5">
            {/* Основная информация */}
            <div className="flex min-w-0 gap-1.5">
                {/* Изображение */}
                <div className="aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-[#EEEDE7] sm:w-32">
                    {restaurant.image_url ? (
                        <img
                            src={restaurant.image_url}
                            alt={restaurant.name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-[#83847B]">
                            <span>
                                {' '}
                                {restaurant.name?.charAt(0).toUpperCase()}
                            </span>
                        </div>
                    )}
                </div>

                {/* Название и адрес */}
                <div className="flex min-w-0 flex-1 flex-col justify-between rounded-xl border border-[#E6E5DF] p-3">
                    <span className="text-xs text-[#83847B]">Ресторан</span>

                    <div className="min-w-0">
                        <h3 className="truncate text-lg font-semibold tracking-tight text-[#252621] sm:text-xl">
                            {restaurant.name}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs text-[#83847B] sm:text-sm">
                            {restaurant.address}
                        </p>
                    </div>
                </div>
            </div>

            {/* Нижняя панель */}
            <div className="grid grid-cols-2 gap-1.5">
                {/* Статус ресторана */}
                <div
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 py-3 transition-colors ${
                        restaurant.is_visible
                            ? 'border-[#D4E3D0] bg-[#F0F7ED] text-[#39843C]'
                            : 'border-[#EAD9C2] bg-[#FFF4E5] text-[#C47A16]'
                    }`}
                >
                    <span className="text-center text-xs font-medium">
                        {restaurant.is_visible
                            ? 'Виден в каталоге'
                            : 'Скрыт из каталога'}
                    </span>
                </div>

                {/* Переход к управлению */}
                <Link
                    href={`/me/restaurant/${restaurant.id}`}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#252621] px-2 py-3 text-xs font-medium text-white transition-colors hover:bg-[#3D3F37] sm:text-sm"
                >
                    Посмотреть блюда
                </Link>
            </div>
        </article>
    );
};
