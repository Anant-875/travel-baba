import { menuData } from "@/app/data/menuData";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { pid } = await params;

  const allItems = Object.values(
    menuData["Events"].categories
  ).flat();

  const item = allItems.find(
    (item) =>
      item.slug === pid ||
      item.slug === `/events/${pid}`
  );

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}

      <section className="relative h-[75vh]">

        <img
          src={item.image}
          alt={item.label}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />

        <div className="absolute bottom-16 left-10 z-10 max-w-4xl">

          <span
            className="
            inline-block
            bg-orange-500/20
            border
            border-orange-500/30
            text-orange-400
            px-4
            py-2
            rounded-full
            text-sm
            uppercase
            tracking-widest
            "
          >
            {item.quickInfo?.category}
          </span>

          <h1 className="text-6xl font-bold mt-5">
            {item.label}
          </h1>

          <p className="text-xl text-white/80 mt-5">
            {item.description}
          </p>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT */}

          <div className="lg:col-span-2 space-y-14">

            <div>

              <h2 className="text-4xl font-bold mb-6">
                Event Overview
              </h2>

              <p className="text-white/70 text-lg leading-9">
                {item.overview}
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold mb-6">
                Event Highlights
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">

                {item.highlights?.map((highlight, index) => (
                  <div
                    key={index}
                    className="
                    bg-zinc-900
                    border
                    border-white/10
                    rounded-2xl
                    p-5
                    "
                  >
                    🎉 {highlight}
                  </div>
                ))}

              </div>

            </div>

            {/* GALLERY */}

            <div>

              <h2 className="text-4xl font-bold mb-6">
                Event Gallery
              </h2>

              <div className="grid md:grid-cols-2 gap-5">

                <img
                  src={item.image}
                  alt=""
                  className="
                  rounded-3xl
                  h-[320px]
                  w-full
                  object-cover
                  "
                />

                <img
                  src={item.image}
                  alt=""
                  className="
                  rounded-3xl
                  h-[320px]
                  w-full
                  object-cover
                  "
                />

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <div
              className="
              sticky
              top-28
              bg-zinc-900
              border
              border-white/10
              rounded-3xl
              p-8
              "
            >

              <h3 className="text-2xl font-semibold mb-8">
                Event Information
              </h3>

              <div className="space-y-6">

                <div>
                  <p className="text-white/50 text-sm uppercase">
                    Category
                  </p>

                  <p className="text-lg mt-1">
                    {item.quickInfo?.category}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-sm uppercase">
                    Region
                  </p>

                  <p className="text-lg mt-1">
                    {item.quickInfo?.region}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-sm uppercase">
                    Best Season
                  </p>

                  <p className="text-lg mt-1">
                    {item.quickInfo?.bestSeason}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-sm uppercase">
                    Duration
                  </p>

                  <p className="text-lg mt-1">
                    {item.quickInfo?.duration}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-sm uppercase">
                    Ideal For
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3">

                    {item.quickInfo?.idealFor?.map((person, index) => (
                      <span
                        key={index}
                        className="
                        bg-orange-500/10
                        border
                        border-orange-500/20
                        text-orange-300
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        "
                      >
                        {person}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}