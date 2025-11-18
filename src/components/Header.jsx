import React from 'react';
import { Building2, Search, Filter, X } from 'lucide-react';

const Header = ({
  searchTerm,
  setSearchTerm,
  showFilters,
  setShowFilters,
  activeFiltersCount,
  clearFilters,
  filteredCount,
  viewMode,
  setViewMode
}) => {
  return (
    <header className="mb-6 w-full">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        {/* LEFT — Title */}
        <div className="flex items-center space-x-3">
          <Building2 size={28} />
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold">Companies Directory</h1>
            <p className="text-sm text-slate-600">
              {filteredCount} {filteredCount === 1 ? 'company' : 'companies'}
            </p>
          </div>
        </div>

        {/* MIDDLE — Search */}
        <div className="w-full lg:flex-1 lg:mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search companies by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl 
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                         outline-none transition-all bg-white"
            />
          </div>
        </div>

        {/* RIGHT — Buttons */}
        <div className="flex flex-wrap items-center gap-3">

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-white 
                       rounded-lg hover:bg-slate-700 transition-colors w-full sm:w-auto"
          >
            <Filter size={18} />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="ml-2 bg-red-600 px-2 py-0.5 rounded-full 
                               text-white text-sm">{activeFiltersCount}</span>
            )}
          </button>

          {/* Clear Filters */}
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 transition-colors 
                         w-full sm:w-auto"
            >
              Clear All
            </button>
          )}

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between">
            <button
              onClick={() => setViewMode('card')}
              className={`px-4 py-2 rounded-lg transition-colors w-full sm:w-auto 
                ${viewMode === 'card'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
            >
              Cards
            </button>

            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-lg transition-colors w-full sm:w-auto 
                ${viewMode === 'table'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
            >
              Table
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
