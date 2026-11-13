'use client';

import { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthContex';
import { instance } from '@/api/axios';
import axios from 'axios';
const MePage = () => {
    const [email, setEmail] = useState('');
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
            } catch (error) {
                console.error('Ошибка авторизации:', error);
                router.push('/auth');
            }
        };
        init();
    }, []);
    return (
        <div className="itmes-center flex min-h-screen w-full min-w-[300px] flex-col bg-white">
            <div className="flex flex-col items-start">
                <h1 className="text-2xl font-black uppercase">
                    Добро пожаловать!
                </h1>
                <span className="text-grey font-bold"> {email}</span>
                <div className="flex items-center justify-center">
                    <button className="rounded-lg border-[#8CA235 bn ] bg-[#6C7E26] px-4 py-2">
                        +
                    </button>
                </div>
            </div>

            <button className="font-bold text-red-700">Выйти</button>
        </div>
    );
};

export default MePage;
