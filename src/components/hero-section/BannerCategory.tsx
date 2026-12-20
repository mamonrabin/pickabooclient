
"use client";

import { categoryList } from "@/src/api/categoryApi";
import {
 
  ChevronRight,
 
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const BannerCategory = () => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categoryList)[number] | null>(null);



  return (
    <div className="relative w-full bg-white">
      {/* DESKTOP CATEGORY MENU */}
      <div className="hidden lg:block relative">
        {/* ORIGINAL HEIGHT AND SPACING */}
        <div className="flex flex-col gap-3 py-[22px]">
          {categoryList.map((cat) => (
            <div
              key={cat.id}
              onMouseEnter={() => setActiveCategory(cat)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`group relative flex items-center justify-between
                xl:px-14 lg:px-9
                cursor-pointer transition-colors duration-200
                ${
                  activeCategory?.id === cat.id
                    ? "text-[#1B5DD5]"
                    : "text-gray-700 hover:text-[#1B5DD5]"
                }`}
            >
              <Link
                href="/shop"
                className="flex-1 text-sm font-normal"
              >
                {cat.category}
              </Link>

              {cat.subCategory.length > 0 && (
                <ChevronRight
                  size={18}
                  className={`transition-transform duration-200 ${
                    activeCategory?.id === cat.id
                      ? "translate-x-1 text-[#1B5DD5]"
                      : "text-gray-400"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* MEGA MENU - DOES NOT AFFECT PARENT HEIGHT */}
        {activeCategory && activeCategory.subCategory.length > 0 && (
          <div
            onMouseEnter={() => setActiveCategory(activeCategory)}
            onMouseLeave={() => setActiveCategory(null)}
            className="absolute left-full top-0 ml-2 z-50
              w-[min(520px,calc(100vw-100%))]
              min-h-[280px] p-7
              rounded-xl border border-gray-100
              bg-white shadow-[0_15px_50px_rgba(0,0,0,0.10)]
              animate-in fade-in slide-in-from-left-2 duration-200"
          >
            <div className="flex items-center justify-between
              mb-6 pb-4 border-b border-gray-100">
              <div>
                <p className="text-[10px] uppercase
                  tracking-[0.2em] text-gray-400 mb-1">
                  Explore collection
                </p>

                <h3 className="text-lg font-semibold text-gray-900">
                  {activeCategory.category}
                </h3>
              </div>

              <Link
                href="/shop"
                className="text-xs font-semibold text-[#1B5DD5]
                  hover:underline"
                onClick={() => setActiveCategory(null)}
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {activeCategory.subCategory.map((sub) => (
                <Link
                  href="/shop"
                  key={sub.id}
                  onClick={() => setActiveCategory(null)}
                  className="group flex items-center justify-between
                    text-sm text-gray-600
                    hover:text-[#1B5DD5] transition-colors duration-200"
                >
                  {sub.title}

                  <ChevronRight
                    size={14}
                    className="opacity-0 -translate-x-2
                      group-hover:opacity-100
                      group-hover:translate-x-0
                      transition-all duration-200"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

     
    </div>
  );
};

export default BannerCategory;
