'use client';
import Image from 'next/image';
import { useState, useContext } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthContex';

export default function Home() {
    const inputClass =
        'w-full rounded-lg border border-neutral-400 bg-neutral-100 px-4 py-3 text-sm ' +
        'placeholder:text-neutral-500 outline-none transition ' +
        'focus:border-black focus:ring-2 focus:ring-[#F5B942]';
    const labelClass =
        'flex flex-col gap-1 text-xs font-bold uppercase tracking-wide';
    const [isLogin, setIsLogin] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const ctx = useContext(AuthContext);

    interface UserData {
        email: string;
        password: string;
    }

    const nandleAuthForm = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newUser: UserData = {
            email: email,
            password: password,
        };
        if (isLogin) {
            try {
                const request = await axios.post(
                    'http://localhost:8000/login',
                    newUser,
                    { withCredentials: true }
                );
                const {
                    tokens: { access_token },
                } = request.data;
                console.log(request.data);
                console.log('хуй');
                ctx?.setToken(access_token);
                router.replace('/me');
            } catch (error) {
                console.log(error);
            }
        } else if (!isLogin) {
            try {
                const request = await axios.post(
                    'http://localhost:8000/user',
                    newUser,
                    { withCredentials: true }
                );
                
                const {
                    tokens: { access_token },
                } = request.data;
                ctx?.setToken(access_token);
                router.replace('/me');
            } catch (error) {}
        }
    };
    return (
        <div className="flex min-h-screen w-full min-w-[300px] flex-col items-center justify-center bg-white">
            <div className="flex min-h-screen w-full items-center justify-center bg-white p-4">
                <form
                    method="post"
                    onSubmit={nandleAuthForm}
                    className="flex w-full max-w-md flex-col gap-5 rounded-2xl border border-neutral-400 bg-white p-6 md:p-8"
                >
                    <div className="flex flex-col items-center gap-3">
                        <div className="flex h-14 w-14 rotate-45 items-center justify-center rounded-md border-4 border-[#4a2a14] bg-[#F5B942]">
                            <span className="-rotate-45 text-xl font-black text-[#4a2a14]">
                                W
                            </span>
                        </div>
                        <h2 className="text-2xl font-black uppercase">Woop</h2>
                        <p className="text-center text-sm text-neutral-600">
                            {isLogin
                                ? 'Добро пожаловать!'
                                : 'Создайте аккаунт, чтобы заказывать вкусную еду'}
                        </p>
                    </div>

                    <label className={labelClass}>
                        Email
                        <input
                            type="email"
                            name="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            className={inputClass}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </label>

                    <label className={labelClass}>
                        Пароль
                        <input
                            type="password"
                            name="password"
                            required
                            minLength={8}
                            autoComplete="new-password"
                            placeholder="Минимум 8 символов"
                            className={inputClass}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </label>

                    {/* Кнопка */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-black py-3 font-black text-white uppercase transition duration-300 ease-out hover:bg-[#F5B942] hover:text-black"
                    >
                        {isLogin ? 'Войти' : 'Зарегистрироваться'}
                    </button>

                    <p className="text-center text-sm text-neutral-600">
                        {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт!'}{' '}
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            className="font-bold text-black underline"
                        >
                            {isLogin ? 'Регистрация' : 'Войти'}
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
}
