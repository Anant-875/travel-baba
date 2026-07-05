import { menuData } from "@/app/data/menuData";
import ThingsToDoCard from "../components/ThingsToDoCard";

export default function ThingsToDoPage() {

  const items = Object.values(
    menuData["Things To Do"].categories
  ).flat();

  return (
    <main className="bg-black min-h-screen text-white">


      {/* CATEGORY FILTERS */}

      <section className="max-w-7xl mx-auto px-6 py-12 mt-20">

        <div className="flex flex-wrap gap-4 justify-center">

          {Object.keys(
            menuData["Things To Do"].categories
          ).map((category) => (

            <button
              key={category}
              className="
              px-6
              py-3
              rounded-full
              bg-zinc-900
              border
              border-white/10
              hover:bg-cyan-500
              hover:text-black
              transition
              "
            >
              {category}
            </button>

          ))}

        </div>

      </section>

      {/* FEATURED EXPERIENCE */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <div
          className="
          relative
          overflow-hidden
          rounded-[40px]
          h-[500px]
          "
        >

          <img
            src={items[0]?.image}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

          <div className="absolute left-12 bottom-12 max-w-xl">

            <span className="text-cyan-400 uppercase tracking-wider">
              Featured Experience
            </span>

            <h2 className="text-5xl font-bold mt-4">
              {items[0]?.label}
            </h2>

            <p className="text-white/70 mt-4">
              {items[0]?.description}
            </p>

          </div>

        </div>

      </section>

      {/* CARDS */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-10">

          <h2 className="text-5xl font-bold">
            Explore Activities
          </h2>

          <p className="text-white/60 mt-3">
            Choose your next adventure.
          </p>

        </div>

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
          "
        >

          {items.map((item) => (
            <ThingsToDoCard
              key={item.slug}
              item={item}
            />
          ))}

        </div>

      </section>

      {/* BOTTOM BANNER */}

      <section className="py-24">

        <div
          className="
          max-w-7xl
          mx-auto
          px-10
          py-20
          rounded-[40px]
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          text-center
          "
        >

          <h2 className="text-5xl font-bold">
            Ready For Your Next Adventure?
          </h2>

          <p className="mt-5 text-white/80">
            Explore thousands of experiences
            curated for travelers.
          </p>
          
        </div>

      </section>

    </main>
  );
}