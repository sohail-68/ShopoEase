


import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal, X, Tag, Star, ChevronLeft, ChevronRight,
  Search, Check, Sparkles, Truck, CreditCard, ArrowRight, Inbox,
} from "lucide-react"
const SearchPage = () => {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [allFeatures, setAllFeatures] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
    limit: 4,
  });
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false); // Mobile filter toggle

  const search = params.get("q") || "";
  const category = params.get("category") || "";
  const subCategory = params.get("subCategory") || "";
  const subSubCategory = params.get("subSubCategory") || "";
  const navigate = useNavigate();


  // 🔥 Fetch products (with filters + pagination)
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      queryParams.append("page", pagination.page);
      queryParams.append("limit", pagination.limit);

      if (search) queryParams.append("search", search);
      if (category) queryParams.append("category", category);
      if (subCategory) queryParams.append("subCategory", subCategory);
      if (subSubCategory) queryParams.append("subSubCategory", subSubCategory);

      params.forEach((value, key) => {
        if (!["q", "page", "limit", "category", "subCategory", "subSubCategory"].includes(key)) {
          queryParams.append(key, value);
        }
      });

      const res = await fetch(`https://angular-server-mxyp.onrender.com/api/products?${queryParams.toString()}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await res.json();

      setProducts(data.products || []);
      setPagination((prev) => ({
        ...prev,
        page: data.page || 1,
        pages: data.pages || 1,
        total: data.total || 0,
      }));

      if (data.featuresSummary) {
        setAllFeatures(data.featuresSummary);
      }

    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };
  console.log(allFeatures);
  console.log(products);
  

  const handleFeatureFilter = (featureKey, featureValue, isChecked) => {
    const newParams = new URLSearchParams(params);
    console.log(newParams);
    
    if (isChecked) {
      newParams.set(featureKey, featureValue);
    } else {
      newParams.delete(featureKey);
    }
    newParams.set("page", "1");
    setParams(newParams);
    setPagination((prev) => ({ ...prev, page: 1 }));
    setShowFilters(false); 
  };

  const clearFeatureFilters = () => {
    const newParams = new URLSearchParams(params);
    Object.keys(allFeatures).forEach((key) => newParams.delete(key));
    setParams(newParams);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const clearAllFilters = () => {
    const newParams = new URLSearchParams();
    if (search) newParams.set("q", search);
    if (category) newParams.set("category", category);
    if (subCategory) newParams.set("subCategory", subCategory);
    if (subSubCategory) newParams.set("subSubCategory", subSubCategory);
    setParams(newParams);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

const CARD  = "bg-white border border-stone-200/80 rounded-2xl";
const RING  = "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";
const BTN   = "inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold transition-all active:scale-[0.98]";
const EASE  = "transition-all duration-200 ease-out"

  useEffect(() => {
    fetchProducts();
  }, [pagination.page, params]);

  const dynamicFeatures = allFeatures;
  const hasActiveFeatureFilters = Object.keys(dynamicFeatures).some((key) => params.get(key));
  const hasActiveCategoryFilters = category || subCategory || subSubCategory;
  console.log(Object.keys(dynamicFeatures));
  

  return (
   <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-50 text-stone-900">

  {/* ============================================================
      MOBILE STICKY FILTER BAR
  ============================================================ */}
  <div className="lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-sm shadow-stone-900/5">
    <div className="flex items-center justify-between gap-3 px-4 h-14">
      <button
        onClick={() => setShowFilters(true)}
        className={`${BTN} bg-stone-900 text-white hover:bg-stone-800 shadow-sm shadow-stone-900/20 ${RING}`}
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filters
        {hasActiveFeatureFilters && (
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
        )}
      </button>

      <div className="flex items-center gap-2 min-w-0">
        {pagination.total > 0 && (
          <span className="text-xs font-medium text-stone-500 whitespace-nowrap tabular-nums">
            {pagination.total} items
          </span>
        )}
        {(hasActiveFeatureFilters || category) && (
          <>
            <span className="w-px h-4 bg-stone-200" />
            <button
              onClick={clearAllFilters}
              className={`text-xs font-semibold text-orange-600 hover:text-orange-700 rounded px-1 ${RING}`}
            >
              Clear
            </button>
          </>
        )}
      </div>
    </div>
  </div>

  <div className="flex flex-col lg:flex-row lg:gap-6 lg:px-6 lg:py-6">

    {/* ============================================================
        SIDEBAR / FILTERS
    ============================================================ */}
    <aside
      className={`
        ${showFilters ? "fixed inset-0 z-50 flex" : "hidden"}
        lg:static lg:flex lg:z-auto lg:inset-auto
        lg:w-72 lg:shrink-0
      `}
    >
      {showFilters && (
        <button
          aria-label="Close filters"
          onClick={() => setShowFilters(false)}
          className="lg:hidden absolute inset-0 bg-stone-900/50 backdrop-blur-sm"
        />
      )}

      <div className="
        relative w-full lg:w-full
        lg:sticky lg:top-6 lg:self-start
        bg-white
        lg:border lg:border-stone-200/80 lg:rounded-2xl
        lg:shadow-sm lg:shadow-stone-900/5
        h-full lg:h-auto
        overflow-y-auto
        shadow-xl lg:shadow-sm
        animate-[slideIn_.25s_cubic-bezier(0.16,1,0.3,1)]
      ">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-stone-100 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-stone-100 grid place-items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-stone-700" />
            </span>
            <h3 className="text-sm font-semibold text-stone-900 tracking-tight">
              Filters
            </h3>
          </div>
          <div className="flex items-center gap-1">
            {(hasActiveFeatureFilters || category) && (
              <button
                onClick={clearAllFilters}
                className={`text-xs font-medium text-orange-600 hover:text-orange-700 ${RING} rounded px-2 py-1`}
              >
                Reset
              </button>
            )}
            <button
              onClick={() => setShowFilters(false)}
              className={`lg:hidden p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 ${RING}`}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-6">
          {/* Active context */}
          {(search || category) && (
            <div className="rounded-xl bg-gradient-to-br from-stone-50 to-white border border-stone-200/80 p-3.5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-[0.08em] text-stone-500 font-bold">
                  Showing results
                </p>
                <span className="text-[10px] font-semibold text-stone-400 tabular-nums">
                  {pagination.total}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {search && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white border border-stone-200 text-xs text-stone-700">
                    <Search className="w-3 h-3 text-stone-400" />
                    “{search}”
                  </span>
                )}
                {category && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white border border-stone-200 text-xs text-stone-700">
                    <Tag className="w-3 h-3 text-stone-400" />
                    {category}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Dynamic features */}
          {Object.keys(dynamicFeatures).length > 0 ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-stone-900">
                  Product features
                </h4>
                {hasActiveFeatureFilters && (
                  <button
                    onClick={clearFeatureFilters}
                    className={`text-xs font-medium text-orange-600 hover:text-orange-700 ${RING} rounded px-1`}
                  >
                    Clear
                  </button>
                )}
              </div>

              {Object.keys(dynamicFeatures).map((featureKey) => (
                <div
                  key={featureKey}
                  className="border-b border-stone-100 pb-5 last:border-b-0 last:pb-0"
                >
                  <h5 className="text-[11px] uppercase tracking-[0.08em] text-stone-500 font-bold mb-3 capitalize">
                    {featureKey}
                  </h5>
                  {/* {console.log(Object.keys(dynamicFeatures))} */}
                  {console.log(dynamicFeatures[featureKey])}
                  <ul className="space-y-1.5">
                    {dynamicFeatures[featureKey].map((value) => {
                      const checked = params.get(featureKey) === value;
                      return (
                        <li key={value}>
                          <button
                            onClick={() =>
                              handleFeatureFilter(featureKey, value, !checked)
                            }
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-all duration-150 ${RING} ${
                              checked
                                ? "bg-indigo-50 text-indigo-700 font-medium shadow-sm shadow-indigo-500/5"
                                : "text-stone-700 hover:bg-stone-50"
                            }`}
                            aria-pressed={checked}
                          >
                            <span
                              className={`w-[18px] h-[18px] rounded-md grid place-items-center border-[1.5px] transition-all shrink-0 ${
                                checked
                                  ? "bg-indigo-600 border-indigo-600 text-white scale-105"
                                  : "border-stone-300 bg-white"
                              }`}
                            >
                              {checked && (
                                <Check className="w-3 h-3" strokeWidth={3} />
                              )}
                            </span>
                            <span className="flex-1 truncate">{value}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            !loading &&
            products.length > 0 && (
              <div className="rounded-xl bg-orange-50 border border-orange-200 p-3.5">
                <p className="text-xs text-orange-800 font-medium">
                  No feature filters available for this selection
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </aside>

    {/* ============================================================
        PRODUCTS AREA
    ============================================================ */}
    <main className="flex-1 min-w-0 px-4 lg:px-0 pb-10 lg:pb-0">

      {/* Page title */}
      <header className="mb-6 pb-5 border-b border-stone-200/70">
        <p className="text-[10px] uppercase tracking-[0.1em] text-stone-500 font-bold mb-1.5">
          {search ? "Search results" : category ? "Category" : "Catalog"}
        </p>
        <div className="flex items-end justify-between gap-3 flex-wrap">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
            {search ? `"${search}"` : category ? category : "All products"}
          </h1>
          {pagination.total > 0 && (
            <p className="text-sm text-stone-500 tabular-nums">
              <span className="font-semibold text-stone-700">
                {pagination.total}
              </span>{" "}
              results
              <span className="mx-1.5 text-stone-300">·</span>
              Page {pagination.page}/{pagination.pages}
            </p>
          )}
        </div>
      </header>

      {/* ---- Loading skeletons ---- */}
      {loading && (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white border border-stone-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 animate-pulse"
            >
              <div className="w-full sm:w-40 lg:w-48 h-48 sm:h-40 lg:h-48 rounded-xl bg-stone-100 shrink-0" />
              <div className="flex-1 space-y-2.5 py-1">
                <div className="h-4 bg-stone-100 rounded-md w-3/4" />
                <div className="h-3 bg-stone-100 rounded-md w-1/3" />
                <div className="h-3 bg-stone-100 rounded-md w-1/2" />
                <div className="flex gap-1.5 pt-1">
                  <div className="h-5 w-16 bg-stone-100 rounded-md" />
                  <div className="h-5 w-20 bg-stone-100 rounded-md" />
                </div>
                <div className="h-7 bg-stone-100 rounded-md w-28 mt-auto" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ---- Products list ---- */}
      {!loading && products.length > 0 && (
        <>
          <ul className="space-y-3">
            {products.map((product) => (
              <li key={product._id}>
                <article
                  onClick={() => navigate(`/productDetails/${product._id}`)}
                  className={`${CARD} p-4 flex flex-col sm:flex-row gap-4 cursor-pointer group hover:border-stone-300 hover:shadow-lg hover:shadow-stone-900/5 transition-all duration-200 ease-out`}
                >
                  {/* Image */}
                  <div className="w-full sm:w-40 lg:w-48 h-48 sm:h-40 lg:h-48 rounded-xl overflow-hidden bg-gradient-to-br from-stone-100 to-stone-50 border border-stone-100 shrink-0 relative">
                    <img
                      src={
                        product.images?.[0]
                          ? `https://angular-server-mxyp.onrender.com${product.images[0]}`
                          : "/placeholder-image.jpg"
                      }
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/[0.03] transition-colors" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <h3 className="text-[15px] sm:text-base font-semibold text-stone-900 leading-snug line-clamp-2 group-hover:text-indigo-700 transition-colors flex-1 min-w-0">
                        {product.name}
                      </h3>
                      {product.stock > 0 && product.stock <= 10 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-orange-50 text-orange-700 border border-orange-100 shrink-0">
                          Only {product.stock} left
                        </span>
                      )}
                    </div>

                    {/* Brand & category */}
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      {product.brand && (
                        <span className="inline-flex items-center gap-1 text-xs text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                          <Tag className="w-3 h-3" />
                          {product.brand}
                        </span>
                      )}
                      {product.category && (
                        <span className="text-xs text-stone-500">
                          {product.category}
                        </span>
                      )}
                    </div>

                    {/* Rating badge */}
                    {product.rating > 0 && (
                      <div className="flex items-center gap-2 mt-2.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-100">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold text-amber-900 tabular-nums">
                            {product.rating.toFixed(1)}
                          </span>
                        </span>
                        <span className="text-xs text-stone-500">
                          {product.numReviews || 0} reviews
                        </span>
                      </div>
                    )}

                    {/* Feature chips */}
                    {product.features &&
                      Object.keys(product.features).length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {Object.entries(product.features)
                            .slice(0, 4)
                            .map(([k, v]) => (
                              <span
                                key={k}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-stone-50 text-stone-700 text-[11px] border border-stone-200"
                              >
                                <span className="font-semibold text-stone-900">
                                  {k}
                                </span>
                                <span className="text-stone-400">·</span>
                                <span className="truncate max-w-[90px]">
                                  {String(v)}
                                </span>
                              </span>
                            ))}
                        </div>
                      )}

                    {/* Delivery hints (mobile only) */}
                    <div className="flex items-center gap-3 mt-3 sm:hidden text-[11px] text-stone-500">
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                        <Truck className="w-3.5 h-3.5" /> Free delivery
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" /> COD
                      </span>
                    </div>
                  </div>

                  {/* Price & CTA — buy box (no hard border) */}
                  <div className="w-full sm:w-52 lg:w-56 shrink-0 flex flex-col sm:items-end justify-between gap-3 sm:bg-stone-50 sm:rounded-xl sm:p-3 mt-2 sm:mt-0">
                    <div className="sm:text-right">
                      {product.originalPrice &&
                      product.originalPrice > product.price ? (
                        <>
                          <div className="flex items-baseline gap-2 sm:justify-end">
                            <span className="text-xl sm:text-2xl font-bold text-stone-900 tabular-nums">
                              ₹{product.price.toLocaleString()}
                            </span>
                            <span className="text-sm text-stone-400 line-through tabular-nums">
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-100">
                            <Sparkles className="w-3 h-3" />
                            {Math.round(
                              (1 - product.price / product.originalPrice) * 100
                            )}
                            % off
                          </span>
                        </>
                      ) : (
                        <span className="text-xl sm:text-2xl font-bold text-stone-900 tabular-nums">
                          ₹{product.price.toLocaleString()}
                        </span>
                      )}

                      <div className="hidden sm:flex flex-col items-end gap-1 mt-3 text-[11px]">
                        <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                          <Truck className="w-3.5 h-3.5" /> Free delivery
                        </span>
                        <span className="inline-flex items-center gap-1 text-stone-500">
                          <CreditCard className="w-3.5 h-3.5" /> COD available
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/productDetails/${product._id}`);
                      }}
                      className={`${BTN} w-full sm:w-auto bg-stone-900 text-white hover:bg-stone-800 shadow-sm shadow-stone-900/10 ${RING}`}
                    >
                      View details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          {/* ============================================================
              PAGINATION — EXACTLY AS YOUR ORIGINAL (untouched)
          ============================================================ */}
          {pagination.pages > 1 && (
            <div className="flex mt-2 flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-2">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page <= 1}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm ${
                    pagination.page <= 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  Prev
                </button>

                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => setPagination((prev) => ({ ...prev, page: num }))}
                    className={`px-3 py-1 rounded ${
                      num === pagination.page
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {num}
                  </button>
                ))}

                <button
                  onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page >= pagination.pages}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm ${
                    pagination.page >= pagination.pages
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  Next
                </button>
              </div>

              <div className="text-sm text-gray-600 mt-2 sm:mt-0">
                Page {pagination.page} of {pagination.pages}
              </div>
            </div>
          )}
        </>
      )}

      {/* ---- Empty state ---- */}
      {!loading && products.length === 0 && (
        <div className="bg-white border border-stone-200/80 rounded-2xl py-20 px-6 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-stone-100 to-stone-50 grid place-items-center ring-8 ring-stone-50">
            <Inbox className="w-8 h-8 text-stone-400" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-stone-900 tracking-tight">
            No products found
          </h3>
          <p className="text-sm text-stone-500 mt-2 max-w-xs mx-auto leading-relaxed">
            Try adjusting your filters or search terms to see more results.
          </p>
          <button
            onClick={clearAllFilters}
            className={`${BTN} mt-6 bg-stone-900 text-white hover:bg-stone-800 ${RING}`}
          >
            Clear all filters
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </main>
  </div>

  {/* Drawer animation */}
  <style>{`@keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }`}</style>
</div>
  );
};


export default SearchPage;
