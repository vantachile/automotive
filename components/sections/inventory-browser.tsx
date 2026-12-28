'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, Grid3X3, List } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { VehicleGrid, VehicleCard } from './vehicle-grid';
import { filterOptions, type Vehicle } from '@/lib/config';

interface InventoryBrowserProps {
  vehicles: Vehicle[];
}

export function InventoryBrowser({ vehicles }: InventoryBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('All Makes');
  const [selectedBodyType, setSelectedBodyType] = useState('All Types');
  const [selectedCondition, setSelectedCondition] = useState('All Conditions');
  const [selectedPriceRange, setSelectedPriceRange] = useState(filterOptions.priceRanges[0]);
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [selectedMileage, setSelectedMileage] = useState(filterOptions.mileageRanges[0]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredVehicles = useMemo(() => {
    let result = [...vehicles];

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (v) =>
          v.make.toLowerCase().includes(query) ||
          v.model.toLowerCase().includes(query) ||
          v.trim.toLowerCase().includes(query) ||
          v.year.toString().includes(query)
      );
    }

    // Make filter
    if (selectedMake !== 'All Makes') {
      result = result.filter((v) => v.make === selectedMake);
    }

    // Body type filter
    if (selectedBodyType !== 'All Types') {
      result = result.filter((v) => v.bodyType === selectedBodyType);
    }

    // Condition filter
    if (selectedCondition !== 'All Conditions') {
      result = result.filter((v) => v.condition === selectedCondition);
    }

    // Price filter
    if (selectedPriceRange.min > 0 || selectedPriceRange.max < Infinity) {
      result = result.filter(
        (v) => v.price >= selectedPriceRange.min && v.price <= selectedPriceRange.max
      );
    }

    // Year filter
    if (selectedYear !== 'All Years') {
      result = result.filter((v) => v.year.toString() === selectedYear);
    }

    // Mileage filter
    if (selectedMileage.min > 0 || selectedMileage.max < Infinity) {
      result = result.filter(
        (v) => v.mileage >= selectedMileage.min && v.mileage <= selectedMileage.max
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'year-desc':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'mileage-asc':
        result.sort((a, b) => a.mileage - b.mileage);
        break;
      case 'hp-desc':
        result.sort((a, b) => b.horsepower - a.horsepower);
        break;
      case 'new-arrival':
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [
    vehicles,
    searchQuery,
    selectedMake,
    selectedBodyType,
    selectedCondition,
    selectedPriceRange,
    selectedYear,
    selectedMileage,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedMake('All Makes');
    setSelectedBodyType('All Types');
    setSelectedCondition('All Conditions');
    setSelectedPriceRange(filterOptions.priceRanges[0]);
    setSelectedYear('All Years');
    setSelectedMileage(filterOptions.mileageRanges[0]);
    setSortBy('featured');
  };

  const activeFiltersCount = [
    selectedMake !== 'All Makes',
    selectedBodyType !== 'All Types',
    selectedCondition !== 'All Conditions',
    selectedPriceRange.label !== 'All Prices',
    selectedYear !== 'All Years',
    selectedMileage.label !== 'All Mileage',
    searchQuery !== '',
  ].filter(Boolean).length;

  return (
    <Section background="darker" spacing="lg">
      <Container>
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-chrome-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by make, model, or year..."
              className="w-full pl-14 pr-5 py-5 bg-primary-900/50 border border-chrome-700/50 rounded-2xl text-white placeholder:text-chrome-500 focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-accent-600 transition-all text-lg"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-chrome-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Quick Filters */}
          <div className="flex flex-wrap gap-3 flex-1">
            {/* Condition Tabs */}
            <div className="flex bg-primary-900/50 rounded-xl border border-chrome-800/30 p-1">
              {['All', 'New', 'Certified Pre-Owned', 'Pre-Owned'].map((condition) => (
                <button
                  key={condition}
                  onClick={() =>
                    setSelectedCondition(
                      condition === 'All' ? 'All Conditions' : condition
                    )
                  }
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    (condition === 'All' && selectedCondition === 'All Conditions') ||
                    condition === selectedCondition
                      ? 'bg-accent-600 text-white shadow-glow-red'
                      : 'text-chrome-400 hover:text-white'
                  }`}
                >
                  {condition === 'Certified Pre-Owned' ? 'CPO' : condition}
                </button>
              ))}
            </div>

            {/* Filter Toggle */}
            <Button
              variant={showFilters ? 'primary' : 'outline'}
              size="md"
              onClick={() => setShowFilters(!showFilters)}
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
            >
              Filters
              {activeFiltersCount > 0 && (
                <span className="ml-2 w-5 h-5 rounded-full bg-white text-accent-600 text-xs flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </div>

          {/* Sort & View */}
          <div className="flex gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-primary-900/50 border border-chrome-700/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-600"
            >
              {filterOptions.sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="flex bg-primary-900/50 rounded-xl border border-chrome-800/30 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-accent-600 text-white'
                    : 'text-chrome-400 hover:text-white'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-accent-600 text-white'
                    : 'text-chrome-400 hover:text-white'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <Card variant="glass" padding="lg">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div>
                  <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                    Make
                  </label>
                  <select
                    value={selectedMake}
                    onChange={(e) => setSelectedMake(e.target.value)}
                    className="select-field"
                  >
                    {filterOptions.makes.map((make) => (
                      <option key={make} value={make}>
                        {make}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                    Body Type
                  </label>
                  <select
                    value={selectedBodyType}
                    onChange={(e) => setSelectedBodyType(e.target.value)}
                    className="select-field"
                  >
                    {filterOptions.bodyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                    Year
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="select-field"
                  >
                    {filterOptions.years.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                    Price Range
                  </label>
                  <select
                    value={selectedPriceRange.label}
                    onChange={(e) => {
                      const range = filterOptions.priceRanges.find(
                        (r) => r.label === e.target.value
                      );
                      if (range) setSelectedPriceRange(range);
                    }}
                    className="select-field"
                  >
                    {filterOptions.priceRanges.map((range) => (
                      <option key={range.label} value={range.label}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                    Mileage
                  </label>
                  <select
                    value={selectedMileage.label}
                    onChange={(e) => {
                      const range = filterOptions.mileageRanges.find(
                        (r) => r.label === e.target.value
                      );
                      if (range) setSelectedMileage(range);
                    }}
                    className="select-field"
                  >
                    {filterOptions.mileageRanges.map((range) => (
                      <option key={range.label} value={range.label}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <Button
                    variant="ghost"
                    size="md"
                    fullWidth
                    onClick={clearFilters}
                    leftIcon={<X className="w-4 h-4" />}
                  >
                    Clear All
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Results Count */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-chrome-400">
            Showing <span className="text-white font-semibold">{filteredVehicles.length}</span>{' '}
            vehicles
          </p>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-accent-500 hover:text-accent-400 text-sm font-medium flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Clear all filters
            </button>
          )}
        </div>

        {/* Vehicle Grid */}
        {filteredVehicles.length > 0 ? (
          <VehicleGrid vehicles={filteredVehicles} columns={viewMode === 'grid' ? 3 : 2} />
        ) : (
          <Card variant="glass" padding="lg" className="text-center">
            <p className="text-chrome-400 text-lg mb-4">
              No vehicles match your current filters.
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </Card>
        )}
      </Container>
    </Section>
  );
}
