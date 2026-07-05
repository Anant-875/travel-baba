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
    <section className="w-full bg-black py-20 lg:py-24 px-5 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div
          className="
            flex
            flex-col
            lg:flex-row
            lg:justify-between
            lg:items-end
            gap-6
            mb-14
          "
        >
          <div>

            <p className="text-cyan-400 font-semibold tracking-[4px] uppercase mb-3">
              Explore India
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              Discover India's
              <br />
              Extraordinary Places
            </h2>

            <p className="text-white/70 mt-5 text-base sm:text-lg max-w-xl leading-relaxed">
              Explore ancient heritage, breathtaking mountains,
              golden deserts, sacred cities and tropical beaches
              across India.
            </p>

          </div>

          {/* See More Button */}

          <Link
            href="/where_to_go"
            className="self-start lg:self-auto"
          >
            <button
              className="
                mt-2
                lg:mt-0

                px-7
                py-3

                rounded-full

                bg-cyan-500
                hover:bg-cyan-600

                text-white
                font-semibold

                flex
                items-center
                gap-2

                transition-all
              "
            >
              See All
              <FiArrowRight />
            </button>
          </Link>

        </div>

        {/* Featured Card */}

        <div
          className="
            relative

            h-[380px]
            sm:h-[450px]
            lg:h-[500px]

            rounded-[30px]
            lg:rounded-[36px]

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
              transition
              duration-700
              group-hover:scale-105
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          {/* Tags */}

          <div className="absolute top-5 sm:top-8 left-5 sm:left-8 flex flex-wrap gap-3">

            <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-xs font-bold">
              TRENDING
            </span>

            <span
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/20
                text-white
                px-4
                py-2
                rounded-full
                text-xs
                font-bold
              "
            >
              MUST VISIT
            </span>

          </div>

          {/* Text */}

          <div
            className="
              absolute

              bottom-6
              left-6
              right-6

              sm:bottom-10
              sm:left-10

              max-w-xl
            "
          >
            <h3
              className="
                text-white
                text-3xl
                sm:text-4xl
                lg:text-5xl
                font-black
                leading-tight
                mb-4
              "
            >
              Journey Through
              <br />
              Incredible India
            </h3>

            <p
              className="
                text-white/80
                text-sm
                sm:text-base
                lg:text-lg
                leading-relaxed
                mb-6
                max-w-lg
              "
            >
              Explore ancient heritage, breathtaking mountains,
              golden deserts and tropical beaches while discovering
              the incredible diversity of India.
            </p>

            <Link href="/where_to_go">
              <button
                className="
                  px-7
                  py-3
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

        <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-10">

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
                px-5
                py-2.5

                rounded-full

                bg-white/10
                border
                border-white/10

                text-white
                text-sm

                backdrop-blur-xl

                hover:bg-cyan-600
                transition
              "
            >
              {item}
            </button>

          ))}

        </div>

        {/* Destination Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {cards.map((card) => (

            <div
              key={card.title}
              className="
                relative

                h-[300px]
                sm:h-[330px]
                lg:h-[340px]

                rounded-[28px]
                overflow-hidden

                group
                cursor-pointer

                shadow-xl
              "
            >

              <img
                src={card.image}
                alt={card.title}
                className="
                  w-full
                  h-full
                  object-cover

                  transition
                  duration-700

                  group-hover:scale-110
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">

                <span
                  className="
                    inline-block

                    px-3
                    py-1

                    rounded-full

                    bg-white/10
                    backdrop-blur-xl

                    border
                    border-white/20

                    text-white
                    text-xs
                    font-bold

                    mb-3
                  "
                >
                  {card.category}
                </span>

                <h3 className="text-white text-xl sm:text-2xl font-bold leading-tight">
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