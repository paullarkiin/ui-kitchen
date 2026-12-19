import Link from "next/link";
import InfoModal from "./InfoModal";
import MenuModal from "../experiments/MenuModal";

const isDev = process.env.NODE_ENV === "development";

export default function Hero() {
  return (
    <div className="flex flex-row items-center justify-between m-w-3xl gap-6 mx-8 mb-8">
      <div className="h-36 flex flex-col items-start justify-center ">
        <p className="mb-2 ">UI Kitchen</p>
        <p>A collection of UI experiments from across the web</p>
      </div>
      <div className="flex flex-row gap-6">
        {isDev && (
          <>
            <Link className="rounded bg-[#f4f4f4] p-3 text-base" href="/dev">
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
