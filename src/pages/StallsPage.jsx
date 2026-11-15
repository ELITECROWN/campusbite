import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Clock, 
  Search, 
  Store,
  ExternalLink
} from 'lucide-react';

export function StallsPage() {
  const { stalls, stallMetrics, navigate } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Burgers & Fries', 'Pizza & Subs', 'Chai & Cafe', 'Healthy & Global', 'Indian & Street'];

  const filteredStalls = stalls.filter(stall => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      stall.name.toLowerCase().includes(query) ||
      stall.counterNumber.toLowerCase().includes(query) ||
      stall.cuisineTag.toLowerCase().includes(query) ||
      stall.category.toLowerCase().includes(query);

    if (!matchesSearch) return false;
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Burgers & Fries') return stall.name.includes("Butty") || stall.name.includes("fries") || stall.cuisineTag.includes("Burger") || stall.cuisineTag.includes("Fries");
    if (selectedCategory === 'Pizza & Subs') return stall.name.includes("Dominos") || stall.name.includes("Subway") || stall.category.includes("Pizza") || stall.category.includes("Subs");
    if (selectedCategory === 'Chai & Cafe') return stall.name.includes("Irani") || stall.name.includes("Slice") || stall.category.includes("Chai") || stall.category.includes("Bakery");
    if (selectedCategory === 'Healthy & Global') return stall.name.includes("Evergreen") || stall.name.includes("Google") || stall.category.includes("Healthy") || stall.category.includes("Global");
    if (selectedCategory === 'Indian & Street') return stall.name.includes("Masaledaar") || stall.name.includes("Food junction") || stall.category.includes("Indian") || stall.category.includes("Street");
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 transition-colors">
      
      {/* Clean Minimal Page Header */}
      <div className="mb-5 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
          Restaurants & Counters
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Pick a food court stall to view items and order ahead for counter pickup.
        </p>
      </div>

      {/* Minimal Search & Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search restaurant or cuisine..."
            className="w-full pl-9 pr-3.5 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 shadow-xs"
          />
        </div>

        {/* Minimal Category Pills: Edge-to-edge smooth scroll on phones */}
        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1.5 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 shadow-xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Clean, Minimal List of Restaurants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        {filteredStalls.map(stall => {
          const metric = stallMetrics[stall.id] || { baseWaitMinutes: 10 };

          return (
            <div
              key={stall.id}
              onClick={() => navigate(`/student/${stall.id}`)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer group relative active:scale-[0.99]"
            >
              <div>
                {/* Stall Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {stall.name}
                    </h3>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {stall.cuisineTag}
                    </span>
                  </div>

                  {/* Open in new tab button */}
                  <a
                    href={`/student/${stall.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title={`Open ${stall.name} menu in another tab`}
                    aria-label={`Open ${stall.name} menu in another tab`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Estimated Wait Time & Action */}
              <div className="pt-3.5 sm:pt-4 mt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                {/* Estimated Waiting Time Only */}
                <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>~{metric.baseWaitMinutes} mins wait</span>
                </div>

                {/* View Menu Button */}
                <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 transition-colors">
                  <span>View Menu</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}