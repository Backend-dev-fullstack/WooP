import { cashedDish } from '@/lib/dish_cashe';
import FullFoodCards from '@/components/FullFoodCarsd';
import { DishPublic } from '@/types/dish_type';
import { public_api } from '@/api/axios';
import Link from 'next/link';
interface PageProps {
    params: Promise<{
        id: string;
    }>;
    searchParams: Promise<{ from?: string }>;
}

export default async function DishPage({ params, searchParams }: PageProps) {
    const { id } = await params;
    searchParams: Promise<{ from?: string }>;
    const { from } = await searchParams;
    const mode = from === 'restaurant' ? 'restaurant' : 'catalog';
    // let dish = cashedDish.get(Number(id));

    const response = await public_api.get<DishPublic>(
        `/dishes/public/dish/${id}`
    );
    const dish = response.data;
    cashedDish.set(dish.id, dish);

    return (
        <main className="min-h-screen bg-[#F8F6EF] px-4 py-5">
            <div className="mx-auto max-w-5xl">
                <header className="mb-5 flex items-center justify-between gap-3">
                    <Link
                        href="/"
                        className="text-3xl font-bold tracking-tight text-[#252822]"
                    >
                        Woop.
                    </Link>

                    <Link
                        href="/catalog"
                        className="flex items-center gap-2 rounded-xl border border-[#DEDFD8] px-4 py-2.5 text-sm font-medium text-[#252822] transition-colors hover:bg-[#EEEFE9]"
                    >
                        <span>←</span>
                        Назад в каталог
                    </Link>
                </header>

                <FullFoodCards dish={dish} mode={mode} />
            </div>
        </main>
    );
}
