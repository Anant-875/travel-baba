"use client";

import { useEffect, useState } from "react";
import { IoChevronForward } from "react-icons/io5";
import Link from "next/link";


export default function MegaMenu({ activeTab, menuData }) {
  const data = activeTab ? menuData[activeTab] : null;
  const categoryKeys = data ? Object.keys(data.categories) : [];

  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0] ?? "");

  useEffect(() => {
    if (categoryKeys.length > 0) {
      setSelectedCategory(categoryKeys[0]);
    }
  }, [activeTab]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!data) return null;

  const items = data.categories[selectedCategory] ?? [];

  return (
  <div
    role="region"
    aria-label={`${activeTab} menu`}
    className="
      absolute
      top-full
      left-1/2
      -translate-x-1/2
      w-[80%]
      bg-white
      rounded-b-3xl
      shadow-2xl
      border
      border-gray-200
      overflow-hidden
      z-50
    "
  >
    <div className="grid grid-cols-[280px_1fr_360px] min-h-[460px]">

      {/* LEFT COLUMN */}
      <div className="border-r border-gray-200 py-8 px-4 bg-white">

        {categoryKeys.map((category) => {
          const isSelected = selectedCategory === category;

          const buttonClass =
            `
            w-full
            flex
            items-center
            justify-between
            text-left
            px-6
            py-4
            text-[16px]
            rounded-lg
            transition-all
            duration-200
            ` +
            (isSelected
              ? "bg-gray-100 font-semibold text-black border-l-4 border-orange-500"
              : "text-gray-700 hover:bg-gray-50");

          const chevronClass =
            "transition-all duration-300 " +
            (isSelected
              ? "opacity-100 text-orange-500"
              : "opacity-0");

          return (
            <button
              key={category}
              type="button"
              onMouseEnter={() => setSelectedCategory(category)}
              onFocus={() => setSelectedCategory(category)}
              className={buttonClass}
            >
              {category}

              <IoChevronForward
                size={18}
                className={chevronClass}
              />
            </button>
          );
        })}

      </div>

      {/* CENTER COLUMN */}
      <div className="py-10 px-12">

        <p
          className="
            text-sm
            font-bold
            uppercase
            tracking-[3px]
            text-teal-700
            mb-8
          "
        >
          {selectedCategory}
        </p>

        <ul className="grid grid-cols-2 gap-x-10 gap-y-2">

          {items.map((item) => (
            <li key={item.label}>
              <Link
                href={item.slug}
                className="
                  block
                  py-3
                  text-[17px]
                  text-black
                  hover:text-orange-500
                  transition
                "
              >
                {item.label}
              </Link>
            </li>
          ))}

        </ul>

      </div>

      {/* RIGHT COLUMN */}
      <div className="flex items-center justify-center p-6">

        <div
          className="
            relative
            w-full
            h-[380px]
            overflow-hidden
            rounded-2xl
            shadow-lg
            group
          "
        >

          <img
            src={data.image}
            alt={`${activeTab} highlight`}
            className="
              w-full
              h-full
              object-cover
              transition
              duration-500
              group-hover:scale-105
            "
          />

          <div className="absolute inset-0 bg-black/25" />

          <div className="absolute bottom-6 left-6">

            <span
              className="
                bg-orange-500
                text-white
                px-3
                py-1
                rounded-md
                text-xs
                font-semibold
              "
            >
              FEATURED
            </span>

            <h3 className="text-white text-2xl font-bold mt-4">
              {activeTab}
            </h3>

            <p className="text-white mt-2 max-w-xs leading-relaxed">
              {data.tagline}
            </p>

          </div>

        </div>

      </div>

    </div>
  </div>
);
}
