import Link from 'next/link';

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between bg-white p-6">
            <div /> {/* пустой блок, чтобы центр не прилип к верху */}
            <div className="flex flex-col items-center">
                <h1 className="text-[22vw] leading-none font-black">
                    {'WOOP'.split('').map((letter, i) => (
                        <span
                            key={i}
                            className="inline-block transition duration-600 ease-out hover:text-white"
                        >
                            {letter}
                        </span>
                    ))}
                </h1>
                <p className="text-sm tracking-widest uppercase">
                    ЕДА ТВОЕГО ГОРОДА.
                </p>
            </div>
            <Link
                href="/catalog"
                className="mb-10 rounded-full p-4 font-bold transition duration-800 ease-in-out select-none hover:rounded-full hover:bg-black hover:p-4 hover:px-12 hover:text-white"
            >
                Начать
            </Link>
        </main>
    );
}
