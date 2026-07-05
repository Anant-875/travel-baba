import { menuData } from "@/app/data/menuData";
import WhereToGoCard from "../components/WhereToGoCard";

export default function WhereToGoPage() {
  const items = Object.values(
    menuData["Where To Go"].categories
  ).flat();

  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">

      {/* HERO */}

      <section className="relative h-[65vh] sm:h-[75vh] lg:h-screen">

        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10">

            <span className="uppercase tracking-[0.35em] text-cyan-400 text-xs sm:text-sm">
              Travel BaBa
            </span>

            <h1
              className="
                mt-5
                font-bold
                leading-tight

                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                xl:text-8xl

                max-w-5xl
              "
            >
              Explore The Most Beautiful Destinations In India
            </h1>

            <p
              className="
                mt-6

                text-base
                sm:text-lg
                lg:text-xl

                text-white/70
                max-w-2xl
                leading-relaxed
              "
            >
              From Himalayan peaks to tropical beaches,
              discover unforgettable destinations and
              hidden gems across the country.
            </p>

          </div>

        </div>

      </section>

      {/* REGIONS */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-20">

        <div className="flex flex-wrap justify-center gap-4">

          {Object.keys(
            menuData["Where To Go"].categories
          ).map((category) => (

            <button
              key={category}
              className="
                px-6
                sm:px-8
                py-3
                rounded-full
                bg-zinc-900
                border
                border-white/10
                hover:bg-cyan-500
                hover:text-black
                transition-all
                duration-300
                text-sm
                sm:text-base
              "
            >
              {category}
            </button>

          ))}

        </div>

      </section>

      {/* FEATURED */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-16 lg:pb-20">

        <div className="relative h-[320px] sm:h-[450px] lg:h-[600px] rounded-[28px] lg:rounded-[40px] overflow-hidden">

          <img
            src={items[0]?.image}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

          <div
            className="
              absolute
              left-6
              bottom-6

              sm:left-10
              sm:bottom-10

              lg:left-12
              lg:bottom-12

              max-w-xl
            "
          >

            <span className="text-cyan-400 uppercase tracking-wider text-xs sm:text-sm">
              Featured Destination
            </span>

            <h2
              className="
                mt-3
                font-bold

                text-3xl
                sm:text-4xl
                lg:text-6xl
              "
            >
              {items[0]?.label}
            </h2>

            <p
              className="
                text-white/70
                mt-4
                text-sm
                sm:text-base
                lg:text-lg
              "
            >
              {items[0]?.description}
            </p>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 lg:py-10">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">

          {[
            ["50+", "Destinations"],
            ["4", "Regions"],
            ["100+", "Attractions"],
            ["∞", "Memories"],
          ].map(([value, label]) => (

            <div
              key={label}
              className="bg-zinc-900 rounded-3xl p-5 sm:p-7 text-center"
            >

              <h3 className="text-3xl sm:text-4xl font-bold text-cyan-400">
                {value}
              </h3>

              <p className="text-white/60 mt-2 text-sm sm:text-base">
                {label}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* DESTINATIONS */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">

        <div className="mb-12 lg:mb-16 text-center lg:text-left">

          <span className="text-cyan-400 uppercase tracking-wider">
            Discover
          </span>

          <h2
            className="
              mt-4
              font-bold

              text-4xl
              sm:text-5xl
              lg:text-6xl
            "
          >
            Popular Destinations
          </h2>

          <p className="text-white/60 mt-4 text-base lg:text-lg">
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

      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10">

        <div
          className="
            max-w-7xl
            mx-auto

            rounded-[28px]
            lg:rounded-[50px]

            bg-gradient-to-r
            from-cyan-500
            to-blue-600

            px-6
            sm:px-10
            lg:px-12

            py-16
            lg:py-24

            text-center
          "
        >

          <h2
            className="
              font-bold

              text-3xl
              sm:text-5xl
              lg:text-6xl
            "
          >
            Your Next Destination Awaits
          </h2>

          <p
            className="
              text-white/80

              mt-6

              text-base
              sm:text-lg
              lg:text-xl
            "
          >
            Start planning your perfect journey today.
          </p>

        </div>

      </section>

    </main>
  );
}