import Link from "next/link";
import InfoModal from "./InfoModal";
import MenuModal from "../experiments/MenuModal";

const isDev = process.env.NODE_ENV === "development";

export default function Hero() {
  return (
    <div className="flex flex-row items-center justify-between m-w-3xl gap-6 mx-8 mb-8">
      <div className="h-36 flex flex-col items-start justify-center ">
        <h1 className="mb-2 font-semibold">UI Kitchen</h1>
        <p className="font-normal text-gray-500 max-w-prose">A collection of UI experiments from across the web.</p>
      </div>                  
      <div className="flex flex-row gap-6">
        {isDev && (
          <>
            <Link className="rounded bg-white p-3 text-base" href="/dev">
              Dev mode
            </Link>
           <MenuModal />
          </>
        )}
          <InfoModal />
      </div>
    </div>
  );
}
