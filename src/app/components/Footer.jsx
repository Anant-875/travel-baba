"use client";

import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#07111f] text-white">

      <div className="max-w-7xl mx-auto px-8 py-20">

        {/* Top Row */}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">

          <div>
            <h2 className="text-5xl font-black">
              Travel
              <span className="text-cyan-500"> BaBa</span>
            </h2>

            <p className="text-white/60 mt-3 max-w-md">
              Discover incredible destinations,
              unforgettable experiences and
              plan your perfect journey across India.
            </p>
          </div>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="mt-8 md:mt-0 px-8 py-4 border border-white/20 rounded-full"
          >
            Back To Top ↑
          </button>

        </div>

        {/* Main Footer Grid */}

        <div className="grid md:grid-cols-3 gap-8">

          {/* Navigation */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-2xl font-bold mb-6">
              Explore
            </h3>

            <div className="space-y-4">

              <Link
                href="/"
                className="block hover:text-cyan-400 transition"
              >
                Home
              </Link>

              <Link
                href="/things_to_do"
                className="block hover:text-cyan-400 transition"
              >
                Things To Do
              </Link>

              <Link
                href="/where_to_go"
                className="block hover:text-cyan-400 transition"
              >
                Where To Go
              </Link>

              <Link
                href="/events"
                className="block hover:text-cyan-400 transition"
              >
                Events
              </Link>

              <Link
                href="/plan_your_trip"
                className="block hover:text-cyan-400 transition"
              >
                Plan Your Trip
              </Link>

            </div>
          </div>

          {/* Quick Links */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="space-y-4">

              <button className="block hover:text-cyan-400 transition">
                About Us
              </button>

              <button className="block hover:text-cyan-400 transition">
                Contact Us
              </button>

              <button className="block hover:text-cyan-400 transition">
                Privacy Policy
              </button>

              <button className="block hover:text-cyan-400 transition">
                Terms & Conditions
              </button>

            </div>
          </div>

          {/* Social */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-2xl font-bold mb-6">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="
                h-14 w-14
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                text-xl
                hover:bg-cyan-600
                transition
                "
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="
                h-14 w-14
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                text-xl
                hover:bg-cyan-600
                transition
                "
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="
                h-14 w-14
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                text-xl
                hover:bg-cyan-600
                transition
                "
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="
                h-14 w-14
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
                text-xl
                hover:bg-cyan-600
                transition
                "
              >
                <FaYoutube />
              </a>

            </div>

            <p className="text-white/60 mt-6">
              Stay connected for travel updates,
              destination guides and new adventures.
            </p>

          </div>

        </div>

        {/* Bottom */}

        <div
          className="
          mt-16
          pt-8
          border-t
          border-white/10
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          "
        >
          <p className="text-white/50">
            © 2026 Travel BaBa. All Rights Reserved.
          </p>

          <p className="text-white/50">
            Made with ❤️ for Travelers
          </p>
        </div>

      </div>

    </footer>
  );
}