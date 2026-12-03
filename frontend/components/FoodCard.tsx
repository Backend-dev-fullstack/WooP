import Link from 'next/link';
import { Oswald, Inter } from 'next/font/google';
import { DishPublic } from '@/types/dish_type';
const oswald = Oswald({
    subsets: ['latin', 'cyrillic'],
    weight: ['500', '600', '700'],
});

const inter = Inter({
    subsets: ['latin', 'cyrillic'],
});

interface FoodCardsProps {
    dish: DishPublic;
    //onOpen: (dish: DishPublic) => void;
    mode?: 'catalog' | 'restaurant';
}
const FoodCard = ({ dish, mode = 'catalog' }: FoodCardsProps) => {
    const prices = dish.dish_variants.map((variant) => variant.price);

    const minPrice = prices.length ? Math.min(...prices) : null;

    return (
        <article
            className={`${oswald.className} flex h-full w-full min-w-0 flex-col gap-2`}
        >
            {/* Фотография */}
            <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-zinc-100">
                {dish.image_url && (
                    <img
                        src={dish.image_url}
                        alt={dish.name}
                        loading="lazy"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                        className="h-full w-full object-cover"
                    />
                )}
            </div>

            {/* Информация */}
            <div className="flex flex-col rounded-2xl border border-[#E6E5DF] bg-white p-3">
                <h3 className="line-clamp-2 h-10 text-base leading-5 font-semibold text-[#252822]">
                    {dish.name}
                </h3>

                {/* Название ресторана только в общем каталоге */}
                {mode === 'catalog' && (
                    <p className="mt-1 truncate text-xs text-[#81847B]">
                        {dish.restaurant.name}
                    </p>
                )}

                <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#252822]">
                        {minPrice !== null
                            ? `от ${minPrice.toLocaleString('ru-RU')} ₽`
                            : 'Цена не указана'}
                    </span>

                    <Link
                        href={
                            mode === 'restaurant'
                                ? `/dishes/${dish.id}?from=restaurant`
                                : `/dishes/${dish.id}`
                        }
                        aria-label={`Подробнее: ${dish.name}`}
                        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#252822] text-white"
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
};

export default FoodCard;
