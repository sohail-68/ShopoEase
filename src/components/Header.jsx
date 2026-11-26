// src/components/Header.jsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart } from "../features/cartSlice";
import { fetchSuggestions } from "../features/searchSlice";
import { logout } from "../features/auth/authSlice";
import {
  FiSearch, FiUser, FiHeart, FiShoppingCart, FiPackage,
  FiLogOut, FiChevronRight, FiChevronDown, FiX, FiMenu,
  FiHome, FiTag, FiHelpCircle, FiLogIn, FiGrid,
} from "react-icons/fi";

/* ---------- Static config ---------- */
const NAV_LINKS = [
  { icon: FiHome,    label: "Home",     path: "/" },
  { icon: FiGrid,    label: "Shop",     path: "/results" },
  { icon: FiPackage, label: "Orders",   path: "/myorder", auth: true },
  { icon: FiHeart,   label: "Wishlist", path: "/wishlist" },
  { icon: FiHelpCircle, label: "Help",  path: "/help" },
];

const CATEGORIES = [
  { name: "Electronics", icon: "📱", accent: "bg-blue-50 text-blue-700" },
  { name: "Fashion",     icon: "👕", accent: "bg-pink-50 text-pink-700" },
  { name: "Home",        icon: "🏠", accent: "bg-emerald-50 text-emerald-700" },
  { name: "Beauty",      icon: "💄", accent: "bg-purple-50 text-purple-700" },
  { name: "Sports",      icon: "⚽", accent: "bg-orange-50 text-orange-700" },
  { name: "Books",       icon: "📚", accent: "bg-indigo-50 text-indigo-700" },
];

/* ---------- Small helpers ---------- */
const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";

const ImageFallback = () => (
  <div className="w-full h-full grid place-items-center bg-slate-100 text-slate-400">
    <FiPackage />
  </div>
);

/* ======================= Header ======================= */
export default function Header() {
  const [scroll, setScroll]               = useState(false);
  const [mobileOpen, setMobileOpen]       = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery]     = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalQty = useSelector((s) => s.cart.totalQty);
  const { orders = [] } = useSelector((s) => s.order);
  const { suggestions = [], loading } = useSelector((s) => s.search);
  const { user, isAuthenticated } = useSelector((s) => s.auth);

  const searchRef       = useRef(null);
  const mobileMenuRef   = useRef(null);
  const desktopInputRef = useRef(null);

  /* ---- Outside-click to close dropdowns ---- */
  useEffect(() => {
    const onDown = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target) && mobileOpen) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [mobileOpen]);

  /* ---- Scroll shadow ---- */
  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- Fetch cart once ---- */
  useEffect(() => { dispatch(fetchCart()); }, [dispatch]);

  /* ---- Debounced search ---- */
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const t = setTimeout(() => {
        dispatch(fetchSuggestions(searchQuery));
        setShowSuggestions(true);
      }, 300);
      return () => clearTimeout(t);
    }
    setShowSuggestions(false);
  }, [searchQuery, dispatch]);

  /* ---- Keyboard: ⌘K / Ctrl+K focuses search ---- */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        desktopInputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setShowSuggestions(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---- Lock body scroll when mobile drawer open ---- */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  /* ---- Handlers ---- */
  console.log(suggestions);
  
  const runSearch = useCallback((term) => {
    if (!term?.trim()) return;
    console.log(term);
    
    navigate(`/results?q=${encodeURIComponent(term.trim())}`);
    setSearchQuery("");
    setShowSuggestions(false);
    setMobileSearchOpen(false);
    setMobileOpen(false);
  }, [navigate]);

  const handleSubmit   = (e) => { e.preventDefault(); runSearch(searchQuery); };
  const handlePick     = (s) =>
    
    runSearch(s.name || s.brand || s.category);
  const handleLogout   = () => { dispatch(logout()); navigate("/login"); setMobileOpen(false); };
  const go             = (path) => { navigate(path); setMobileOpen(false); };

  return (
    <>
      {/* ===== Announcement ===== */}
      <div className="bg-slate-900 text-slate-100 text-[13px]">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-center gap-3 text-center">
          <span aria-hidden>🛵</span>
          <span className="truncate">
            Free delivery on orders above ₹499
            <span className="hidden sm:inline"> • 🎁 Extra 10% off on first order</span>
          </span>
        </div>
      </div>

      {/* ===== Header ===== */}
      <header
        className={`z-50 transition-all duration-300 ${
          scroll
            ? "fixed inset-x-0 top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm"
            : "sticky top-0 bg-white border-b border-slate-200"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-3">

            {/* ---- Left: mobile toggle + logo ---- */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setMobileOpen((v) => !v); setMobileSearchOpen(false); }}
                className={`lg:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 ${focusRing}`}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
              </button>

              <button
                onClick={() => navigate("/")}
                className={`flex items-center gap-2.5 rounded-lg px-1 py-1 ${focusRing}`}
                aria-label="ShopEase home"
              >
                <span className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 grid place-items-center text-white font-bold text-sm shadow-sm">
                  SE
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
                </span>
                <span className="hidden sm:flex flex-col leading-none text-left">
                  <span className="text-[17px] font-bold tracking-tight text-slate-900">ShopEase</span>
                  <span className="text-[11px] text-slate-500 mt-1">Premium Shopping</span>
                </span>
              </button>
            </div>

            {/* ---- Center: desktop search ---- */}
            <div ref={searchRef} className="hidden lg:block flex-1 max-w-2xl mx-4 relative">
              <form onSubmit={handleSubmit} role="search" className="relative">
                <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <input
                  ref={desktopInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery.length > 1 && suggestions.length && setShowSuggestions(true)}
                  placeholder="Search products, brands and more…"
                  className="w-full h-11 pl-11 pr-24 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400
                             hover:bg-white focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 focus:outline-none transition"
                  aria-label="Search products"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  {searchQuery && (
                    <button type="button" onClick={() => setSearchQuery("")}
                      className={`p-1.5 rounded-md text-slate-400 hover:text-slate-700 ${focusRing}`}
                      aria-label="Clear search">
                      <FiX className="w-4 h-4" />
                    </button>
                  )}
                  <kbd className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] text-slate-500 font-medium">
                    ⌘K
                  </kbd>
                </div>
              </form>

              {/* ---- Suggestions ---- */}
              {showSuggestions && (
                <div className="absolute top-[calc(100%+8px)] inset-x-0 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                  {loading ? (
                    <div className="p-4 space-y-3">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="flex items-center gap-3 animate-pulse">
                          <div className="w-11 h-11 rounded-lg bg-slate-100" />
                          <div className="flex-1 space-y-2">
                            <div className="h-3 bg-slate-100 rounded w-2/3" />
                            <div className="h-2.5 bg-slate-100 rounded w-1/3" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : suggestions.length ? (
                    <ul className="max-h-[420px] overflow-y-auto py-1">
                      {suggestions.map((s, i) => (
                        <li key={s._id || i}>
                          <button
                            onClick={() => handlePick(s)}
                            className={`w-full text-left flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 ${focusRing}`}
                          >
                            <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100">
                              {s.images?.[0]
                                ? <img src={`https://angular-server-mxyp.onrender.com${s.images[0]}`} alt="" className="w-full h-full object-cover" />
                                : <ImageFallback />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium text-slate-900 truncate">{s.name}</p>
                              <p className="text-xs text-slate-500 truncate">
                                {[s.brand, s.category].filter(Boolean).join(" • ")}
                              </p>
                            </div>
                            {s.price != null && (
                              <span className="text-sm font-semibold text-emerald-600 whitespace-nowrap">
                                ₹{s.price.toLocaleString()}
                              </span>
                            )}
                            <FiChevronRight className="text-slate-300" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : searchQuery.length > 1 ? (
                    <div className="p-8 text-center">
                      <p className="text-sm font-medium text-slate-700">No matches for “{searchQuery}”</p>
                      <button onClick={() => go("/results")}
                        className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                        Browse all products →
                      </button>
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            {/* ---- Right actions ---- */}
            <div className="flex items-center gap-0.5 sm:gap-1">
              <button onClick={() => { setMobileSearchOpen((v) => !v); setMobileOpen(false); }}
                className={`lg:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 ${focusRing}`}
                aria-label="Search">
                <FiSearch className="w-5 h-5" />
              </button>

              <button onClick={() => navigate("/wishlist")}
                className={`hidden lg:inline-flex items-center gap-2 px-3 h-10 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium ${focusRing}`}>
                <FiHeart className="w-[18px] h-[18px]" /> Wishlist
              </button>

              {isAuthenticated && (
                <button onClick={() => navigate("/myorder")}
                  className={`hidden lg:inline-flex items-center gap-2 px-3 h-10 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium ${focusRing}`}>
                  <FiPackage className="w-[18px] h-[18px]" /> Orders
                </button>
              )}

              {location.pathname !== "/cart" && (
                <button onClick={() => navigate("/cart")}
                  className={`relative p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 ${focusRing}`}
                  aria-label={`Cart, ${totalQty} items`}>
                  <FiShoppingCart className="w-5 h-5" />
                  {totalQty > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold grid place-items-center">
                      {totalQty > 99 ? "99+" : totalQty}
                    </span>
                  )}
                </button>
              )}

              {/* Auth block */}
              {isAuthenticated ? (
                <div className="hidden lg:block relative group">
                  <button
                    className={`inline-flex items-center gap-2 h-10 pl-1.5 pr-3 rounded-xl hover:bg-slate-100 ${focusRing}`}
                    aria-haspopup="menu"
                  >
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-sm font-semibold grid place-items-center">
                      {(user?.name?.[0] || user?.email?.[0] || "U").toUpperCase()}
                    </span>
                    <span className="hidden xl:block text-left leading-tight">
                      <span className="block text-[13px] font-semibold text-slate-900">
                        {user?.name?.split(" ")[0] || "Account"}
                      </span>
                      <span className="block text-[11px] text-slate-500">My account</span>
                    </span>
                    <FiChevronDown className="w-4 h-4 text-slate-400" />
                  </button>

                  {/* dropdown */}
                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                                  focus-within:visible focus-within:opacity-100 focus-within:translate-y-0
                                  transition-all duration-150 absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden"
                       role="menu">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-900 truncate">{user?.name || "User"}</p>
                      <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                    <div className="p-1.5">
                      {[
                        { icon: FiUser,    label: "My profile", path: "/profile" },
                        { icon: FiPackage, label: "My orders",  path: "/myorder" },
                        { icon: FiHeart,   label: "Wishlist",   path: "/wishlist" },
                      ].map(({ icon: Icon, label, path }) => (
                        <button key={path} onClick={() => go(path)} role="menuitem"
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 ${focusRing}`}>
                          <Icon className="w-4 h-4 text-slate-500" /> {label}
                        </button>
                      ))}
                    </div>
                    <div className="p-1.5 border-t border-slate-100">
                      <button onClick={handleLogout} role="menuitem"
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 ${focusRing}`}>
                        <FiLogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button onClick={() => navigate("/login")}
                  className={`hidden lg:inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 ${focusRing}`}>
                  <FiLogIn className="w-4 h-4" /> Sign in
                </button>
              )}
            </div>
          </div>

          {/* ---- Mobile search expand ---- */}
          {mobileSearchOpen && (
            <div ref={searchRef} className="lg:hidden pb-3 pt-1">
              <form onSubmit={handleSubmit} role="search" className="relative">
                <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <input
                  autoFocus type="search" value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products…"
                  className="w-full h-11 pl-11 pr-16 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 focus:outline-none"
                />
                <button type="submit"
                  className="absolute right-1.5 top-1.5 h-8 px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold">
                  Go
                </button>
              </form>

              {showSuggestions && (
                <div className="mt-2 rounded-xl bg-white border border-slate-200 shadow-lg max-h-80 overflow-y-auto">
                  {loading ? (
                    <p className="p-4 text-center text-sm text-slate-500">Searching…</p>
                  ) : suggestions.length ? (
                    suggestions.slice(0, 5).map((s, i) => (
                      <button key={s._id || i} onClick={() => handlePick(s)}
                        className="w-full flex items-center gap-3 px-4 py-3 border-b border-slate-100 last:border-0 text-left hover:bg-slate-50">
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-100 flex-shrink-0">
                          {s.images?.[0]
                            ? <img src={`https://angular-server-mxyp.onrender.com${s.images[0]}`} alt="" className="w-full h-full object-cover" />
                            : <ImageFallback />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{s.name}</p>
                          <p className="text-xs text-slate-500 truncate">
                            {[s.brand, s.category].filter(Boolean).join(" • ")}
                          </p>
                        </div>
                        {s.price != null && (
                          <span className="text-sm font-semibold text-emerald-600">₹{s.price.toLocaleString()}</span>
                        )}
                      </button>
                    ))
                  ) : searchQuery.length > 1 ? (
                    <p className="p-4 text-center text-sm text-slate-500">No results</p>
                  ) : null}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ===== Mobile Drawer ===== */}
        {mobileOpen && (
          <>
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
                 onClick={() => setMobileOpen(false)} aria-hidden />
            <aside
              ref={mobileMenuRef}
              role="dialog" aria-modal="true" aria-label="Navigation menu"
              className="fixed inset-y-0 left-0 w-[86vw] max-w-sm bg-white z-50 shadow-2xl lg:hidden flex flex-col animate-[slideIn_.25s_ease-out]"
            >
              {/* Drawer header */}
              <div className="p-4 bg-slate-900 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-white/10 grid place-items-center">
                      <FiUser />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold truncate">
                        {isAuthenticated ? user?.name || "Welcome back" : "Welcome"}
                      </p>
                      {isAuthenticated && (
                        <p className="text-xs text-white/70 truncate">{user?.email}</p>
                      )}
                    </div>
                  </div>
                  <button onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-lg hover:bg-white/10" aria-label="Close menu">
                    <FiX />
                  </button>
                </div>

                <div className="mt-4">
                  {isAuthenticated ? (
                    <div className="flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-2 text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Signed in
                      </span>
                      <button onClick={handleLogout}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium">
                        <FiLogOut className="w-3.5 h-3.5" /> Logout
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => go("/login")} className="flex-1 h-10 rounded-lg bg-white text-slate-900 text-sm font-semibold">
                        Login
                      </button>
                      <button onClick={() => go("/register")} className="flex-1 h-10 rounded-lg border border-white/40 text-sm font-semibold">
                        Sign up
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Stats */}
              {isAuthenticated && (
                <div className="grid grid-cols-2 gap-2 p-4 border-b border-slate-100">
                  <div className="rounded-xl bg-indigo-50 px-3 py-2.5">
                    <p className="text-xl font-bold text-indigo-700">{totalQty}</p>
                    <p className="text-[11px] font-medium text-indigo-600">In cart</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 px-3 py-2.5">
                    <p className="text-xl font-bold text-emerald-700">{orders.length}</p>
                    <p className="text-[11px] font-medium text-emerald-600">Orders</p>
                  </div>
                </div>
              )}

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto p-2">
                <p className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Navigation</p>
                {NAV_LINKS.map(({ icon: Icon, label, path, auth }) => {
                  if (auth && !isAuthenticated) return null;
                  const active = location.pathname === path;
                  return (
                    <button key={path} onClick={() => go(path)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition ${
                        active
                          ? "bg-indigo-50 text-indigo-700 font-semibold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}>
                      <Icon className={`w-[18px] h-[18px] ${active ? "text-indigo-600" : "text-slate-400"}`} />
                      {label}
                    </button>
                  );
                })}

                <p className="px-3 pt-5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Categories</p>
                <div className="grid grid-cols-2 gap-2 px-1">
                  {CATEGORIES.map((c) => (
                    <button key={c.name} onClick={() => go(`/results?category=${c.name}`)}
                      className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 text-left">
                      <span className={`w-8 h-8 rounded-lg grid place-items-center text-base ${c.accent}`}>{c.icon}</span>
                      <span className="text-[13px] font-medium text-slate-700">{c.name}</span>
                    </button>
                  ))}
                </div>

                <button onClick={() => go("/cart")}
                  className="mt-5 w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-900 text-white">
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <FiShoppingCart /> My cart
                    {totalQty > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-[10px] font-bold">{totalQty}</span>
                    )}
                  </span>
                  <FiChevronRight className="opacity-70" />
                </button>
              </nav>

              <div className="p-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
                © 2024 ShopEase
              </div>
            </aside>
          </>
        )}
      </header>

      {scroll && <div className="h-16 lg:h-[72px]" aria-hidden />}

      {/* Drawer slide animation */}
      <style>{`@keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }`}</style>
    </>
  );
}