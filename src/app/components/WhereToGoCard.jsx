"use client";

import Link from "next/link";
import { IoArrowForward, IoLocationSharp } from "react-icons/io5";

const WhereToGoCard = ({ item }) => {
  return (
    <Link href={item.slug}>
      <div
        className="
        group
        relative
        h-[550px]
        overflow-hidden
        rounded-[36px]
        cursor-pointer
        bg-zinc-950
        border border-white/10
        hover:border-cyan-500/30
        shadow-[0_15px_50px_rgba(0,0,0,0.5)]
        hover:shadow-[0_30px_90px_rgba(0,0,0,0.7)]
        transition-all
        duration-500
        "
      >
        {/* IMAGE */}
        <img
          src={item.image}
          alt={item.label}
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          group-hover:scale-110
          transition-transform
          duration-700
          "
        />

        {/* OVERLAY */}
        <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black
          via-black/40
          to-black/10
          "
        />

        {/* TOP BADGE */}
        <div
          className="
          absolute
          top-5
          left-5
          flex
          items-center
          gap-2
          px-4
          py-2
          rounded-full
          backdrop-blur-xl
          bg-black/30
          border
          border-white/20
          text-white
          text-xs
          uppercase
          tracking-widest
          "
        >
          <IoLocationSharp />
          Destination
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
          <div
            className="
            backdrop-blur-xl
            bg-white/10
            border
            border-white/10
            rounded-3xl
            p-6
            "
          >
            <h2
              className="
              text-white
              text-4xl
              font-bold
              mb-3
              "
            >
              {item.label}
            </h2>

            <p
              className="
              text-white/75
              leading-relaxed
              text-sm
              "
            >
              {item.description}
            </p>

            <div
              className="
              mt-5
              flex
              items-center
              justify-between
              "
            >
              <span
                className="
                text-cyan-400
                text-sm
                font-medium
                tracking-wide
                "
              >
                Discover More
              </span>

              <button
                className="
                w-12
                h-12
                rounded-full
                bg-cyan-500
                text-black
                flex
                items-center
                justify-center
                group-hover:translate-x-1
                transition-all
                duration-300
                "
              >
                <IoArrowForward size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* GLOW EFFECT */}
        <div
          className="
          absolute
          bottom-0
          left-1/2
          -translate-x-1/2
          w-72
          h-72
          rounded-full
          bg-cyan-500/20
          blur-[120px]
          opacity-0
          group-hover:opacity-100
          transition
          duration-700
          "
        />
      </div>
    </Link>
  );
};

export default WhereToGoCard;