
"use client";

import { categoryList } from "@/src/api/categoryApi";

interface ShopCategoryProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const ShopCategory: React.FC<ShopCategoryProps> = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  const categories = [
    { id: "all", category: "All" },
    ...categoryList.slice(0, 6),
  ];

  return (
    <div className="hidden border-b border-gray-100 bg-white lg:block">
      <div className="Container">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const isActive =
              selectedCategory ===
              (category.id === "all" ? "all" : category.category);

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setSelectedCategory(
                    category.id === "all" ? "all" : category.category
                  )
                }
                className={`group relative shrink-0 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                  isActive
                    ? "text-[#AC0000]"
                    : "text-[#555] hover:text-[#AC0000]"
                }`}
              >
                {category.category}

                {/* Active Indicator */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#AC0000] transition-all duration-300 ${
                    isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ShopCategory;
