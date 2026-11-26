import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Search, ShoppingCart, User, Menu, X, TrendingUp, Star, ArrowRight, TagIcon } from 'lucide-react';
import { GetAllCategory } from '../services/homeapi';
import {
  FiArrowRight, FiChevronRight, FiChevronDown, FiGrid,
  FiTag, FiPackage, FiZap, FiTrendingUp, FiLayers,
} from "react-icons/fi";
const HomePage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [hoverEnter, setHoverEnter] = useState(null);
    const [hoverSubIndex, setHoverSubIndex] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const res = await GetAllCategory();
            
            if (res.data && res.data.success) {
                setCategories(res.data.data);
            } else {
                setError('Failed to fetch categories');
            }
        } catch (err) {
            console.error('Error fetching categories:', err);
            setError('Error loading categories. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    const getCategoryIcon = (categoryName) => {
        const iconMap = {
            'electronics': '💻',
            'fashion': '👗',
            'phone': '📱',
            'shirt': '👕',
            'suit': '👔',
            'gadda': '🛏️',
            'voltaas': '🔌',
            'mobile': '📱',
            'laptop': '💻',
            'tv': '📺',
            'camera': '📷',
            'watch': '⌚',
            'shoes': '👟',
            'bag': '👜',
            'book': '📚',
            'toy': '🧸',
            'home': '🏠',
            'kitchen': '🍳',
            'food': '🍔',
            'health': '💊',
            'sports': '⚽',
            'beauty': '💄',
            'jewelry': '💍',
            'car': '🚗',
            'bike': '🚲',
            'gift': '🎁',
            'default': '📦'
        };

        const lowerName = categoryName.toLowerCase();
        for (const [key, icon] of Object.entries(iconMap)) {
            if (lowerName.includes(key)) {
                return icon;
            }
        }
        return iconMap.default;
    };

    console.log(categories);
    
    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            navigate(`/results?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const featuredCategories = categories.slice(0, 8);
const card  = "bg-white border border-slate-200 rounded-2xl";
const ring  = "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";
const chip  = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium";

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#2874f0] mx-auto"></div>
                    <p className="mt-6 text-gray-600 text-lg">Loading amazing categories...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
                <div className="text-center max-w-md p-8 bg-white rounded-2xl shadow-xl">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-3xl">⚠️</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{error}</h3>
                    <button 
                        onClick={fetchCategories}
                        className="bg-[#2874f0] text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-all duration-200 font-semibold shadow-lg"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
   <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-50 text-stone-900">

  {/* ============================================================
      HERO BANNER
  ============================================================ */}
  <section className="container mx-auto px-4 max-w-7xl pt-6 pb-4">
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 text-white">

      {/* Grid pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Glow blobs */}
      <div aria-hidden className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-indigo-500/30 blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-8 p-6 sm:p-10 lg:p-14">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium">
            <span className="text-amber-300">⚡</span>
            Big Billion Days • Live now
          </span>

          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
            Up to <span className="text-amber-300">80% off</span> on
            Electronics, Fashion &amp; more
          </h1>

          <p className="mt-4 text-slate-300 max-w-lg text-[15px] leading-relaxed">
            Limited-time deals across thousands of products. Free delivery on
            orders above ₹499 and easy 7-day returns.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/results")}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100 active:scale-[0.98] transition-all"
            >
              Shop now <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate("/results?category=Electronics")}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-all"
            >
              Explore electronics
            </button>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3 max-w-md">
            {[
              { k: "10k+", v: "Products" },
              { k: "24h", v: "Deal refresh" },
              { k: "7d", v: "Easy returns" },
            ].map((s) => (
              <div key={s.v} className="rounded-xl bg-white/5 border border-white/10 px-3 py-2.5">
                <dd className="text-lg font-bold leading-none">{s.k}</dd>
                <dt className="text-[11px] text-slate-400 mt-1">{s.v}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right floating card (desktop) */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 rounded-2xl rotate-3 blur-lg" />
            <div className="relative bg-white text-slate-900 rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold">
                  ⚡ Flash deal
                </span>
                <span className="text-xs text-stone-500">Ends soon</span>
              </div>
              <div className="mt-4 aspect-[4/3] rounded-xl bg-gradient-to-br from-stone-100 to-stone-200 grid place-items-center text-5xl">
                📦
              </div>
              <h3 className="mt-4 font-semibold text-stone-900">Wireless Headphones</h3>
              <p className="text-sm text-stone-500">Premium noise cancelling</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xl font-bold text-stone-900">₹4,999</span>
                <span className="text-sm text-stone-400 line-through">₹9,999</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold ml-auto">
                  50% off
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* ============================================================
      FEATURED CATEGORIES
  ============================================================ */}
  <section className="container mx-auto px-4 max-w-7xl py-10">
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
          Featured categories
        </h2>
        <p className="text-sm text-stone-500 mt-1">
          Hover or tap a category to preview what's inside
        </p>
      </div>
      <button
        onClick={() => navigate("/results")}
        className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 rounded-lg px-2 py-1"
      >
        View all <ChevronRight className="w-4 h-4" />
      </button>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
      {featuredCategories.map((category, index) => {
        const isOpen = hoverEnter === index;
        const hasSubs = category.subCategories?.length > 0;
        const flipPanel = index >= featuredCategories.length - 2;

        return (
          <div
            key={index}
            className="relative"
            onMouseEnter={() => setHoverEnter(index)}
            onMouseLeave={() => {
              setHoverEnter(null);
              setHoverSubIndex(null);
            }}
          >
            {/* Card */}
            <button
              onClick={() => navigate(`/results?category=${category.category}`)}
              className={`w-full group relative flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 ease-out
                ${
                  isOpen
                    ? "bg-indigo-50 border-indigo-200 shadow-md -translate-y-0.5"
                    : "bg-white border-stone-200 hover:bg-white hover:border-indigo-200 hover:-translate-y-0.5 hover:shadow-md"
                }`}
              aria-haspopup={hasSubs ? "true" : undefined}
              aria-expanded={hasSubs ? isOpen : undefined}
            >
              <span
                className={`w-12 h-12 grid place-items-center rounded-xl text-xl transition-all duration-200 ${
                  isOpen
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "bg-stone-100 text-indigo-600 group-hover:bg-indigo-50"
                }`}
              >
                {getCategoryIcon(category.category)}
              </span>

              <span className="text-[13px] font-semibold text-stone-800 group-hover:text-indigo-700 line-clamp-1">
                {category.category}
              </span>

              <span className="text-[11px] text-stone-500">
                {category.subCategories?.length ?? 0} sub
              </span>

              {hasSubs && (
                <ChevronDown
                  className={`absolute top-2 right-2 w-3.5 h-3.5 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-indigo-500" : "text-stone-300"
                  }`}
                />
              )}
            </button>

            {/* Mega Panel */}
            {isOpen && hasSubs && (
              <div
                role="menu"
                className={`hidden lg:block absolute top-full mt-2 w-[320px] bg-white border border-stone-200 rounded-2xl shadow-2xl shadow-stone-900/10 overflow-hidden z-50
                  ${flipPanel ? "right-0" : "left-0"}`}
              >
                {/* Panel header */}
                <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between bg-gradient-to-r from-indigo-50 to-stone-50">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wide text-stone-500 font-semibold">
                      Category
                    </p>
                    <h4 className="text-sm font-semibold text-stone-900 truncate">
                      {category.category}
                    </h4>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white text-indigo-700 text-[11px] font-semibold border border-indigo-100">
                    {category.subCategories.length} sub
                  </span>
                </div>

                {/* Sub list */}
                <ul className="max-h-[340px] overflow-y-auto py-1">
                  {category.subCategories.map((subCategory, subIndex) => (
                    <li
                      key={subIndex}
                      className="relative"
                      onMouseEnter={() => setHoverSubIndex(subIndex)}
                      onMouseLeave={() => setHoverSubIndex(null)}
                    >
                      <button
                        onClick={() =>
                          navigate(
                            `/results?category=${category.category}&subCategory=${subCategory.subCategory}`
                          )
                        }
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-stone-50 transition-colors"
                      >
                        <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 grid place-items-center shrink-0">
                          <TagIcon />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-stone-800 truncate">
                            {subCategory.subCategory}
                          </span>
                          <span className="block text-[11px] text-stone-500">
                            {subCategory.subSubCategories?.length ?? 0} items
                          </span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                      </button>

                      {/* Sub-sub flyout */}
                      {hoverSubIndex === subIndex &&
                        subCategory.subSubCategories?.length > 0 && (
                          <div
                            className={`absolute top-0 w-[280px] bg-white border border-stone-200 rounded-xl shadow-2xl shadow-stone-900/10 overflow-hidden
                              ${flipPanel ? "right-full mr-2" : "left-full ml-2"}`}
                          >
                            <div className="px-3 py-2.5 border-b border-stone-100 bg-stone-50">
                              <p className="text-[11px] uppercase tracking-wide text-stone-500 font-semibold truncate">
                                {subCategory.subCategory}
                              </p>
                            </div>
                            <ul className="max-h-[260px] overflow-y-auto p-1.5">
                              {subCategory.subSubCategories.map(
                                (subSub, i) => (
                                  <li key={i}>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(
                                          `/results?category=${category.category}&subCategory=${subCategory.subCategory}&subSubCategory=${subSub}`
                                        );
                                      }}
                                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-sm text-stone-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                                      <span className="truncate flex-1">
                                        {subSub}
                                      </span>
                                      <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                                    </button>
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        )}
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <button
                  onClick={() =>
                    navigate(`/results?category=${category.category}`)
                  }
                  className="w-full h-11 text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors border-t border-stone-100"
                >
                  View all in {category.category}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  </section>

  {/* ============================================================
      ALL CATEGORIES
  ============================================================ */}
  <section className="container mx-auto px-4 max-w-7xl pb-14">
    <div className="text-center max-w-2xl mx-auto mb-10">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3 border border-indigo-100">
        📁 Browse catalog
      </span>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
        All categories
      </h2>
      <p className="text-stone-500 mt-2">
        Explore{" "}
        <span className="font-semibold text-stone-700">
          {categories.length}
        </span>{" "}
        categories with amazing deals
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {categories.map((category, index) => {
        const isOpenCat =
          selectedCategory?.category === category.category;

        // Accent rotation
        const accents = [
          { soft: "bg-indigo-50 text-indigo-600", solid: "bg-indigo-600", border: "border-indigo-200" },
          { soft: "bg-orange-50 text-orange-600", solid: "bg-orange-600", border: "border-orange-200" },
          { soft: "bg-emerald-50 text-emerald-600", solid: "bg-emerald-600", border: "border-emerald-200" },
          { soft: "bg-rose-50 text-rose-600", solid: "bg-rose-600", border: "border-rose-200" },
          { soft: "bg-sky-50 text-sky-600", solid: "bg-sky-600", border: "border-sky-200" },
          { soft: "bg-violet-50 text-violet-600", solid: "bg-violet-600", border: "border-violet-200" },
        ];
        const accent = accents[index % accents.length];

        return (
          <article
            key={index}
            className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ease-out ${
              isOpenCat
                ? `${accent.border} shadow-lg shadow-stone-900/5`
                : "border-stone-200 hover:border-stone-300 hover:shadow-md"
            }`}
          >
            {/* Header */}
            <button
              onClick={() =>
                setSelectedCategory(
                  isOpenCat ? null : category
                )
              }
              aria-expanded={isOpenCat}
              className={`w-full flex items-center gap-3 p-4 text-left transition-colors ${
                isOpenCat ? "bg-stone-50" : "hover:bg-stone-50"
              }`}
            >
              <span
                className={`w-11 h-11 rounded-xl grid place-items-center text-xl shrink-0 transition-all duration-200 ${
                  isOpenCat
                    ? `${accent.solid} text-white shadow-md`
                    : accent.soft
                }`}
              >
                {getCategoryIcon(category.category)}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-semibold text-stone-900 truncate">
                  {category.category}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  {category.subCategories.length} sub-categories
                </p>
              </div>

              <span
                className={`w-8 h-8 grid place-items-center rounded-lg transition-all duration-200 ${
                  isOpenCat
                    ? "bg-white shadow-sm text-stone-700"
                    : "text-stone-400"
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpenCat ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            {/* Expandable body */}
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpenCat
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-stone-100 bg-stone-50/40 p-3 space-y-2">
                  {category.subCategories.length === 0 ? (
                    <div className="text-center py-4 text-sm text-stone-500">
                      No sub-categories available
                    </div>
                  ) : (
                    category.subCategories.map((subCategory, subIdx) => {
                      const isOpenSub =
                        selectedSubCategory?.subCategory ===
                        subCategory.subCategory;
                      return (
                        <div
                          key={subIdx}
                          className={`bg-white rounded-xl border overflow-hidden transition-colors ${
                            isOpenSub
                              ? "border-emerald-200"
                              : "border-stone-200"
                          }`}
                        >
                          <button
                            onClick={() =>
                              setSelectedSubCategory(
                                isOpenSub ? null : subCategory
                              )
                            }
                            aria-expanded={isOpenSub}
                            className={`w-full flex items-center gap-3 p-3 text-left transition-colors ${
                              isOpenSub
                                ? "bg-emerald-50/50"
                                : "hover:bg-stone-50"
                            }`}
                          >
                            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 grid place-items-center shrink-0">
                              <TagIcon />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-medium text-stone-800 truncate">
                                {subCategory.subCategory}
                              </span>
                              <span className="block text-[11px] text-stone-500">
                                {subCategory.subSubCategories.length} items
                              </span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${
                                isOpenSub ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <div
                            className={`grid transition-all duration-300 ease-out ${
                              isOpenSub
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="border-t border-stone-100 p-2 space-y-0.5">
                                {subCategory.subSubCategories.length ===
                                0 ? (
                                  <div className="text-center py-2 text-xs text-stone-500">
                                    No items available
                                  </div>
                                ) : (
                                  subCategory.subSubCategories.map(
                                    (subSub, i) => (
                                      <button
                                        key={i}
                                        onClick={() =>
                                          navigate(
                                            `/results?category=${category.category}&subCategory=${subCategory.subCategory}&subSubCategory=${subSub}`
                                          )
                                        }
                                        className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-sm text-stone-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                                      >
                                        <span className="flex items-center gap-2 min-w-0">
                                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                                          <span className="truncate">
                                            {subSub}
                                          </span>
                                        </span>
                                        <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                                      </button>
                                    )
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </section>
</div>

    );
};

export default HomePage;
function EmptyRow({ label, small }) {
  return (
    <div
      className={`grid place-items-center text-center ${small ? "py-3" : "py-6"} text-slate-500`}
    >
      <FiGrid className={`${small ? "w-4 h-4" : "w-5 h-5"} mb-1.5 text-slate-300`} />
      <p className={`${small ? "text-xs" : "text-sm"}`}>{label}</p>
    </div>
  );
}
