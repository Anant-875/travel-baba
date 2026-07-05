"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function WhereToGoSection() {
  const cards = [
    {
      title: "Royal Rajasthan",
      category: "HERITAGE",
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Taste Authentic India",
      category: "FOOD",
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Himalayan Adventures",
      category: "ADVENTURE",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <section className="w-full bg-black py-24 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-14">
          <div>
            <p className="text-cyan-400 font-semibold tracking-[4px] uppercase mb-3">
              Explore India
            </p>

            <h2 className="text-5xl md:text-6xl font-black text-white">
              Discover India's
              <br />
              Extraordinary Places
            </h2>
          </div>

          <Link href="/where_to_go">
            <button
              className="
              flex items-center gap-2
              text-cyan-400
              font-bold uppercase
              hover:gap-4
              transition-all
              "
            >
              See All
              <FiArrowRight size={22} />
            </button>
          </Link>
        </div>

        {/* Featured Card */}
        <div
          className="
          relative
          h-[500px]
          rounded-[36px]
          overflow-hidden
          mb-12
          group
          shadow-2xl
          "
        >
          <img
            src="https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2000&auto=format&fit=crop"
            alt="India"
            className="
            w-full
            h-full
            object-cover
            group-hover:scale-105
            transition duration-700
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          <div className="absolute top-8 left-8 flex gap-3">
            <span className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-xs">
              TRENDING
            </span>

            <span className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-4 py-2 rounded-full font-bold text-xs">
              MUST VISIT
            </span>
          </div>

          <div className="absolute bottom-10 left-10 max-w-2xl">
            <h3 className="text-white text-5xl font-black mb-4">
              Journey Through
              <br />
              Incredible India
            </h3>

            <p className="text-white/80 text-lg mb-6">
              Explore ancient heritage, breathtaking mountains, golden deserts
              and tropical beaches.
            </p>

            <Link href="/where_to_go">
              <button
                className="
              px-7 py-3
              rounded-full
              bg-cyan-600
              text-white
              font-bold
              hover:bg-cyan-700
              transition
              "
              >
                Explore Now
              </button>
            </Link>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-4 mb-10">
          {[
            "Adventure",
            "Culture",
            "Food",
            "Nature",
            "Mountains",
            "Beaches",
          ].map((item) => (
            <button
              key={item}
              className="
              px-5 py-2.5
              rounded-full
              bg-white/10
              border border-white/10
              text-white
              backdrop-blur-xl
              hover:bg-cyan-600
              transition
              "
            >
              {item}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="
              relative
              h-[340px]
              rounded-[28px]
              overflow-hidden
              group
              shadow-xl
              cursor-pointer
              "
            >
              <img
                src={card.image}
                alt={card.title}
                className="
                w-full
                h-full
                object-cover
                group-hover:scale-110
                transition duration-700
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <span
                  className="
                  inline-block
                  px-3 py-1
                  rounded-full
                  bg-white/10
                  backdrop-blur-xl
                  border border-white/20
                  text-white
                  text-xs
                  font-bold
                  mb-3
                  "
                >
                  {card.category}
                </span>

                <h3 className="text-white text-2xl font-bold mb-3">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
