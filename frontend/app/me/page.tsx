'use client';

import { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthContex';
import { instance } from '@/api/axios';
import axios from 'axios';
const MePage = () => {
    const [email, setEmail] = useState('');
    const [isadmin, setAdmin] = useState('');
    const ctx = useContext(AuthContext);
    const router = useRouter();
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
                <section>
                    <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#252822]">
                        Мои рестораны
                    </h2>

                    <button
                        type="button"
                        className="flex w-full flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-[#C8CBC2] bg-white px-4 py-8 transition-colors hover:bg-[#EEEFE9]"
                    >
                        <span className="flex size-12 items-center justify-center rounded-full bg-[#EEEFE9] text-2xl text-[#252822]">
                            +
                        </span>

                        <span className="font-medium text-[#252822]">
                            Добавить ресторан
                        </span>

                        <span className="text-center text-xs text-[#81847B]">
                            Создайте страницу своего заведения
                        </span>
                    </button>
                </section>

                {/* Выход */}
                <button
                    type="button"
                    className="w-full rounded-2xl border border-[#DEDFD8] p-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
                >
                    Выйти из аккаунта
                </button>
            </div>
        </main>
    );
};

export default MePage;
