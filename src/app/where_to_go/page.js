import { menuData } from "@/app/data/menuData";
import WhereToGoCard from "../components/WhereToGoCard";

export default function WhereToGoPage() {

  const items = Object.values(
    menuData["Where To Go"].categories
  ).flat();

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="relative h-screen">

        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto px-6">

            <span className="uppercase tracking-[0.4em] text-cyan-400 text-sm">
              Travel BaBa
            </span>

            <h1 className="text-7xl md:text-8xl font-bold mt-6 max-w-5xl leading-tight">
              Explore The Most Beautiful Destinations In India
            </h1>

            <p className="text-xl text-white/70 mt-8 max-w-2xl">
              From Himalayan peaks to tropical beaches,
              discover unforgettable destinations and
              hidden gems across the country.
            </p>

          </div>

        </div>

      </section>

      {/* REGIONS */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex flex-wrap justify-center gap-5">

          {Object.keys(
            menuData["Where To Go"].categories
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
              hover:bg-cyan-500
              hover:text-black
              transition-all
              duration-300
              "
            >
              {category}
            </button>

          ))}

        </div>

      </section>

      {/* FEATURED DESTINATION */}

      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="relative h-[600px] overflow-hidden rounded-[40px]">

          <img
            src={items[0]?.image}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

          <div className="absolute left-12 bottom-12 max-w-xl">

            <span className="text-cyan-400 uppercase tracking-wider">
              Featured Destination
            </span>

            <h2 className="text-6xl font-bold mt-4">
              {items[0]?.label}
            </h2>

            <p className="text-white/70 mt-4">
              {items[0]?.description}
            </p>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-zinc-900 rounded-3xl p-8 text-center">
            <h3 className="text-4xl font-bold text-cyan-400">
              50+
            </h3>
            <p className="text-white/60 mt-2">
              Destinations
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 text-center">
            <h3 className="text-4xl font-bold text-cyan-400">
              4
            </h3>
            <p className="text-white/60 mt-2">
              Regions
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 text-center">
            <h3 className="text-4xl font-bold text-cyan-400">
              100+
            </h3>
            <p className="text-white/60 mt-2">
              Attractions
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 text-center">
            <h3 className="text-4xl font-bold text-cyan-400">
              ∞
            </h3>
            <p className="text-white/60 mt-2">
              Memories
            </p>
          </div>

        </div>

      </section>

      {/* DESTINATIONS */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-16">

          <span className="text-cyan-400 uppercase tracking-wider">
            Discover
          </span>

          <h2 className="text-6xl font-bold mt-4">
            Popular Destinations
          </h2>

          <p className="text-white/60 mt-4 text-lg">
            Handpicked places loved by travelers.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {items.map((item) => (
            <WhereToGoCard
              key={item.slug}
              item={item}
            />
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="py-24 px-6">

        <div
          className="
          max-w-7xl
          mx-auto
          rounded-[50px]
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          px-12
          py-24
          text-center
          "
        >

          <h2 className="text-6xl font-bold">
            Your Next Destination Awaits
          </h2>

          <p className="text-white/80 mt-6 text-xl">
            Start planning your perfect journey today.
          </p>

        </div>

      </section>

    </main>
  );
}