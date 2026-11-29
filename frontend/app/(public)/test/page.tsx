'use client'
import { useState,useEffect } from "react";
import {public_api} from'@/api/axios'

export default function TestPage() {

    useEffect(()=>{

    })

    return (
        <main className="min-h-screen bg-[#F5F4EF] px-4 py-6">
            <div className="mx-auto max-w-5xl">
                {/* Внешняя подложка карточки */}
                <article className="rounded-2xl border border-[#E6E5DF] bg-white p-2">
                    {/* Основные модули */}
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                        {/* Модуль фотографии */}
                        <div className="flex min-w-0 flex-col overflow-hidden rounded-xl">
                            {/* Область фотографии */}
                            <div className="flex aspect-[4/5] items-center justify-center bg-[#DCE5D5]">
                                Фото ресторана
                            </div>

                            {/* Переключатель режима */}
                            <button className="w-full bg-[#EAEAE4] p-3 text-sm font-medium text-[#252822]">
                                Посмотреть заведение
                            </button>
                        </div>

                        {/* Модуль информации */}
                        <div className="flex min-w-0 flex-col justify-between gap-6 rounded-xl bg-[#E0E7F1] p-4">
                            {/* Верхняя часть */}
                            <div className="rounded-lg bg-[#C9D8EA] p-3">
                                Тип заведения
                            </div>

                            {/* Центральная часть */}
                            <div className="rounded-lg bg-[#C9D8EA] p-3">
                                <h1 className="text-3xl font-bold">Название</h1>

                                <p className="mt-2 text-sm">
                                    Описание заведения
                                </p>
                            </div>

                            {/* Нижняя часть */}
                            <div className="space-y-2 rounded-lg bg-[#C9D8EA] p-3">
                                <p>Адрес</p>
                                <p>Контакты</p>
                            </div>
                        </div>
                    </div>

                    {/* Нижние элементы управления */}
                    <div className="mt-2 grid grid-cols-2 gap-2">
                        <button className="rounded-xl bg-[#EDE5D5] p-4 text-sm font-medium">
                            Как добраться?
                        </button>

                        <button className="rounded-xl bg-[#252822] p-4 text-sm font-medium text-white">
                            Что поесть?
                        </button>
                    </div>
                </article>

                {/* Меню ресторана */}
                <section className="mt-8">
                    <h2 className="text-3xl font-bold">Меню</h2>

                    {/* Категории */}
                    <nav className="my-4 flex gap-2 overflow-x-auto">
                        {['Всё', 'Кофе', 'Еда', 'Десерты'].map((category) => (
                            <button
                                key={category}
                                className="shrink-0 rounded-full border border-[#E6E5DF] bg-white px-4 py-2 text-sm whitespace-nowrap"
                            >
                                {category}
                            </button>
                        ))}
                    </nav>

                    {/* Каталог блюд */}
                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((id) => (
                            <article
                                key={id}
                                className="flex min-w-0 flex-col gap-2"
                            >
                                <div className="flex aspect-square items-center justify-center rounded-2xl bg-[#DCE5D5]">
                                    Фото
                                </div>

                                <div className="rounded-2xl border border-[#E6E5DF] bg-white p-3">
                                    <h3 className="font-semibold">
                                        Блюдо {id}
                                    </h3>

                                    <div className="mt-2 flex items-center justify-between">
                                        <span>Цена</span>

                                        <button className="rounded-full bg-[#252822] px-3 py-1 text-white">
                                            ↗
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
