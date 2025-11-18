import React, { useState, useMemo } from 'react';
import { AlertCircle } from 'lucide-react';
import { useCompanies } from './hooks/useCompanies';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import CompanyCard from './components/CompanyCard';
import CompanyTable from './components/CompanyTable';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

function App() {
  const { companies, loading, error, refetch } = useCompanies();
  const [viewMode, setViewMode] = useState('card');

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [employeeRange, setEmployeeRange] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique industries and locations
  const industries = useMemo(() => 
    [...new Set(companies.map(c => c.industry))].sort(), 
    [companies]
  );

  const locations = useMemo(() => 
    [...new Set(companies.map(c => c.location))].sort(), 
    [companies]
  );

  // Filter companies
  const filteredCompanies = useMemo(() => {
    return companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           company.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIndustry = !selectedIndustry || company.industry === selectedIndustry;
      const matchesLocation = !selectedLocation || company.location === selectedLocation;

      let matchesEmployees = true;
      if (employeeRange) {
        const emp = company.employees;
        switch(employeeRange) {
          case '0-500': matchesEmployees = emp <= 500; break;
          case '501-1000': matchesEmployees = emp > 500 && emp <= 1000; break;
          case '1001-2000': matchesEmployees = emp > 1000 && emp <= 2000; break;
          case '2000+': matchesEmployees = emp > 2000; break;
          default: matchesEmployees = true;
        }
      }

      return matchesSearch && matchesIndustry && matchesLocation && matchesEmployees;
    });
  }, [companies, searchTerm, selectedIndustry, selectedLocation, employeeRange]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedIndustry('');
    setSelectedLocation('');
    setEmployeeRange('');
  };

  const activeFiltersCount = [selectedIndustry, selectedLocation, employeeRange, searchTerm].filter(Boolean).length;

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <AlertCircle size={36} className="mx-auto text-red-500" />
          <h2 className="text-xl font-semibold mt-4">Oops!</h2>
          <p className="mt-2">{error}</p>
          <button onClick={refetch} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        activeFiltersCount={activeFiltersCount}
        clearFilters={clearFilters}
        filteredCount={filteredCompanies.length}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <FilterPanel
        showFilters={showFilters}
        industries={industries}
        locations={locations}
        selectedIndustry={selectedIndustry}
        setSelectedIndustry={setSelectedIndustry}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        employeeRange={employeeRange}
        setEmployeeRange={setEmployeeRange}
      />

      <main>
        {filteredCompanies.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-lg font-medium">No companies found</h3>
            <p className="text-sm text-slate-600 mt-2">Try adjusting your filters or search terms</p>
          </div>
        ) : viewMode === 'card' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map(company => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        ) : (
          <CompanyTable companies={filteredCompanies} />
        )}
      </main>

      <footer className="mt-8 text-center text-sm text-slate-500">
        © 2025 Companies Directory. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
