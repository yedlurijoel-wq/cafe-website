import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { MenuItem, CategoryType, DietType } from '../../types';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Image as ImageIcon, 
  IndianRupee, 
  Sliders, 
  Flame, 
  X 
} from 'lucide-react';

export const MenuManagementTab: React.FC = () => {
  const { 
    menuItems, 
    toggleStockAvailability, 
    updateItemStock, 
    addMenuItem, 
    updateMenuItem, 
    deleteMenuItem 
  } = useCafe();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    category: CategoryType;
    description: string;
    price: number;
    image: string;
    stockQuantity: number;
    isAvailable: boolean;
    dietType: DietType;
    calories: number;
    ingredients: string;
  }>({
    name: '',
    category: 'Coffee',
    description: '',
    price: 180,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 20,
    isAvailable: true,
    dietType: 'coffee',
    calories: 180,
    ingredients: 'Coffee, Milk, Sugar'
  });

  const categories: CategoryType[] = [
    'Coffee', 'Tea', 'Cold Drinks', 'Sandwiches', 'Burgers', 'Pizza', 'Pasta', 'Cakes', 'Desserts'
  ];

  const filteredItems = menuItems.filter(item => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    }
    return true;
  });

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'Coffee',
      description: '',
      price: 180,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
      stockQuantity: 25,
      isAvailable: true,
      dietType: 'coffee',
      calories: 150,
      ingredients: 'Fresh Espresso, Whole Milk'
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      description: item.description,
      price: item.price,
      image: item.image,
      stockQuantity: item.stockQuantity,
      isAvailable: item.isAvailable,
      dietType: item.dietType,
      calories: item.calories,
      ingredients: item.ingredients.join(', ')
    });
    setIsAddModalOpen(true);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const itemData = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      price: Number(formData.price),
      image: formData.image || 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
      stockQuantity: Number(formData.stockQuantity),
      isAvailable: Number(formData.stockQuantity) > 0 && formData.isAvailable,
      rating: editingItem ? editingItem.rating : 4.8,
      reviewsCount: editingItem ? editingItem.reviewsCount : 12,
      calories: Number(formData.calories),
      ingredients: formData.ingredients.split(',').map(s => s.trim()),
      dietType: formData.dietType
    };

    if (editingItem) {
      await updateMenuItem({ ...editingItem, ...itemData });
    } else {
      await addMenuItem(itemData);
    }

    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-espresso-900 p-5 rounded-3xl border border-cafe-200 dark:border-espresso-800 shadow-md">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-espresso-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search menu items to manage..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-cafe-50 dark:bg-espresso-950 text-sm text-espresso-900 dark:text-white border border-cafe-200 dark:border-espresso-800 focus:outline-none focus:ring-2 focus:ring-cafe-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'All'
                ? 'bg-cafe-600 text-white'
                : 'bg-cafe-100 dark:bg-espresso-950 text-espresso-700 dark:text-cafe-300'
            }`}
          >
            All
          </button>
          {categories.slice(0, 5).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-cafe-600 text-white'
                  : 'bg-cafe-100 dark:bg-espresso-950 text-espresso-700 dark:text-cafe-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Add New Item CTA */}
        <button
          onClick={handleOpenAddModal}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amberGold to-amber-600 text-white font-bold text-xs shadow-warm-glow flex items-center justify-center gap-1.5 shrink-0 hover:scale-105 active:scale-95 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Food Item</span>
        </button>

      </div>

      {/* Menu Management Data Table */}
      <div className="bg-white dark:bg-espresso-900 rounded-3xl border border-cafe-200 dark:border-espresso-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-espresso-800 dark:text-cafe-200">
            <thead className="bg-cafe-100/70 dark:bg-espresso-950 text-xs font-bold text-espresso-600 dark:text-cafe-400 uppercase tracking-wider border-b border-cafe-200 dark:border-espresso-800">
              <tr>
                <th className="px-6 py-4">Item Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price (₹)</th>
                <th className="px-6 py-4">Stock Qty</th>
                <th className="px-6 py-4">Real-Time Availability</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cafe-100 dark:divide-espresso-800">
              {filteredItems.map((item) => {
                const isAvailable = item.isAvailable && item.stockQuantity > 0;
                return (
                  <tr key={item.id} className="hover:bg-cafe-50/60 dark:hover:bg-espresso-800/40 transition-colors">
                    
                    {/* Item Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-cover border border-cafe-200 dark:border-espresso-800 shrink-0"
                        />
                        <div>
                          <span className="font-serif font-bold text-espresso-950 dark:text-white block text-sm">
                            {item.name}
                          </span>
                          <span className="text-[11px] text-espresso-500 dark:text-cafe-400 line-clamp-1">
                            {item.description}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-cafe-100 dark:bg-espresso-950 text-espresso-800 dark:text-cafe-300 text-xs font-semibold">
                        {item.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 font-serif font-bold text-base text-espresso-950 dark:text-white">
                      ₹{item.price}
                    </td>

                    {/* Stock Qty input control */}
                    <td className="px-6 py-4">
                      <input
                        type="number"
                        min="0"
                        value={item.stockQuantity}
                        onChange={async (e) => {
                          await updateItemStock(item.id, Number(e.target.value));
                        }}
                        className="w-20 px-2 py-1 rounded-lg bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-xs font-bold text-center text-espresso-900 dark:text-white"
                      />
                    </td>

                    {/* Live Availability Toggle Switch */}
                    <td className="px-6 py-4">
                      <button
                        onClick={async () => {
                          await toggleStockAvailability(item.id);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                          isAvailable
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 hover:bg-rose-500/20'
                        }`}
                        title="Click to toggle Available vs Out of Stock"
                      >
                        {isAvailable ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            <span>✅ Available</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5 text-rose-500" />
                            <span>❌ Out of Stock</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(item)}
                          className="p-2 rounded-xl bg-cafe-100 dark:bg-espresso-950 text-espresso-700 dark:text-cafe-300 hover:text-cafe-600 transition-colors"
                          title="Edit item"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete "${item.name}" from menu?`)) {
                              void deleteMenuItem(item.id);
                            }
                          }}
                          className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                          title="Delete item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Food Item Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white dark:bg-espresso-950 rounded-3xl p-6 sm:p-8 shadow-2xl border border-cafe-200 dark:border-espresso-800 my-8">
            
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-espresso-400 hover:text-espresso-800 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-espresso-950 dark:text-white mb-4">
              {editingItem ? 'Edit Food Item' : 'Add New Menu Item'}
            </h3>

            <form onSubmit={handleSubmitForm} className="space-y-4 text-xs">
              
              <div>
                <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Item Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Signature Hazelnut Latte"
                  className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cafe-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as CategoryType })}
                    className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:outline-none"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.stockQuantity}
                    onChange={(e) => setFormData({ ...formData, stockQuantity: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Diet Type</label>
                  <select
                    value={formData.dietType}
                    onChange={(e) => setFormData({ ...formData, dietType: e.target.value as DietType })}
                    className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:outline-none"
                  >
                    <option value="coffee">Coffee</option>
                    <option value="veg">Veg</option>
                    <option value="non-veg">Non-Veg</option>
                    <option value="vegan">Vegan</option>
                    <option value="drink">Cold Drink</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Image URL *</label>
                <input
                  type="url"
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-xs text-espresso-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-xs text-espresso-900 dark:text-white focus:outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Ingredients (comma separated)</label>
                  <input
                    type="text"
                    value={formData.ingredients}
                    onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-xs text-espresso-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-espresso-700 dark:text-cafe-300 mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-xs text-espresso-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-gray-200 dark:bg-espresso-800 text-espresso-800 dark:text-white font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cafe-600 text-white font-bold hover:bg-cafe-700 shadow-md"
                >
                  {editingItem ? 'Save Changes' : 'Add to Menu'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
