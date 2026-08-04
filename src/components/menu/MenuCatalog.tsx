import React, { useState, useMemo } from 'react';
import { useCafe } from '../../context/CafeContext';
import { CategoryType, DietType } from '../../types';
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Star, 
  Plus, 
  Eye, 
  Coffee, 
  Flame, 
  Sparkles,
  SlidersHorizontal,
  RefreshCw
} from 'lucide-react';

export const MenuCatalog: React.FC = () => {
  const { menuItems, addToCart, openItemModal } = useCafe();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietFilter, setDietFilter] = useState<string>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all'); // 'all' | 'available' | 'outofstock'
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'price-high' | 'rating'>('recommended');

  const categories: string[] = [
    'All',
    'Coffee',
    'Tea',
    'Cold Drinks',
    'Sandwiches',
    'Burgers',
    'Pizza',
    'Pasta',
    'Cakes',
    'Desserts'
  ];

  // Filtering & Searching
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Category check
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      
      // Search query check (name, ingredients, description)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesIngr = item.ingredients.some(ing => ing.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesCat && !matchesIngr) return false;
      }

      // Diet filter check
      if (dietFilter !== 'all') {
        if (dietFilter === 'veg' && item.dietType !== 'veg') return false;
        if (dietFilter === 'non-veg' && item.dietType !== 'non-veg') return false;
        if (dietFilter === 'coffee' && item.dietType !== 'coffee') return false;
        if (dietFilter === 'drink' && item.dietType !== 'drink') return false;
        if (dietFilter === 'desserts' && item.category !== 'Desserts' && item.category !== 'Cakes') return false;
      }

      // Stock availability check
      if (availabilityFilter === 'available') {
        if (!item.isAvailable || item.stockQuantity <= 0) return false;
      } else if (availabilityFilter === 'outofstock') {
        if (item.isAvailable && item.stockQuantity > 0) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [menuItems, selectedCategory, searchQuery, dietFilter, availabilityFilter, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setDietFilter('all');
    setAvailabilityFilter('all');
    setSortBy('recommended');
  };

  return (
    <section className="py-12 bg-cafe-50 dark:bg-espresso-950 transition-colors duration-300 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cafe-200/80 dark:bg-espresso-800 text-cafe-800 dark:text-cafe-200 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amberGold" />
            <span>Real-Time Inventory Catalog</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-950 dark:text-white">
            Explore Our Cafe Menu
          </h1>
          <p className="text-espresso-700 dark:text-cafe-300 text-sm sm:text-base mt-2">
            Live availability status updated instantly. Filter by category, diet, or search for your favorite treats.
          </p>
        </div>

        {/* Search Bar & Primary Controls */}
        <div className="bg-white dark:bg-espresso-900 rounded-3xl p-4 sm:p-6 border border-cafe-200 dark:border-espresso-800 shadow-xl mb-8 space-y-4">
          
          <div className="flex flex-col md:flex-row gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-espresso-400 dark:text-cafe-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food, drinks, ingredients (e.g., Cappuccino, Truffle, Avocado)..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-cafe-100/60 dark:bg-espresso-950 text-espresso-900 dark:text-white placeholder-espresso-400 dark:placeholder-cafe-500 border border-cafe-200 dark:border-espresso-800 focus:outline-none focus:ring-2 focus:ring-cafe-500 text-sm font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-3.5 text-xs text-espresso-400 hover:text-espresso-800 dark:hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Diet Filter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'coffee', label: '☕ Coffee' },
                { id: 'veg', label: '🌱 Veg' },
                { id: 'drink', label: '🍹 Drinks' },
                { id: 'desserts', label: '🍰 Desserts' }
              ].map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setDietFilter(filter.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    dietFilter === filter.id
                      ? 'bg-espresso-900 dark:bg-white text-white dark:text-espresso-950 border-transparent shadow'
                      : 'bg-cafe-100/70 dark:bg-espresso-950 text-espresso-700 dark:text-cafe-300 border-cafe-200 dark:border-espresso-800 hover:bg-cafe-200/50'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

          </div>

          {/* Secondary Controls: Availability Filter & Sorting */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-cafe-100 dark:border-espresso-800/80 text-xs">
            
            {/* Availability Filter */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-espresso-600 dark:text-cafe-400">Stock Status:</span>
              <div className="inline-flex rounded-lg bg-cafe-100 dark:bg-espresso-950 p-1 border border-cafe-200 dark:border-espresso-800">
                <button
                  onClick={() => setAvailabilityFilter('all')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all ${
                    availabilityFilter === 'all'
                      ? 'bg-white dark:bg-espresso-800 text-espresso-900 dark:text-white shadow-sm'
                      : 'text-espresso-600 dark:text-cafe-400'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setAvailabilityFilter('available')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    availabilityFilter === 'available'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" /> Available Only
                </button>
                <button
                  onClick={() => setAvailabilityFilter('outofstock')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    availabilityFilter === 'outofstock'
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  <XCircle className="w-3 h-3" /> Out of Stock
                </button>
              </div>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-3">
              <span className="font-semibold text-espresso-600 dark:text-cafe-400">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1.5 rounded-lg bg-cafe-100 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-espresso-900 dark:text-cafe-200 font-semibold focus:outline-none"
              >
                <option value="recommended">Featured / Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>

              {(selectedCategory !== 'All' || searchQuery || dietFilter !== 'all' || availabilityFilter !== 'all') && (
                <button
                  onClick={resetFilters}
                  className="text-cafe-600 dark:text-cafe-400 hover:text-amberGold font-semibold flex items-center gap-1 text-xs ml-2"
                  title="Reset all filters"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

          </div>

        </div>

        {/* Category Horizontal Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                  isActive
                    ? 'bg-gradient-to-r from-cafe-600 to-amberGold text-white border-transparent shadow-warm-glow scale-105'
                    : 'bg-white dark:bg-espresso-900 text-espresso-800 dark:text-cafe-200 border-cafe-200 dark:border-espresso-800 hover:border-cafe-500'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-espresso-600 dark:text-cafe-400 px-1">
          <span>Showing <strong>{filteredItems.length}</strong> items</span>
          {filteredItems.length === 0 && (
            <span className="text-amberGold font-semibold">Try adjusting search or stock filters</span>
          )}
        </div>

        {/* Catalog Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const isAvailable = item.isAvailable && item.stockQuantity > 0;
              return (
                <div
                  key={item.id}
                  className="group rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200/80 dark:border-espresso-800 shadow-md hover:shadow-warm-glow transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Card Top Image */}
                  <div className="relative h-48 overflow-hidden bg-cafe-100 dark:bg-espresso-800">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Stock Status Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5 backdrop-blur-md ${
                        isAvailable 
                          ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40' 
                          : 'bg-rose-950/90 text-rose-300 border border-rose-500/40'
                      }`}>
                        {isAvailable ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Available ({item.stockQuantity} left)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5 text-rose-400" />
                            <span>Out of Stock</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold flex items-center gap-1 border border-white/20">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{item.rating}</span>
                    </div>

                    {/* Hover Inspect overlay */}
                    <button
                      onClick={() => openItemModal(item)}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 font-semibold text-sm"
                    >
                      <Eye className="w-5 h-5" /> View Details
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider uppercase text-cafe-600 dark:text-cafe-400">
                          {item.category}
                        </span>
                        {item.dietType === 'veg' && (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold border border-emerald-500/30">
                            🌱 Veg
                          </span>
                        )}
                      </div>

                      <h3 
                        onClick={() => openItemModal(item)}
                        className="font-serif text-lg font-bold text-espresso-950 dark:text-white cursor-pointer hover:text-cafe-600 transition-colors line-clamp-1 mt-1"
                      >
                        {item.name}
                      </h3>

                      <p className="text-xs text-espresso-600 dark:text-cafe-300/80 line-clamp-2 mt-1">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer: Price & Add Button */}
                    <div className="flex items-center justify-between pt-3 border-t border-cafe-100 dark:border-espresso-800">
                      <div>
                        <span className="text-[10px] text-espresso-500 dark:text-cafe-400 block">Price</span>
                        <span className="text-xl font-extrabold text-espresso-950 dark:text-white font-serif">
                          ₹{item.price}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        disabled={!isAvailable}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm ${
                          isAvailable
                            ? 'bg-cafe-600 hover:bg-cafe-700 text-white active:scale-95 shadow-warm-glow'
                            : 'bg-gray-200 dark:bg-espresso-800 text-gray-400 dark:text-espresso-600 cursor-not-allowed'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                        <span>{isAvailable ? 'Add to Cart' : 'Out of Stock'}</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-espresso-900 rounded-3xl border border-cafe-200 dark:border-espresso-800 shadow-md">
            <Coffee className="w-12 h-12 text-cafe-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-espresso-900 dark:text-white font-serif">No Menu Items Found</h3>
            <p className="text-xs text-espresso-600 dark:text-cafe-400 mt-1">Try changing your search term or stock filter.</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-5 py-2.5 rounded-xl bg-cafe-600 text-white font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
