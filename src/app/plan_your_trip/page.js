import { menuData } from "@/app/data/menuData";
import PlanTripCard from "../components/PlanTripCard";

export default function PlanYourTripPage() {

  const items = Object.values(
    menuData["Plan Your Trip"].categories
  ).flat();

  return (
    <main className="bg-black min-h-screen text-white">

      <section className="relative h-[80vh]">

        <img
          src={items[0]?.image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto px-6">

            <span className="text-emerald-400 uppercase tracking-[0.3em]">
              Plan Your Trip
            </span>

            <h1 className="text-7xl font-bold mt-6">
              Travel Smarter,
              Travel Better
            </h1>

            <p className="text-xl text-white/70 mt-5 max-w-3xl">
              Hotels, transport, budgets and everything
              you need to plan your perfect journey.
            </p>

          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex flex-wrap justify-center gap-5">

          {Object.keys(
            menuData["Plan Your Trip"].categories
          ).map((category) => (

            <button
              key={category}
              className="
              px-8
              py-4
              rounded-full
              bg-zinc-900
              border
              border-white/10
              hover:bg-emerald-500
              hover:text-black
              transition
              "
            >
              {category}
            </button>

          ))}

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-10">

          <h2 className="text-5xl font-bold">
            Trip Planning Essentials
          </h2>

          <p className="text-white/60 mt-4">
            Everything you need before your next adventure.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {items.map((item) => (
            <PlanTripCard
              key={item.slug}
              item={item}
            />
          ))}

        </div>

      </section>

    </main>
  );
}