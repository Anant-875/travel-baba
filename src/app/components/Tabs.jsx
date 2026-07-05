"use client";

import { useRouter } from "next/navigation";
import { tabs } from "../data/menuData";

const Tabs = ({ activeTab, setActiveTab }) => {
  const router = useRouter();

  return (
    <nav className="flex items-center gap-2" aria-label="Primary">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;

        const buttonClass =
          "relative uppercase text-sm tracking-wide px-4 py-2.5 rounded-xl font-medium transition-all duration-200 border " +
          (isActive
            ? "bg-cyan-500 text-black border-cyan-400 shadow-lg shadow-cyan-500/20"
            : "bg-black/40 text-white border-white/10 hover:bg-black/60 hover:border-white/20");

        return (
          <button
            key={tab.name}
            type="button"
            onMouseEnter={() => setActiveTab(tab.name)}
            onFocus={() => setActiveTab(tab.name)}
            onClick={() => {
              if (tab.name === "Home") {
                router.push(tab.path);
              }
            }}
            aria-expanded={tab.name !== "Home" ? isActive : undefined}
            aria-haspopup={tab.name !== "Home" ? "true" : undefined}
            className={buttonClass}
          >
            {tab.name}
          </button>
        );
      })}
    </nav>
  );
};

export default Tabs;