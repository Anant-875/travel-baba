"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const places = [
  {
    id: "01",
    placeSlug: "/culture",
    tag: "Immerse Yourself In Culture",
    cardImage:
      "https://images.unsplash.com/photo-1649074705058-9d1579429e37?q=80&w=1025&auto=format&fit=crop",
  },
  {
    id: "02",
    placeSlug: "/adventure",
    tag: "Chase Your Next Adventure",
    cardImage:
      "https://images.unsplash.com/photo-1683537233481-02a3391edfb5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "03",
    placeSlug: "/nature",
    tag: "Nature & Wildlife",
    cardImage:
      "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=1470&auto=format&fit=crop",
  },
];

export default function ThingsCard() {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {places.map((place) => (
        <Link
          key={place.id}
          href={place.placeSlug}
          className="block"
        >
          <div
            className="
              relative
              h-[520px]
              rounded-[32px]
              overflow-hidden
              group
              cursor-pointer
              shadow-xl
            "
          >
            {/* Image */}

            <img
              src={place.cardImage}
              alt={place.tag}
              className="
                w-full
                h-full
                object-cover
                group-hover:scale-110
                transition
                duration-700
              "
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

            {/* Number */}

            <div
              className="
                absolute
                top-6
                left-6
                h-14
                w-14
                rounded-full
                bg-white/15
                backdrop-blur-md
                border
                border-white/20
                flex
                items-center
                justify-center
                text-white
                font-bold
              "
            >
              {place.id}
            </div>

            {/* Content */}

            <div className="absolute bottom-8 left-8 right-8">
              <span
                className="
                  inline-block
                  bg-white/15
                  backdrop-blur-md
                  border
                  border-white/20
                  text-white
                  text-xs
                  font-semibold
                  px-4
                  py-2
                  rounded-full
                  mb-4
                "
              >
                FEATURED EXPERIENCE
              </span>

              <h3
                className="
                  text-white
                  text-4xl
                  font-black
                  leading-tight
                  mb-4
                "
              >
                {place.tag}
              </h3>

              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-cyan-300
                  font-semibold
                "
              >
                Explore Now
                <FiArrowRight />
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}