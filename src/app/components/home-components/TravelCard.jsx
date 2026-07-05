"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TravelCard() {
  const images = [
    "https://images.unsplash.com/photo-1504783124764-46ceed8f15be?q=80&w=755&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1471&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1661962542692-4fe7a4ad6b54?q=80&w=1471&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?q=80&w=1470&auto=format&fit=crop",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="
        w-full
        max-w-[380px]
        lg:w-[380px]
        mt-8
        lg:mt-24
        space-y-4
      "
    >
      {/* Main Card */}

      <div
        className="
          bg-black/45
          backdrop-blur-xl
          border
          border-white/20
          rounded-3xl
          p-4
          shadow-2xl

          flex
          justify-between
          gap-4
        "
      >
        <div className="flex flex-col justify-between flex-1">
          <div>
            <span className="bg-white text-black text-xs font-semibold px-3 py-1 rounded-full">
              Must-See
            </span>

            <h2 className="text-white text-2xl lg:text-3xl font-bold mt-4 leading-tight">
              Land of
              <br />
              Timeless Wonders
            </h2>
          </div>

          <p className="text-white text-xl font-bold mt-6">
            {currentImage + 1} / {images.length}
          </p>
        </div>

        <div className="w-[120px] h-[120px] sm:w-[140px] sm:h-[130px] rounded-2xl overflow-hidden flex-shrink-0">
          <img
            src={images[currentImage]}
            alt="Destination"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Bottom Cards - Desktop Only */}

      <div className="hidden lg:grid grid-cols-2 gap-4">
        {/* Hotels */}

        <div className="relative h-36 rounded-2xl overflow-hidden group">
          <img
            src="https://media.istockphoto.com/id/520136175/photo/hotel-bedroom-in-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=DIDQO2NYOk-OsV6Z7-K5PtGkd4PUMl5UEZENNAR2m1M="
            alt="Hotels"
            className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/35" />

          <h3 className="absolute bottom-3 left-3 text-white font-bold text-xl">
            HOTELS
          </h3>
        </div>

        {/* Map */}

        <Link href="/map">
          <div className="relative h-36 rounded-2xl overflow-hidden group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1538514860079-8443cff3cb21?w=600&auto=format&fit=crop&q=60"
              alt="Map"
              className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/35" />

            <h3 className="absolute bottom-3 left-3 text-white font-bold text-xl">
              MAP
            </h3>
          </div>
        </Link>
      </div>
    </div>
  );
}