import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white ">
      <div className="h-64 w-64 border-2 border-black rounded-2xl flex flex-col justify-center items-end">
        <input className="border-black"></input>

        <button className="bg-amber-500 px-8 py-2  rounded-2xl border-2 border-amber-600 m-2
        hover:bg-amber-400">CLICK</button>

      </div>

    </div>

  );
}
