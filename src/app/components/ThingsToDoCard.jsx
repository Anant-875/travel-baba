"use client";

import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";

const ThingsToDoCard = ({ item }) => {
  return (
    <Link href={item.slug}>
      <div
        className="
        group
        relative
        h-[500px]
        overflow-hidden
        rounded-[32px]
        cursor-pointer
        bg-zinc-900
        border
        border-white/10
        shadow-[0_10px_40px_rgba(0,0,0,0.4)]
        hover:-translate-y-3
        hover:shadow-[0_30px_80px_rgba(0,0,0,0.6)]
        transition-all
        duration-500
        "
      >
        {/* IMAGE */}
        <img
          src={item.image}
          alt={item.label}
          className="
          w-full
          h-full
          object-cover
          group-hover:scale-110
          transition-transform
          duration-700
          "
        />

        {/* DARK OVERLAY */}
        <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black
          via-black/40
          to-transparent
          "
        />

        {/* CATEGORY BADGE */}
        <div
          className="
          absolute
          top-5
          left-5
          px-4
          py-2
          rounded-full
          backdrop-blur-xl
          bg-white/10
          border
          border-white/20
          text-white
          text-xs
          uppercase
          tracking-widest
          "
        >
          Things To Do
        </div>

        {/* CONTENT */}
        <div
          className="
          absolute
          bottom-0
          left-0
          w-full
          p-6
          "
        >
          <h2
            className="
            text-white
            text-3xl
            font-bold
            mb-3
            "
          >
            {item.label}
          </h2>

          <p
            className="
            text-white/80
            text-sm
            leading-relaxed
            mb-5
            "
          >
            {item.description}
          </p>

          <button
            className="
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-full
            bg-cyan-500
            text-black
            font-semibold
            group-hover:bg-white
            transition-all
            duration-300
            "
          >
            Explore Now
            <IoArrowForward />
          </button>
        </div>

        {/* GLOW */}
        <div
          className="
          absolute
          -bottom-20
          left-1/2
          -translate-x-1/2
          w-60
          h-60
          rounded-full
          bg-cyan-500/20
          blur-[100px]
          opacity-0
          group-hover:opacity-100
          transition
          duration-500
          "
        />
      </div>
    </Link>
  );
};

export default ThingsToDoCard;