import React from "react";

function Header({ total }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-lg shadow-black/20">
          <img src="/Images/QuickTrackLogo2.png" alt="Logo" className="w-6 h-6 object-contain invert opacity-90" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">QuickTrack</h1>
      </div>

      <div className="relative overflow-hidden w-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white shadow-xl shadow-gray-900/10 group transition-transform hover:scale-[1.02] duration-500">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="relative z-10 flex flex-col gap-1">
          <h3 className="text-xs font-medium text-gray-400 uppercase tracking-widest">Total Spent</h3>
          <h1 className="text-4xl font-medium tracking-tight mt-1">
            ₹ {total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h1>
        </div>
        <div className="mt-6 flex items-center gap-2 text-xs font-medium text-gray-400">
        </div>
      </div>
    </div>
  );
}

export { Header };