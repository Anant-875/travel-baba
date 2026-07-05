"use client";

import Link from "next/link";
import { RiSearch2Line } from "react-icons/ri";
import { LuHeart, LuMap } from "react-icons/lu";
import { MdLanguage } from "react-icons/md";

const ICON_BUTTON_CLASS =
  "w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-gray-300 flex items-center justify-center text-xl sm:text-2xl text-black hover:bg-cyan-500 hover:text-white transition duration-300 active:scale-95 flex-shrink-0";

export default function BannerFunctionality() {
  return (
    <div
      className="
        absolute
        z-30

        top-20
        sm:top-24

        left-1/2
        -translate-x-1/2

        lg:left-auto
        lg:right-10
        lg:translate-x-0

        w-full
        max-w-[460px]

        px-4
      "
    >
      <div
        className="
          h-20
          sm:h-24

          w-full

          rounded-full
          bg-white/90
          backdrop-blur-xl
          shadow-2xl

          flex
          items-center
          justify-between

          px-5
        "
      >
        <Link href="/search">
          <button className={ICON_BUTTON_CLASS}>
            <RiSearch2Line />
          </button>
        </Link>

        <button className={ICON_BUTTON_CLASS}>
          <LuHeart />
        </button>

        <Link href="/map">
          <button className={ICON_BUTTON_CLASS}>
            <LuMap />
          </button>
        </Link>

        <button className={ICON_BUTTON_CLASS}>
          <MdLanguage />
        </button>
      </div>
    </div>
  );
}