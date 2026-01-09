import React, { useState } from "react";
import { Header } from "./Components/Header.jsx";
import { UserInput } from "./Components/UserInput.jsx";
import { Filter } from "./Components/Filter.jsx";
import { DisplayExpense } from "./Components/DisplayExpense.jsx";

function ExpenseTrackerApp() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");

  const total = expenses.reduce((acc, expense) => acc + expense.amount, 0);

  function addExpense() {
    if (!name || !amount || !category) return alert("Fill all the fields!");

    const newExpense = {
      id: Date.now(),
      name: name,
      amount: Number(amount),
      category: category
    };
    setExpenses([newExpense, ...expenses]);
    setName("");
    setAmount("");
    setCategory("");
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full bg-gray-50 font-sans overflow-hidden">
      <div className="w-full lg:w-[450px] bg-white h-auto lg:h-full flex flex-col border-r border-gray-100 shadow-2xl shadow-gray-200/50 z-20 relative lg:overflow-y-auto hide-scrollbar">
        <div className="p-8 lg:p-10 flex flex-col gap-10">
          <Header total={total} />
          <UserInput
            name={name}
            amount={amount}
            category={category}
            setName={setName}
            setAmount={setAmount}
            setCategory={setCategory}
            addExpense={addExpense}
          />
        </div>
      </div>

      <div className="flex-1 h-full overflow-y-auto relative z-10">
        <div className="p-6 lg:p-12 w-full max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Transactions</h2>
            <p className="text-gray-400 text-sm font-medium">Manage and track your recent activity</p>
          </div>
          
          <div className="sticky top-0 bg-gray-50/90 backdrop-blur-md py-4 z-30">
            <Filter filter={filter} setFilter={setFilter} />
          </div>

          <div className="pb-20">
            <DisplayExpense filter={filter} expenses={expenses} />
          </div>
        </div>
      </div>
    </div>
  );
}

export { ExpenseTrackerApp };