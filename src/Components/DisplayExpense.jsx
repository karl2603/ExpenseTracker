import React from "react";

function DisplayExpense({ filter, expenses }) {
  const filteredExpenses = expenses.filter((e) => filter === "All" || e.category === filter);
  
  const getCategoryColor = (cat) => {
    const colors = {
      Food: "bg-orange-100 text-orange-600",
      Transportation: "bg-blue-100 text-blue-600",
      Bills: "bg-red-100 text-red-600",
      Shopping: "bg-pink-100 text-pink-600",
      Entertainment: "bg-purple-100 text-purple-600",
      Health: "bg-emerald-100 text-emerald-600",
      Travel: "bg-sky-100 text-sky-600",
      Other: "bg-gray-100 text-gray-600",
    };
    return colors[cat] || colors.Other;
  };

  if (filteredExpenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400 opacity-60">
        <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
        <p className="font-medium text-lg">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
      {filteredExpenses.map((expense) => (
        <div
          key={expense.id}
          className="group bg-white p-5 rounded-3xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 flex flex-col justify-between h-[160px]"
        >
          <div className="flex justify-between items-start">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getCategoryColor(expense.category)}`}>
              {expense.category}
            </span>
            <span className="text-gray-300 text-xs font-medium">#{expense.id.toString().slice(-4)}</span>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight -mb-1">
              ₹{expense.amount.toLocaleString()}
            </h3>
            <p className="text-gray-500 font-medium truncate mt-2 group-hover:text-gray-800 transition-colors">
              {expense.name}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export { DisplayExpense };