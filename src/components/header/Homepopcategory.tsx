
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { categoryList } from "@/src/api/categoryApi";
import {
  TextAlignJustify,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  LayoutGrid,
} from "lucide-react";

const Homepopcategory = () => {
  const [activeCategory, setActiveCategory] = useState(
    categoryList[0]?.id ?? 1
  );

  const selectedCategory = categoryList.find(
    (cat) => cat.id === activeCategory
  );

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Browse categories"
          className="hidden lg:flex items-center justify-center
            xl:-ml-4 h-10 w-10 rounded-lg
            text-white hover:text-[#1B5DD5]
            hover:bg-blue-50 transition-all duration-300"
        >
          <TextAlignJustify size={25} strokeWidth={1.8} />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        side="bottom"
        sideOffset={12}
        className="w-[min(760px,calc(100vw-24px))]
          p-0 overflow-hidden rounded-xl border border-gray-100
          bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
      >
        <div className="flex flex-col">

          {/* HEADER */}
          <div className="flex items-center justify-between
            px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-blue-50
                flex items-center justify-center">
                <LayoutGrid size={18} className="text-[#1B5DD5]" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Explore Categories
                </h3>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  Find everything you need
                </p>
              </div>
            </div>

            <span className="text-[10px] font-medium
              text-gray-400 uppercase tracking-wider">
              {categoryList.length} Categories
            </span>
          </div>

          {/* CATEGORY CONTENT */}
          <div className="grid grid-cols-1 sm:grid-cols-[245px_1fr]">

            {/* LEFT CATEGORY LIST */}
            <div className="bg-gray-50/80 p-3
              sm:border-r border-gray-100
              max-h-[190px] sm:max-h-[410px]
              overflow-y-auto
              grid grid-cols-2 sm:grid-cols-1
              gap-1 content-start"
            >
              {categoryList.map((cat) => {
                const isActive = activeCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveCategory(cat.id)}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center gap-3
                      text-left p-2.5 rounded-lg
                      transition-all duration-200 group
                      ${
                        isActive
                          ? "bg-white shadow-sm text-[#1B5DD5]"
                          : "text-gray-600 hover:bg-white hover:text-[#1B5DD5]"
                      }`}
                  >
                    <div className={`relative shrink-0
                      h-10 w-10 rounded-lg overflow-hidden
                      border transition-colors
                      ${
                        isActive
                          ? "border-blue-100"
                          : "border-gray-100"
                      }`}
                    >
                      <Image
                        src={cat.image}
                        alt={cat.category}
                        fill
                        sizes="40px"
                        className="object-cover transition-transform
                          duration-300 group-hover:scale-110"
                      />
                    </div>

                    <span className={`flex-1 text-[11px] sm:text-xs
                      leading-4 ${
                        isActive
                          ? "font-semibold"
                          : "font-medium"
                      }`}
                    >
                      {cat.category}
                    </span>

                    <ChevronRight
                      size={15}
                      className={`shrink-0 transition-all duration-200
                        ${
                          isActive
                            ? "translate-x-0.5 text-[#1B5DD5]"
                            : "text-gray-300"
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT SUBCATEGORY PANEL */}
            <div className="p-5 sm:p-6 min-h-[280px]">

              {selectedCategory && (
                <>
                  {/* CATEGORY TITLE */}
                  <div className="flex items-center justify-between
                    gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12
                        rounded-xl overflow-hidden
                        bg-gray-100 border border-gray-100">
                        <Image
                          src={selectedCategory.image}
                          alt={selectedCategory.category}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <p className="text-[10px] uppercase
                          tracking-[0.15em] text-gray-400 mb-1">
                          Browse collection
                        </p>
                        <h2 className="text-base font-bold
                          text-gray-900">
                          {selectedCategory.category}
                        </h2>
                      </div>
                    </div>

                    <Link
                      href="/shop"
                      className="flex items-center gap-1
                        text-[11px] font-semibold
                        text-[#1B5DD5] hover:gap-2
                        transition-all whitespace-nowrap"
                    >
                      View all
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  {/* SUBCATEGORY TITLE */}
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles
                      size={14}
                      className="text-[#1B5DD5]"
                    />
                    <span className="text-[11px] font-semibold
                      text-gray-400 uppercase tracking-wider">
                      Popular collections
                    </span>
                  </div>

                  {/* SUBCATEGORY GRID */}
                  {selectedCategory.subCategory.length > 0 ? (
                    <div className="grid grid-cols-2 gap-x-5
                      gap-y-1.5">
                      {selectedCategory.subCategory.map((sub) => (
                        <Link
                          key={`${selectedCategory.id}-${sub.title}`}
                          href="/shop"
                          className="group flex items-center
                            justify-between gap-2 py-2
                            text-xs text-gray-600
                            hover:text-[#1B5DD5]
                            border-b border-gray-50
                            transition-colors duration-200"
                        >
                          <span className="group-hover:translate-x-1
                            transition-transform duration-200">
                            {sub.title}
                          </span>

                          <ChevronRight
                            size={12}
                            className="shrink-0 opacity-0
                              group-hover:opacity-100
                              transition-opacity"
                          />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center
                      justify-center text-center py-10">
                      <LayoutGrid
                        size={30}
                        className="text-gray-300 mb-3"
                      />
                      <p className="text-sm font-medium text-gray-700">
                        Explore {selectedCategory.category}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Discover our latest collection.
                      </p>
                    </div>
                  )}

                  {/* BOTTOM CTA */}
                  <Link
                    href="/shop"
                    className="mt-6 flex items-center justify-between
                      rounded-lg bg-[#F4F7FF] px-4 py-3
                      group hover:bg-[#EAF0FF]
                      transition-colors"
                  >
                    <div>
                      <p className="text-xs font-semibold
                        text-gray-800">
                        Discover more products
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1">
                        Explore our complete collection
                      </p>
                    </div>

                    <div className="h-8 w-8 rounded-full
                      bg-white flex items-center justify-center
                      text-[#1B5DD5] group-hover:translate-x-1
                      transition-transform">
                      <ArrowUpRight size={16} />
                    </div>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default Homepopcategory;
