"use client";

import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { MdCelebration } from "react-icons/md";

const EventsCard = ({ item }) => {
  return (
    <Link href={item.slug}>
      <div
        className="
        group
        relative
        h-[550px]
        overflow-hidden
        rounded-[32px]
        cursor-pointer
        bg-zinc-900
        border
        border-white/10
        hover:border-orange-500/30
        hover:-translate-y-2
        transition-all
        duration-500
        shadow-[0_10px_40px_rgba(0,0,0,0.4)]
        hover:shadow-[0_25px_80px_rgba(0,0,0,0.6)]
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
          to-transparent
          "
        />

        {/* CATEGORY BADGE */}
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
          bg-black/40
          backdrop-blur-xl
          border
          border-white/10
          text-orange-400
          text-xs
          uppercase
          tracking-widest
          "
        >
          <MdCelebration />
          {item.quickInfo?.category}
        </div>

        {/* CONTENT */}
        <div className="absolute bottom-0 left-0 w-full p-6">

          <div
            className="
            bg-black/40
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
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
              text-white/70
              text-sm
              leading-relaxed
              mb-5
              "
            >
              {item.description}
            </p>

            {/* QUICK INFO */}
            <div className="flex flex-wrap gap-2 mb-5">

              <span
                className="
                px-3
                py-1
                rounded-full
                bg-orange-500/10
                border
                border-orange-500/20
                text-orange-300
                text-xs
                "
              >
                {item.quickInfo?.region}
              </span>

              <span
                className="
                px-3
                py-1
                rounded-full
                bg-orange-500/10
                border
                border-orange-500/20
                text-orange-300
                text-xs
                "
              >
                {item.quickInfo?.duration}
              </span>

            </div>

            {/* HIGHLIGHTS */}
            <div className="flex flex-wrap gap-2 mb-5">

              {item.highlights
                ?.slice(0, 2)
                .map((highlight, index) => (
                  <span
                    key={index}
                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-white/5
                    border
                    border-white/10
                    text-white/70
                    text-xs
                    "
                  >
                    {highlight}
                  </span>
                ))}

            </div>

            {/* BUTTON */}
            <button
              className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-full
              bg-orange-500
              text-black
              font-semibold
              group-hover:bg-white
              transition-all
              duration-300
              "
            >
              Explore Event
              <IoArrowForward />
            </button>

          </div>

        </div>

        {/* GLOW EFFECT */}
        <div
          className="
          absolute
          -bottom-24
          left-1/2
          -translate-x-1/2
          w-80
          h-80
          rounded-full
          bg-orange-500/20
          blur-[120px]
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-700
          "
        />

      </div>
    </Link>
  );
};

export default EventsCard;