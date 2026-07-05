import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { MdCelebration } from "react-icons/md";
import { menuData } from "@/app/data/menuData";

export default function EventsPage() {
  const allEvents = Object.values(menuData["Events"].categories).flat();

  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      {/* HERO */}
      <section className="relative h-[50vh] flex items-end pb-16">
        <img
          src={menuData["Events"].image}
          alt="Events in India"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-black/50 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <p className="uppercase tracking-[5px] text-orange-400 mb-3 font-semibold text-sm">
            Discover
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black">
            Events & Festivals
          </h1>
          <p className="text-white/70 mt-4 text-lg max-w-xl">
            {menuData["Events"].tagline} — India's most extraordinary celebrations, concerts and cultural gatherings.
          </p>
        </div>
      </section>

      {/* EVENTS GRID */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allEvents.map((item) => (
            <Link key={item.slug} href={item.slug} className="block group">
              <div className="relative h-[500px] overflow-hidden rounded-[32px] cursor-pointer bg-zinc-900 border border-white/10 hover:border-orange-500/30 hover:-translate-y-2 transition-all duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_80px_rgba(0,0,0,0.6)]">

                <img
                  src={item.image}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* CATEGORY BADGE */}
                <div className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-orange-400 text-xs uppercase tracking-widest">
                  <MdCelebration />
                  {item.quickInfo.category}
                </div>

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 w-full p-5">
                  <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-5">
                    <h2 className="text-white text-2xl font-bold mb-2">{item.label}</h2>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">{item.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 text-xs">
                        {item.quickInfo.region}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 text-xs">
                        {item.quickInfo.duration}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.highlights.slice(0, 2).map((h, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs">
                          {h}
                        </span>
                      ))}
                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-orange-500 text-black font-semibold group-hover:bg-white transition-all duration-300">
                      Explore Event
                      <IoArrowForward />
                    </button>
                  </div>
                </div>

                {/* GLOW */}
                <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-orange-500/20 blur-[120px] opacity-0 group-hover:opacity-100 transition-all duration-700" />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}