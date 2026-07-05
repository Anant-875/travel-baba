import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import ThingsCard from "../ThingsCard";

export default function ThingsToDoSection() {
  return (
    <section className="w-full bg-white py-28 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}

        <div className="flex justify-between items-end mb-14">
          <div>
            <p className="uppercase tracking-[4px] text-cyan-700 font-semibold mb-3">
              Experiences
            </p>

            <h2 className="text-6xl font-black text-slate-900">
              Things To Do
            </h2>

            <p className="text-slate-500 text-lg mt-4 max-w-xl">
              Discover unforgettable adventures,
              cultural treasures and breathtaking
              experiences across India.
            </p>
          </div>

          <Link
            href="/things_to_do"
            className="
              flex
              items-center
              gap-2
              text-cyan-700
              font-bold
              uppercase
              hover:gap-4
              transition-all
              duration-300
            "
          >
            See More
            <FiArrowRight size={22} />
          </Link>
        </div>

        {/* Cards */}

        <ThingsCard />
      </div>
    </section>
  );
}