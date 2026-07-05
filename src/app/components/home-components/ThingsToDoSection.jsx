import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import ThingsCard from "../ThingsCard";

export default function ThingsToDoSection() {
  return (
    <section className="w-full bg-white py-20 lg:py-28 px-5 md:px-8 overflow-hidden">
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

            <p className="uppercase tracking-[4px] text-cyan-700 font-semibold mb-3">
              Experiences
            </p>

            <h2
              className="
                text-4xl
                sm:text-5xl
                lg:text-6xl
                font-black
                text-slate-900
                leading-tight
              "
            >
              Things To Do
            </h2>

            <p
              className="
                text-slate-500
                text-base
                sm:text-lg
                mt-5
                max-w-xl
                leading-relaxed
              "
            >
              Discover unforgettable adventures,
              cultural treasures and breathtaking
              experiences across India.
            </p>

          </div>

          {/* Mobile + Desktop Button */}

          <Link
            href="/things_to_do"
            className="self-start lg:self-auto"
          >
            <button
              className="
                mt-2
                lg:mt-0

                px-7
                py-3

                rounded-full

                bg-cyan-600
                hover:bg-cyan-700

                text-white
                font-bold

                flex
                items-center
                gap-2

                transition-all
                duration-300

                hover:gap-4
              "
            >
              See More
              <FiArrowRight size={22} />
            </button>
          </Link>

        </div>

        {/* Cards */}

        <ThingsCard />

      </div>
    </section>
  );
}