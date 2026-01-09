import React from "react";

function UserInput({ name, amount, category, setName, setAmount, setCategory, addExpense }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="group">
          <input
            type="text"
            placeholder="Expense Name"
            className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white text-gray-900 placeholder-gray-400 font-medium text-lg border-0 rounded-2xl px-5 py-4 outline-none ring-1 ring-transparent focus:ring-gray-200 transition-all duration-300"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <div className="relative w-1/2">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
            <input
              type="number"
              placeholder="0.00"
              className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white text-gray-900 placeholder-gray-400 font-medium text-lg border-0 rounded-2xl pl-10 pr-4 py-4 outline-none ring-1 ring-transparent focus:ring-gray-200 transition-all duration-300"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="relative w-1/2">
            <select
              className="w-full h-full appearance-none bg-gray-50 hover:bg-gray-100 focus:bg-white text-gray-900 font-medium border-0 rounded-2xl px-5 outline-none ring-1 ring-transparent focus:ring-gray-200 transition-all duration-300 cursor-pointer"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="" disabled>Category</option>
              <option value="Food">Food</option>
              <option value="Transportation">Transport</option>
              <option value="Bills">Bills</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Fun</option>
              <option value="Health">Health</option>
              <option value="Travel">Travel</option>
              <option value="Other">Other</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={addExpense}
        className="w-full bg-black hover:bg-gray-800 text-white font-semibold text-lg py-4 rounded-2xl shadow-xl shadow-gray-200 hover:shadow-gray-300 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Add Transaction</span>
      </button>
    </div>
  );
}

export { UserInput };