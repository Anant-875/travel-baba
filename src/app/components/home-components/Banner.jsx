"use client";

import React from "react";
import Link from "next/link";

import TravelCard from "./TravelCard";
import BannerFunctionality from "../BannerFunctionality";

const Banner = () => {
  return (
    <section
      className="relative w-full h-screen overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          'url("https://visitabudhabi.ae/-/media/project/vad/plan-your-trip/article-hub/page-component/banner-supergraphic-image/sandboarding-at-telal-resort.jpg?rev=34e734729e7642b591bf2386000ee078&cx=0.35&cy=0.71&cw=3200&ch=2000&hash=5FBBFC02C8B746B486911910CC7F87EE")',
      }}
    >
      {/* Overlay */}

      <div className="absolute inset-0 bg-black/35" />

      {/* Search */}

      <BannerFunctionality />

      {/* Hero */}

      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col lg:flex-row items-center justify-between">
        {/* Left */}

        <div className="w-full lg:w-1/2 text-center lg:text-left pt-44 sm:pt-48 md:pt-52 lg:pt-0">
          <h1 className="text-white font-black leading-none text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl">
            Be Inspired
            <br />
            to Experience
            <br />
            India
          </h1>

          <p className="mt-6 text-white/80 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg lg:text-xl">
            Discover iconic destinations,
            luxury stays, cultural wonders,
            and unforgettable experiences
            across India.
          </p>

          <Link href="/where_to_go">
            <button className="mt-8 px-8 py-4 rounded-full bg-cyan-500 text-white font-semibold hover:scale-105 transition">
              Explore Now
            </button>
          </Link>
        </div>

        {/* Right */}

        <div className="w-full lg:w-auto flex justify-center mt-12 lg:mt-0 pb-8 lg:pb-0">
          <TravelCard />
        </div>
      </div>
    </section>
  );
};

export default Banner;
