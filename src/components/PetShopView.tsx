import { useMemo, useState } from 'react';
import { Bookmark, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { KARACHI_NEIGHBOURHOODS } from '../data/karachiData';
import { CartItem, ProductCategory, ShopOrder, ShopProduct } from '../types/pawpal';
import { SmartImage } from './SmartImage';

interface PetShopViewProps {
  products: ShopProduct[];
  cart: CartItem[];
  savedProductIds: string[];
  onToggleSaveProduct: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onUpdateCartQuantity: (productId: string, delta: number) => void;
  onPlaceOrder: (order: Omit<ShopOrder, 'id' | 'placedAt'>) => void;
  recentOrder: ShopOrder | null;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Dry Food',
  'Wet Food',
  'Treats',
  'Accessories',
  'Hygiene',
];

export function PetShopView({
  products,
  cart,
  savedProductIds,
  onToggleSaveProduct,
  onAddToCart,
  onUpdateCartQuantity,
  onPlaceOrder,
  recentOrder,
}: PetShopViewProps) {
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [petFilter, setPetFilter] = useState<'All Pets' | 'Cat' | 'Dog'>('All Pets');
  const [searchQuery, setSearchQuery] = useState('');
  const [bagOpen, setBagOpen] = useState(false);

  const [neighbourhood, setNeighbourhood] = useState<string>(KARACHI_NEIGHBOURHOODS[0]);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((prod) => {
      if (category !== 'All' && prod.category !== category) return false;
      if (petFilter !== 'All Pets' && prod.petType !== 'All Pets' && prod.petType !== petFilter) {
        return false;
      }
      if (q) {
        const hay = `${prod.name} ${prod.brand} ${prod.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, category, petFilter, searchQuery]);

  const bagItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const bagDetails = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is { productId: string; quantity: number; product: ShopProduct } => Boolean(x));

  const subtotalPkr = bagDetails.reduce(
    (sum, entry) => sum + entry.product.pricePkr * entry.quantity,
    0
  );
  const deliveryFeePkr = subtotalPkr > 0 ? (subtotalPkr >= 5000 ? 0 : 250) : 0;
  const totalPkr = subtotalPkr + deliveryFeePkr;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim()) {
      setCheckoutError('Please enter your Karachi street address and contact number.');
      return;
    }
    setCheckoutError('');
    onPlaceOrder({
      items: bagDetails.map((b) => ({
        productName: b.product.name,
        quantity: b.quantity,
        pricePkr: b.product.pricePkr,
      })),
      totalPkr,
      neighbourhood,
      address: address.trim(),
      phone: phone.trim(),
    });
    setAddress('');
    setPhone('');
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-teal-800 mb-2">
            Karachi Same-Day Dispatch · Cash on Delivery Available
          </p>
          <h1
            className="font-display text-3xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Pet food, treats &amp; daily accessories
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Curated nutrition, coat care, and accessories suited for Karachi homes. Free delivery
            on orders above PKR 5,000.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Shopping Bag ({bagItemCount})</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                category === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(['All Pets', 'Cat', 'Dog'] as const).map((pet) => (
              <button
                key={pet}
                type="button"
                onClick={() => setPetFilter(pet)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  petFilter === pet
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {pet}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search food or accessories..."
              aria-label="Search shop products"
              className="w-full sm:w-60 pl-9 pr-3 py-2 min-h-[42px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl py-14 px-6 text-center">
          <p className="text-base font-medium text-slate-900">No products match your search</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setPetFilter('All Pets');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
          >
            Show All Essentials
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isSaved = savedProductIds.includes(product.id);
            const qtyInBag =
              cart.find((c) => c.productId === product.id)?.quantity || 0;

            return (
              <article
                key={product.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SmartImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    fallbackLabel={product.name}
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500">
                    <span className="font-medium text-teal-800">{product.brand}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{product.petType}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{product.weightOrSize}</span>
                  </p>

                  <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 leading-snug">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-100">
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      PKR {product.pricePkr.toLocaleString()}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleSaveProduct(product.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${product.name} from saved items`
                            : `Save ${product.name}`
                        }
                        className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-teal-700 bg-teal-50 text-teal-800'
                            : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-teal-700' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id)}
                        className="px-3.5 py-2 min-h-[40px] bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {qtyInBag > 0 ? `In Bag (${qtyInBag})` : 'Add to Bag'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Slide-Over Shopping Bag Drawer */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <div className="w-full max-w-md bg-white h-full flex flex-col border-l border-slate-200 shadow-xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Shopping Bag ({bagItemCount})
              </h2>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close bag"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {recentOrder && bagDetails.length === 0 && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-sm font-semibold text-emerald-900">
                    Order Confirmed · {recentOrder.id}
                  </p>
                  <p className="text-xs text-emerald-800 mt-1">
                    Dispatching to {recentOrder.neighbourhood}. Total payable on delivery:{' '}
                    <span className="font-mono font-semibold tabular-nums">
                      PKR {recentOrder.totalPkr.toLocaleString()}
                    </span>
                    .
                  </p>
                </div>
              )}

              {bagDetails.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-slate-800">Your shopping bag is empty</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Add pet food, litter, or accessories to schedule delivery in Karachi.
                  </p>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-slate-100">
                    {bagDetails.map(({ product, quantity }) => (
                      <li key={product.id} className="py-3.5 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                            PKR {product.pricePkr.toLocaleString()} × {quantity}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQuantity(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-xs font-mono font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQuantity(product.id, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span className="font-mono tabular-nums">
                        PKR {subtotalPkr.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Karachi Delivery</span>
                      <span className="font-mono tabular-nums">
                        {deliveryFeePkr === 0 ? 'Free' : `PKR ${deliveryFeePkr}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-slate-900 pt-2 border-t border-slate-100">
                      <span>Total (Cash on Delivery)</span>
                      <span className="font-mono tabular-nums">
                        PKR {totalPkr.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <form onSubmit={handleCheckout} className="space-y-3 pt-4 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-900">Delivery Details</p>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Karachi Neighbourhood
                      </label>
                      <select
                        value={neighbourhood}
                        onChange={(e) => setNeighbourhood(e.target.value)}
                        className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        {KARACHI_NEIGHBOURHOODS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Street Address / House or Flat No.
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="e.g. House 18-B, Khayaban-e-Muhafiz"
                        className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 1234567"
                        className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg font-mono"
                      />
                    </div>

                    {checkoutError && (
                      <p className="text-xs text-red-700 font-medium">{checkoutError}</p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 min-h-[46px] bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Place Cash-on-Delivery Order
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
