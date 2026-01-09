import React from "react";

function Filter({ filter, setFilter }) {
  const categories = ["All", "Food", "Transportation", "Bills", "Shopping", "Entertainment", "Health", "Travel", "Other"];

  return (
    <div className="w-full overflow-x-auto pb-2 hide-scrollbar">
      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap border ${
              filter === cat
                ? "bg-black text-white border-black shadow-lg shadow-black/10"
                : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export { Filter };