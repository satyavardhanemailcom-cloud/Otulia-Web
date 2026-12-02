import React from "react";
import { Link, useParams } from "react-router-dom";

const logoSrc = "/logos/logo.png";

function Sidebar({ categories = [] }) {
  const { category, slug } = useParams();

  const navItems = [
    {
      label: "All Rankings",
      path: `/ranking/${category || "cars"}`,
      slug: undefined,
    },
    ...(categories || []).map((cat) => {
      let formattedTitle = cat.title;
      if (!formattedTitle.toLowerCase().includes("2026") && !formattedTitle.toLowerCase().includes("all")) {
        formattedTitle = `${formattedTitle} Of 2026`;
      }
      const rawType = cat.type
        ? cat.type.toLowerCase().replace(/\s+/g, "").replace(/contentcreator$/i, "contentcreators")
        : (category || "cars");
      return {
        label: formattedTitle,
        path: `/ranking/${rawType}/${cat.slug}`,
        slug: cat.slug,
      };
    })
  ];

  return (
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[260px] h-full bg-black z-40 flex-col border-r border-zinc-900 shadow-2xl select-none font-gilda">
        {/* Header Logo */}
        <div className="h-[88px] flex items-center px-6 border-b border-zinc-900/80 shrink-0">
          <Link to="/">
            <img
              className="w-[140px] h-auto object-contain transition-opacity hover:opacity-90"
              alt="Otulia Logo"
              src={logoSrc}
              title="Otulia"
            />
          </Link>
        </div>

        {/* Menu Navigation Items */}
        <nav className="ranking-sidebar-scrollbar flex-1 px-4 py-6 overflow-y-auto space-y-2.5">
          {navItems.map((item) => {
            const isActive = !slug
              ? item.slug === undefined
              : item.slug === slug;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  block
                  w-full
                  px-4
                  py-2.5
                  rounded-lg
                  font-gilda
                  text-[15px]
                  leading-snug
                  transition-all
                  duration-200
                  ${
                    isActive
                      ? "bg-gradient-to-r from-[#A3732B] via-[#8C6226] to-[#7B531E] text-white font-medium shadow-md tracking-wide"
                      : "text-zinc-200 hover:text-[#D6A125] font-normal hover:translate-x-1"
                  }
                `}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

      </aside>
  );
}

export default Sidebar;
