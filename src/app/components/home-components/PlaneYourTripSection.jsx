"use client";

import Link from "next/link";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";

export default function PlanYourTripSection() {
  const itineraries = [
    {
      title: "Golden Triangle Journey",
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1400",
      days: "5 Days",
      spots: "8 Places",
    },

    {
      title: "Himalayan Escape",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1400",
      days: "7 Days",
      spots: "12 Places",
    },

    {
      title: "Kerala Backwaters",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1400",
      days: "4 Days",
      spots: "6 Places",
    },
  ];

  return (
    <section
      className="
      relative
      overflow-hidden
      py-28
      bg-gradient-to-br
      from-emerald-950
      via-teal-900
      to-cyan-900
      "
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-96 w-96 bg-cyan-500/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 bg-emerald-500/20 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-center">

          {/* Left Side */}
          <div>

            <p className="uppercase tracking-[4px] text-cyan-300 font-semibold mb-5">
              Travel Planning
            </p>

            <h2 className="text-white text-6xl font-black leading-tight mb-8">
              Plan Your
              <br />
              Dream Trip
            </h2>

            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Discover curated itineraries, hidden gems,
              luxury stays and unforgettable journeys across India.
            </p>

            <Link href="/plan_your_trip">
              <button
                className="
                flex items-center gap-3
                text-cyan-300
                font-bold
                uppercase
                hover:gap-5
                transition-all
                "
              >
                See All Itineraries
                <FiArrowRight size={22} />
              </button>
            </Link>

          </div>

          {/* Cards */}
          <div className="flex gap-8 overflow-x-auto scrollbar-hide pb-4">

            {itineraries.map((trip) => (
              <div
                key={trip.title}
                className="
                min-w-[380px]
                rounded-[32px]
                overflow-hidden
                bg-white
                shadow-2xl
                group
                cursor-pointer
                "
              >
                <div className="h-[260px] overflow-hidden">

                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-110
                    transition
                    duration-700
                    "
                  />

                </div>

                <div className="p-8">

                  <h3 className="text-3xl font-bold text-slate-900 mb-8">
                    {trip.title}
                  </h3>

                  <div className="flex gap-8 text-slate-500">

                    <div className="flex items-center gap-2">
                      <FiCalendar />
                      <span>{trip.days}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <IoLocationOutline />
                      <span>{trip.spots}</span>
                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}