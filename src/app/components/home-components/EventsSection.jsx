"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useState, useEffect } from "react";
import { menuData } from "@/app/data/menuData";

// Pick 3 featured events from menuData for the homepage carousel
const featuredSlugs = ["/events/diwali", "/events/sunburn", "/events/holi"];

const allEvents = Object.values(menuData["Events"].categories).flat();
const events = featuredSlugs
  .map((slug) => allEvents.find((e) => e.slug === slug))
  .filter(Boolean);

export default function EventsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % events.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = events[active];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src={current.image}
        alt={current.label}
        className="absolute inset-0 w-full h-full object-cover transition-all duration-1000"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Glow */}
      <div className="absolute top-20 right-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto h-full px-8">
        <div className="grid lg:grid-cols-2 h-full items-center gap-12 lg:gap-20 py-24 lg:py-0">

          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="uppercase tracking-[5px] text-cyan-400 mb-4 font-semibold">
              Featured Events
            </p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6">
              Celebrate
              <br />
              Incredible India
            </h2>
            <p className="text-white/80 text-lg lg:text-xl max-w-xl leading-relaxed">
              Discover extraordinary festivals, concerts,
              cultural gatherings and unforgettable moments
              happening across India.
            </p>
          </div>

          {/* EVENT CARD */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="w-full max-w-[380px] lg:max-w-[450px] min-h-[430px] lg:min-h-[560px] rounded-[40px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 lg:p-10">

              {/* Glass Decoration */}
              <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/10" />

              {/* Content */}
              <div className="relative z-10">
                <span className="inline-block px-4 py-2 rounded-full bg-cyan-500 text-white text-xs font-bold mb-6">
                  LIVE EVENT
                </span>
                <h3 className="text-white font-black text-3xl sm:text-4xl lg:text-5xl mb-5">
                  {current.label}
                </h3>
                <p className="text-white/80 text-base lg:text-lg leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Bottom Area */}
              <div className="relative z-10 mt-10">
                <Link href= '/events'>
                  <button className="inline-flex items-center gap-3 px-7 py-3 rounded-full bg-white text-black font-bold hover:gap-5 transition-all duration-300">
                    Learn More
                    <FiArrowRight />
                  </button>
                </Link>

                {/* Dots */}
                <div className="flex gap-3 mt-8">
                  {events.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActive(index)}
                      className={`h-3 w-3 rounded-full transition-all ${
                        active === index ? "bg-cyan-400 scale-125" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}