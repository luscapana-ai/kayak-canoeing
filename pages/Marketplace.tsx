import React, { useState, useEffect } from 'react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { Plus, Loader2, Tag, DollarSign, X, ShoppingCart, ShieldCheck, CreditCard, Lock, CheckCircle, Filter, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { optimizeProductDescription } from '../services/geminiService';
import { storageService } from '../services/storageService';

const Marketplace: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState('All');
  
  // Filter States
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [conditionFilter, setConditionFilter] = useState<'All' | 'New' | 'Used'>('All');
  const [minRating, setMinRating] = useState<number>(0);

  // Modal States
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Payment State
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  // New Item Form State
  const [newItem, setNewItem] = useState<Partial<Product>>({ 
    category: 'Kayak', 
    title: '', 
    price: 0, 
    description: '',
    condition: 'Used' 
  });
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Load products from constants + storage
  useEffect(() => {
    const profile = storageService.getProfile();
    // Combine mock products with user's personal listings
    setProducts([...profile.myListings, ...MOCK_PRODUCTS]);
  }, []);

  const categories = ['All', 'Kayak', 'Canoe', 'Paddle', 'Gear'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesMinPrice = minPrice === '' || p.price >= minPrice;
    const matchesMaxPrice = maxPrice === '' || p.price <= maxPrice;
    const matchesCondition = conditionFilter === 'All' || p.condition === conditionFilter;
    const matchesRating = p.rating >= minRating;
    return matchesCategory && matchesMinPrice && matchesMaxPrice && matchesCondition && matchesRating;
  });

  const handleOptimize = async () => {
    if (!newItem.description || !newItem.category) return;
    setIsOptimizing(true);
    const optimized = await optimizeProductDescription(newItem.description, newItem.category);
    setNewItem({ ...newItem, description: optimized });
    setIsOptimizing(false);
  };

  const handleSellSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title || newItem.price === undefined) return;
    
    const product: Product = {
      id: Date.now().toString(),
      title: newItem.title!,
      price: newItem.price!,
      category: newItem.category as any,
      description: newItem.description || '',
      image: `https://picsum.photos/400/300?random=${Date.now()}`,
      seller: 'You',
      condition: newItem.condition || 'Used',
      rating: 5.0 // New sellers start with 5 stars usually
    };

    // Save to storage
    storageService.addListing(product);
    
    // Update local state
    setProducts([product, ...products]);
    setIsSellModalOpen(false);
    setNewItem({ category: 'Kayak', title: '', price: 0, description: '', condition: 'Used' });
  };

  const openBuyModal = (product: Product) => {
    setSelectedProduct(product);
    setPaymentStatus('idle');
    setIsBuyModalOpen(true);
  };

  const handleConfirmPurchase = async () => {
    setPaymentStatus('processing');
    // Simulate API call to Stripe/Escrow service
    await new Promise(resolve => setTimeout(resolve, 2000));
    setPaymentStatus('success');
  };

  const closeBuyModal = () => {
    setIsBuyModalOpen(false);
    setSelectedProduct(null);
    setPaymentStatus('idle');
  };

  const resetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setConditionFilter('All');
    setMinRating(0);
  };

  const sellerFee = (newItem.price || 0) * 0.05;
  const netEarnings = (newItem.price || 0) - sellerFee;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Marketplace</h1>
            <p className="mt-1 text-slate-600">Buy and sell trusted gear. Protected by Escrow.</p>
          </div>
          <button
            onClick={() => setIsSellModalOpen(true)}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
          >
            <Plus className="-ml-1 mr-2 h-5 w-5" />
            Sell Item
          </button>
        </div>

        {/* Categories & Filters Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border ${showFilters ? 'bg-cyan-50 border-cyan-200 text-cyan-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}
          >
            <Filter size={16} />
            Filters
            {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6 shadow-sm animate-fade-in grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Price Range</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                  className="w-full rounded-md border-slate-300 border p-2 text-sm focus:ring-cyan-500 focus:border-cyan-500"
                />
                <span className="text-slate-400">-</span>
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                  className="w-full rounded-md border-slate-300 border p-2 text-sm focus:ring-cyan-500 focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Condition</label>
              <select 
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value as any)}
                className="w-full rounded-md border-slate-300 border p-2 text-sm focus:ring-cyan-500 focus:border-cyan-500"
              >
                <option value="All">All Conditions</option>
                <option value="New">New</option>
                <option value="Used">Used</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Min Seller Rating</label>
              <div className="flex items-center gap-2">
                 <select 
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full rounded-md border-slate-300 border p-2 text-sm focus:ring-cyan-500 focus:border-cyan-500"
                >
                  <option value={0}>Any Rating</option>
                  <option value={3}>3+ Stars</option>
                  <option value={4}>4+ Stars</option>
                  <option value={5}>5 Stars Only</option>
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button 
                onClick={resetFilters}
                className="text-sm text-slate-500 hover:text-slate-800 underline underline-offset-2"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden border border-slate-200 flex flex-col hover:shadow-md transition-shadow">
                <div className="h-48 w-full bg-slate-200 relative">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-900 shadow-sm">
                    {product.category}
                  </span>
                  {product.condition === 'New' && (
                    <span className="absolute top-2 left-2 bg-cyan-500/90 text-white backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold shadow-sm">
                      New
                    </span>
                  )}
                </div>
                <div className="p-4 flex-grow flex flex-col">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1 truncate">{product.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${product.condition === 'New' ? 'bg-cyan-50 border-cyan-100 text-cyan-700' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                      {product.condition}
                    </span>
                    <div className="flex items-center text-xs text-yellow-500 font-medium">
                       <Star size={12} fill="currentColor" className="mr-0.5" />
                       {product.rating.toFixed(1)}
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-3 pt-4 border-t border-slate-100">
                      <span className="text-xl font-bold text-cyan-700">${product.price}</span>
                      <span className="text-xs text-slate-400">By {product.seller}</span>
                    </div>
                    <button
                      onClick={() => openBuyModal(product)}
                      className="w-full flex items-center justify-center gap-2 py-2 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-800 transition-colors"
                    >
                      <ShoppingCart size={16} />
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
             <div className="col-span-full py-12 text-center text-slate-500">
               <div className="flex justify-center mb-4">
                 <Filter size={48} className="text-slate-200" />
               </div>
               <p className="text-lg">No products match your filters.</p>
               <button onClick={resetFilters} className="text-cyan-600 font-medium mt-2 hover:underline">
                 Clear all filters
               </button>
             </div>
          )}
        </div>
      </div>

      {/* Sell Modal */}
      {isSellModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-slate-900 bg-opacity-75 transition-opacity" onClick={() => setIsSellModalOpen(false)}></div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg leading-6 font-medium text-slate-900">List an Item</h3>
                <button onClick={() => setIsSellModalOpen(false)} className="text-slate-400 hover:text-slate-500">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSellSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Category</label>
                    <select
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md border"
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value as any })}
                    >
                      <option>Kayak</option>
                      <option>Canoe</option>
                      <option>Paddle</option>
                      <option>Gear</option>
                    </select>
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-slate-700">Condition</label>
                    <select
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md border"
                      value={newItem.condition}
                      onChange={(e) => setNewItem({ ...newItem, condition: e.target.value as any })}
                    >
                      <option>Used</option>
                      <option>New</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Title</label>
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md border p-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    value={newItem.title}
                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Price ($)</label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-slate-500 sm:text-sm">$</span>
                    </div>
                    <input
                      type="number"
                      required
                      min="0"
                      className="focus:ring-cyan-500 focus:border-cyan-500 block w-full pl-7 sm:text-sm border-slate-300 rounded-md border p-2 outline-none"
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  {/* Fee Calculation Display */}
                  <div className="mt-3 bg-slate-50 p-3 rounded-md border border-slate-100 text-sm">
                    <div className="flex justify-between text-slate-600 mb-1">
                      <span>Listing Price:</span>
                      <span>${(newItem.price || 0).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-red-500 mb-1">
                      <span>Service Fee (5%):</span>
                      <span>-${sellerFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-slate-900 pt-2 border-t border-slate-200">
                      <span>You Receive:</span>
                      <span>${netEarnings.toFixed(2)}</span>
                    </div>
                    <div className="mt-2 text-xs text-slate-500 flex items-center">
                      <ShieldCheck size={12} className="mr-1 text-emerald-600" />
                      Funds released after buyer receives item.
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 flex justify-between">
                    Description
                    <button
                      type="button"
                      onClick={handleOptimize}
                      disabled={isOptimizing || !newItem.description}
                      className="text-xs text-cyan-600 hover:text-cyan-800 font-semibold disabled:opacity-50"
                    >
                      {isOptimizing ? 'Optimizing...' : 'AI Enhance'}
                    </button>
                  </label>
                  <textarea
                    rows={4}
                    className="mt-1 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md border p-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    placeholder="Describe condition, brand, usage..."
                  />
                </div>

                <div className="mt-5 sm:mt-6">
                  <button
                    type="submit"
                    className="inline-flex justify-center w-full rounded-md border border-transparent shadow-sm px-4 py-2 bg-cyan-600 text-base font-medium text-white hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 sm:text-sm"
                  >
                    List Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Secure Buy Modal (Escrow / Stripe) */}
      {isBuyModalOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-slate-900 bg-opacity-75 transition-opacity" onClick={closeBuyModal}></div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full sm:p-6">
              
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg leading-6 font-bold text-slate-900 flex items-center">
                    <Lock size={18} className="text-emerald-500 mr-2" />
                    Secure Checkout
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Powered by PaddleSafe Escrow</p>
                </div>
                <button onClick={closeBuyModal} className="text-slate-400 hover:text-slate-500">
                  <X size={24} />
                </button>
              </div>

              {/* Content based on status */}
              {paymentStatus === 'success' ? (
                <div className="text-center py-6">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-4">
                    <CheckCircle className="h-10 w-10 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Payment Secured!</h3>
                  <p className="text-slate-600 mt-2 mb-6">
                    Your funds are now held in escrow. We have notified <strong>{selectedProduct.seller}</strong> to ship your item.
                  </p>
                  <button
                    onClick={closeBuyModal}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-slate-900 text-base font-medium text-white hover:bg-slate-800 focus:outline-none sm:text-sm"
                  >
                    Return to Marketplace
                  </button>
                </div>
              ) : (
                <>
                  {/* Order Summary */}
                  <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-100">
                    <div className="flex items-center space-x-3 mb-4">
                      <img src={selectedProduct.image} alt={selectedProduct.title} className="w-12 h-12 rounded object-cover bg-slate-200" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">{selectedProduct.title}</p>
                        <p className="text-xs text-slate-500">{selectedProduct.category} • {selectedProduct.condition}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Subtotal</span>
                        <span>${selectedProduct.price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Escrow Fee</span>
                        <span>$1.00</span>
                      </div>
                      <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-lg text-slate-900">
                        <span>Total</span>
                        <span>${(selectedProduct.price + 1).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Mock Credit Card Form */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Card Details</label>
                      <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <CreditCard className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                          type="text"
                          className="focus:ring-cyan-500 focus:border-cyan-500 block w-full pl-10 sm:text-sm border-slate-300 rounded-md border p-2.5 outline-none"
                          placeholder="0000 0000 0000 0000"
                          disabled={paymentStatus === 'processing'}
                        />
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-1/2">
                        <input
                          type="text"
                          className="focus:ring-cyan-500 focus:border-cyan-500 block w-full sm:text-sm border-slate-300 rounded-md border p-2.5 outline-none"
                          placeholder="MM / YY"
                          disabled={paymentStatus === 'processing'}
                        />
                      </div>
                      <div className="w-1/2">
                        <input
                          type="text"
                          className="focus:ring-cyan-500 focus:border-cyan-500 block w-full sm:text-sm border-slate-300 rounded-md border p-2.5 outline-none"
                          placeholder="CVC"
                          disabled={paymentStatus === 'processing'}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Escrow Badge */}
                  <div className="flex items-start gap-2 p-3 bg-emerald-50 rounded-md mb-6 text-xs text-emerald-800 border border-emerald-100">
                    <ShieldCheck size={16} className="mt-0.5 flex-shrink-0" />
                    <p>
                      <strong>Buyer Protection:</strong> Your payment is held securely in escrow. Funds are not released to the seller until you confirm you have received the item as described.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmPurchase}
                    disabled={paymentStatus === 'processing'}
                    className="w-full inline-flex justify-center items-center rounded-md border border-transparent shadow-sm px-4 py-3 bg-cyan-600 text-base font-medium text-white hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 sm:text-sm disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {paymentStatus === 'processing' ? (
                      <>
                        <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                        Processing...
                      </>
                    ) : (
                      <>Pay ${(selectedProduct.price + 1).toFixed(2)}</>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;