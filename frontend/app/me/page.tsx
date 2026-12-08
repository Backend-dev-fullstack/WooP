'use client';

import { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthContex';
import { instance } from '@/api/axios';
import { Restaurant } from '@/types/restaurant';
import axios from 'axios';
import { OwnerRestaurantCard } from '@/components/OwnerRestaurantCard';
const MePage = () => {
    const [email, setEmail] = useState('');
    const [isadmin, setAdmin] = useState('');
    const [restaurant, setRestaurants] = useState<Restaurant[]>([]);
    const ctx = useContext(AuthContext);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    console.log(ctx?.token);
    const refresh = async (): Promise<string> => {
        const request_ = await axios.post(
            'http://localhost:8000/refresh',
            {},
            { withCredentials: true }
        );
        const { access_token } = request_.data;
        return access_token;
    };
    useEffect(() => {
        const init = async () => {
            let accesToken = ctx?.token;
            try {
                const response = await instance.get('/me');

                console.log(response.data);
                setEmail(response.data.email);
                setAdmin(response.data.is_admin);
            } catch (error) {
                console.error('Ошибка авторизации:', error);
                router.push('/auth');
            }
        };
        init();
    }, []);
    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const response =
                    await instance.get<Restaurant[]>('/me/restaurants');

                setRestaurants(response.data);
            } catch (error) {
                console.error('Ошибка загрузки ресторанов:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRestaurants();
    }, []);
    return (
        <main className="min-h-screen w-full bg-[#F8F6EF] px-4 py-6">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
                {/* Заголовок */}
                <header>
                    <p className="mb-2 text-sm text-[#81847B]">
                        Личный кабинет
                    </p>

                    <h1 className="text-3xl font-semibold tracking-tight text-[#252822] md:text-4xl">
                        Добро пожаловать!
                    </h1>

                    <p className="mt-2 text-sm text-[#81847B]">
                        Управляйте своим профилем и заведениями.
                    </p>
                </header>

                {/* Профиль */}
                <section className="rounded-3xl border border-[#DEDFD8] bg-white p-5">
                    <div className="flex items-center gap-4">
                        {/* Аватар */}
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#EEEFE9] text-xl font-semibold text-[#252822]">
                            {email?.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                            <h2 className="font-semibold text-[#252822]">
                                Ваш профиль
                            </h2>

                            <p className="mt-1 text-sm break-all text-[#81847B]">
                                {email}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#DEDFD8] pt-4">
                        <span className="text-sm text-[#81847B]">
                            Тип аккаунта
                        </span>

                        <span className="text-sm font-medium text-[#252822]">
                            {isadmin ? 'Администратор' : 'Пользователь'}
                        </span>
                    </div>
                </section>

                {/* Рестораны */}
                <section className="w-full">
                    <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#252822]">
                        Мои рестораны
                    </h2>

                    <div className="flex w-full flex-col gap-3">
                        {restaurant.map((restaurant) => (
                            <OwnerRestaurantCard
                                key={restaurant.id}
                                restaurant={restaurant}
                                href={`/me/restaurants/${restaurant.id}`}
                            />
                        ))}

                        <button
                            type="button"
                            className="flex hidden w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#C8CBC2] bg-white px-4 py-4 text-sm font-medium text-[#252822] transition-colors hover:bg-[#EEEFE9]"
                        >
                            Добавить ресторан
                        </button>
                    </div>
                </section>

                {/* Выход */}
                <button
                    type="button"
                    className="hidden w-full rounded-2xl border border-[#DEDFD8] p-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
                >
                    Выйти из аккаунта
                </button>
            </div>
        </main>
    );
};

export default MePage;
