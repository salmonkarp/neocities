import Image from "next/image";
import { RealTimeClock } from "@/components/RealTimeClock";
import "./common.css";

export default function Home() {
  return (
    <div
      className="flex flex-col flex-1 items-center justify-center bg-zinc-50
        font-sans dark:bg-black"
    >
      <main
        className="flex flex-1 w-full max-w-4xl flex-col items-start
          justify-center py-32 px-16"
      >
        <div className="flex items-center gap-5 text-center">
          <div>
            <h1 className="font-bold">salmonkarp</h1>
            <h3>about</h3>
            <h3>work</h3>
            <h3>contact</h3>
          </div>
          <Image src="/clouds.jpg" alt="Clouds" height={200} width={200} />
        </div>
      </main>
      <div
        className="clock absolute left-4 top-0 justify-center text-start
          opacity-25"
      >
        <RealTimeClock />
      </div>
    </div>
  );
}
