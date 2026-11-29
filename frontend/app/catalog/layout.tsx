import Link from "next/link";
import type { ReactNode } from "react";

export default function PublicLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-dvh bg-white">
            <header className="border-b border-zinc-100">
                <div
                    className="
                        mx-auto grid w-full max-w-7xl
                        grid-cols-1 items-center gap-4
                        px-4 py-4
                        md:grid-cols-[1fr_minmax(0,36rem)_1fr]
                        md:px-6
                        lg:px-8
                    "
                >
                    {/* Логотип слева */}
                    <Link
                        href="/"
                        className="w-fit text-2xl font-bold tracking-tight text-zinc-900"
                    >
                        WooP
                    </Link>

                    {/* Поиск по центру */}
                    <form action="/" role="search" className="w-full">
                        <input
                            type="search"
                            name="q"
                            aria-label="Поиск блюд"
                            placeholder="Найти блюдо..."
                            className="
                                h-12 w-full rounded-xl
                                bg-zinc-100 px-4
                                text-base text-zinc-900
                                outline-none
                                placeholder:text-zinc-400
                                focus-visible:ring-2
                                focus-visible:ring-zinc-400
                            "
                        />
                    </form>

                    {/* Место для профиля в будущем */}
                    <div className="hidden md:block" />
                </div>
            </header>

            <main className="w-full">
                {children}
            </main>
        </div>
    );
}