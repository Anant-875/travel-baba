"use client";

import { useState } from "react";
import Link from "next/link";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

import Tabs from "./Tabs";
import MegaMenu from "./MegaMenu";
import { menuData, tabs } from "../data/menuData";

export default function Header() {
  const [activeTab, setActiveTab] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 w-full z-[1000] bg-black/40 backdrop-blur-2xl border-b border-white/10"
      onMouseLeave={() => setActiveTab("")}
    >
      {/* Navbar */}

      <div className="max-w-7xl mx-auto h-16 lg:h-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Logo */}

        <Link href="/" onClick={() => setMobileOpen(false)}>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white cursor-pointer">
            Travel
            <span className="text-cyan-400">Baba</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex">
          <Tabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden h-11 w-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white transition hover:bg-white/20"
        >
          {mobileOpen ? (
            <HiOutlineXMark size={28} />
          ) : (
            <HiOutlineBars3 size={28} />
          )}
        </button>
      </div>

      {/* Desktop Mega Menu */}

      <div className="hidden lg:block">
        <MegaMenu
          activeTab={activeTab}
          menuData={menuData}
        />
      </div>

      {/* Mobile Drawer */}

      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#07111f]/95 backdrop-blur-xl border-t border-white/10 transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="py-3">

          {tabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.path}
              onClick={() => setMobileOpen(false)}
              className="block px-6 py-4 text-white text-lg font-medium border-b border-white/5 hover:bg-cyan-500 hover:text-black transition"
            >
              {tab.name}
            </Link>
          ))}

        </div>
      </div>
    </header>
  );
}
