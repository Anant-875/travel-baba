"use client";

import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";

const PlanTripCard = ({ item }) => {
  return (
    <Link href={item.slug}>
      <div
        className="
        group
        relative
        h-[520px]
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-zinc-900
        cursor-pointer
        hover:-translate-y-2
        transition-all
        duration-500
        "
      >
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

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="absolute top-5 left-5">

          <span
            className="
            px-4
            py-2
            rounded-full
            bg-emerald-500/10
            border
            border-emerald-500/20
            text-emerald-300
            text-xs
            uppercase
            "
          >
            {item.quickInfo.category}
          </span>

        </div>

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

            <h2 className="text-3xl font-bold mb-3">
              {item.label}
            </h2>

            <p className="text-white/70 mb-4">
              {item.description}
            </p>

            <div className="flex gap-2 mb-5">

              <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
                {item.quickInfo.region}
              </span>

              <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
                {item.quickInfo.duration}
              </span>

            </div>

            <button
              className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-full
              bg-emerald-500
              text-black
              font-semibold
              "
            >
              Plan Now
              <IoArrowForward />
            </button>

          </div>

        </div>

      </div>
    </Link>
  );
};

export default PlanTripCard;