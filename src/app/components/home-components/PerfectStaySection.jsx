"use client";

import Link from "next/link";
import { FiArrowRight, FiMapPin, FiStar } from "react-icons/fi";

export default function PerfectStaySection() {
  const stays = [
    {
      name: "Taj Lake Palace",
      location: "Udaipur",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600",
    },
    {
      name: "The Oberoi",
      location: "New Delhi",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1600",
    },
    {
      name: "Leela Palace",
      location: "Jaipur",
      image:
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600",
    },
  ];

  return (
    <section className="bg-[#f8f5ef] py-28 px-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="text-center mb-16">

          <p className="uppercase tracking-[4px] text-cyan-700 font-semibold mb-4">
            Luxury Stays
          </p>

          <h2 className="text-6xl font-black text-slate-900 mb-5">
            Find Your Perfect Stay
          </h2>

          <p className="max-w-2xl mx-auto text-slate-600 text-lg">
            From royal palaces and luxury resorts to
            mountain retreats and beachfront escapes.
          </p>

        </div>

        {/* Category Pills */}

        <div className="flex flex-wrap justify-center gap-4 mb-16">

          {[
            "Luxury Hotels",
            "Heritage Stays",
            "Beach Resorts",
            "Mountain Retreats",
          ].map((item) => (
            <button
              key={item}
              className="
              px-6 py-3
              rounded-full
              bg-white
               text-black
              shadow-md
              font-semibold
              hover:bg-cyan-600
              hover:text-white
              transition
              "
            >
              {item}
            </button>
          ))}

        </div>

        {/* Featured Hotel */}

        <div
          className="
          relative
          h-[600px]
          rounded-[40px]
          overflow-hidden
          mb-12
          group
          shadow-2xl
          "
        >
          <img
            src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2000"
            alt="featured stay"
            className="
            w-full
            h-full
            object-cover
            group-hover:scale-105
            transition duration-700
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {/* Floating Card */}

          <div
            className="
            absolute
            left-10
            bottom-10
            bg-white/10
            backdrop-blur-xl
            border
            border-white/20
            rounded-[32px]
            p-8
            max-w-md
            "
          >
            <div className="flex items-center gap-2 text-yellow-300 mb-4">
              <FiStar />
              <span>5 Star Luxury Resort</span>
            </div>

            <h3 className="text-white text-4xl font-black mb-4">
              Taj Falaknuma Palace
            </h3>

            <div className="flex items-center gap-2 text-white/80 mb-6">
              <FiMapPin />
              Hyderabad, India
            </div>

            <p className="text-white/80">
              Experience royal living in one of India’s
              most luxurious palace hotels.
            </p>
          </div>

        </div>

        {/* Hotel Cards */}

        <div className="grid md:grid-cols-3 gap-8 mb-14">

          {stays.map((stay) => (
            <div
              key={stay.name}
              className="
              bg-white
              rounded-[28px]
              overflow-hidden
              shadow-xl
              group
              "
            >
              <div className="h-72 overflow-hidden">

                <img
                  src={stay.image}
                  alt={stay.name}
                  className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  transition duration-700
                  "
                />

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {stay.name}
                </h3>

                <div className="flex items-center gap-2 text-slate-500">
                  <FiMapPin />
                  {stay.location}
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* CTA */}

        <div className="text-center">

          <Link href="/plan_your_trip">
            <button
              className="
              px-10 py-4
              rounded-full
              bg-cyan-700
              text-white
              font-bold
              inline-flex
              items-center
              gap-3
              hover:gap-5
              transition-all
              "
            >
              Explore All Stays
              <FiArrowRight />
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}