/**
 * FILE: Navbar.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Common/Navbar/Navbar.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Primary site navigation.
 * EXPORTS/DECLARATIONS: MegaMenu, Navbar
 * IMPORTS: react, react-router-dom, lucide-react, ./Navbar.css, ../../../assets/Common/Logo/logo.png, ../../../context/CartContext.jsx
 * HOOKS: useCallback, useCart, useCartCount, useEffect, useLocation, useNavigate, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  X,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import "./Navbar.css";
import logo from "../../../assets/Common/Logo/logo.png";
import { useCart } from "../../../context/CartContext.jsx";

// ============================================
// MEGA MENU DATA
// ============================================

const menuData = {
  shop: {
    label: "SHOP BY CATEGORY",
    links: [
      {
        title: "All Products",
        description: "Browse the full catalogue",
        path: "/shop",
      },
      {
        title: "Keychains",
        description: "Names, initials and icons",
        path: "/shop?category=Keychains",
      },
      {
        title: "Home Decor",
        description: "Vases, lamps and planters",
        path: "/shop?category=Home%20Decor",
      },
      {
        title: "Toys & Creative Kits",
        description: "Play, build and paint",
        path: "/shop?category=Toys%20%26%20Creative%20Kits",
      },
      {
        title: "Gifts",
        description: "Thoughtful gifts for every occasion",
        path: "/shop?category=Gifts",
      },
      {
        title: "Functional 3D Prints",
        description: "Stands and organisers",
        path: "/shop?category=Functional%203D%20Prints",
      },
      {
        title: "Explore All Categories",
        description: "Discover every collection",
        path: "/shop",
        featured: true,
      },
    ],
    promo: {
      eyebrow: "MADE PERSONAL",
      title: "Gifts with their name on it",
      description:
        "Personalise keychains, lamps and name plates with a design that feels uniquely yours.",
      action: "Personalise now",
      path: "/personalized-gifts",
      decoration: "3D",
    },
  },

  custom: {
    label: "CUSTOM PRINTING",
    links: [
      {
        title: "Print My 3D File",
        description: "We print the model you already have",
        path: "/custom-printing",
      },
      {
        title: "3D Design & Prototyping",
        description: "No file? We can help design it",
        path: "/custom-printing?service=design",
      },
      {
        title: "Request a Custom Quote",
        description: "Tell us what you need",
        path: "/custom-printing",
        featured: true,
      },
    ],
    promo: {
      eyebrow: "YOUR IDEA, OUR EXPERTISE",
      title: "Let's bring your design to life",
      description:
        "Share your requirements and let our team review your model and printing needs.",
      action: "Upload a file",
      path: "/custom-printing",
      decoration: "3D",
    },
  },

  gifts: {
    label: "PERSONALIZED GIFTS",
    links: [
      {
        title: "Name & Text Gifts",
        description: "Names, dates and personal messages",
        path: "/shop?category=Gifts",
      },
      {
        title: "Photo-to-3D Figurines",
        description: "Turn a photo into a special keepsake",
        path: "/photo-to-3d",
      },
      {
        title: "Personalized Keychains",
        description: "Small, light and meaningful",
        path: "/shop?category=Keychains",
      },
      {
        title: "Personalized Home Decor",
        description: "Name plates, lamps and coasters",
        path: "/shop?category=Home%20Decor",
      },
      {
        title: "Create a Custom Gift",
        description: "Describe your idea and we will help",
        path: "/personalized-gifts",
        featured: true,
      },
    ],
    promo: {
      eyebrow: "A GIFT TO REMEMBER",
      title: "Turn memories into 3D keepsakes",
      description:
        "Create a personalised figurine or gift with a design made especially for someone.",
      action: "Explore photo-to-3D",
      path: "/photo-to-3d",
      decoration: "♡",
    },
  },
};

// ============================================
// NAVIGATION ITEMS
// ============================================

const navItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Shop", path: "/shop", menu: "shop" },
  { label: "Custom Printing", path: "/custom-printing", menu: "custom" },
  { label: "Personalized Gifts", path: "/personalized-gifts", menu: "gifts" },
  { label: "Bulk Orders", path: "/bulk-orders" },
  { label: "Photo-to-3D", path: "/photo-to-3d" },
  { label: "Contact", path: "/contact" },
];

// ============================================
// CART COUNT CONFIGURATION
// ============================================

// Keep the actual key used by your Add to Cart code
// in this list.
const CART_STORAGE_KEYS = [
  "cart",
  "cartItems",
  "shoppingCart",
  "pj-cart",
  "pj_cart",
];

const CART_UPDATE_EVENTS = ["cartUpdated", "cart:updated", "cart:changed"];

// ============================================
// CART DATA HELPERS
// ============================================

function getItemsFromCart(value, depth = 0) {
  if (depth > 4 || !value) return null;

  if (Array.isArray(value)) return value;

  if (typeof value !== "object") return null;

  const arrayKeys = ["items", "cartItems", "products"];

  for (const key of arrayKeys) {
    if (Array.isArray(value[key])) {
      return value[key];
    }
  }

  const nestedKeys = ["data", "cart"];

  for (const key of nestedKeys) {
    if (value[key] && typeof value[key] === "object") {
      const result = getItemsFromCart(value[key], depth + 1);

      if (result !== null) {
        return result;
      }
    }
  }

  return null;
}

function readCartCount() {
  if (typeof window === "undefined") return 0;

  let foundEmptyCart = false;

  for (const key of CART_STORAGE_KEYS) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;

      const parsed = JSON.parse(raw);
      const items = getItemsFromCart(parsed);

      if (items === null) continue;

      const count = items.reduce((total, item) => {
        const quantity = Number(
          item?.quantity ?? item?.qty ?? item?.count ?? 1,
        );

        const validQuantity =
          Number.isFinite(quantity) && quantity >= 0 ? quantity : 1;

        return total + validQuantity;
      }, 0);

      if (count > 0) return count;

      foundEmptyCart = true;
    } catch {
      // Ignore invalid stored cart values.
    }
  }

  return foundEmptyCart ? 0 : 0;
}

// ============================================
// CART COUNT HOOK
// ============================================

function useCartCount() {
  const [cartCount, setCartCount] = useState(readCartCount);

  const refreshCartCount = useCallback(() => {
    setCartCount(readCartCount());
  }, []);

  useEffect(() => {
    refreshCartCount();

    window.addEventListener("storage", refreshCartCount);
    window.addEventListener("focus", refreshCartCount);
    window.addEventListener("pageshow", refreshCartCount);

    document.addEventListener("visibilitychange", refreshCartCount);

    CART_UPDATE_EVENTS.forEach((eventName) => {
      window.addEventListener(eventName, refreshCartCount);
    });

    return () => {
      window.removeEventListener("storage", refreshCartCount);
      window.removeEventListener("focus", refreshCartCount);
      window.removeEventListener("pageshow", refreshCartCount);

      document.removeEventListener("visibilitychange", refreshCartCount);

      CART_UPDATE_EVENTS.forEach((eventName) => {
        window.removeEventListener(eventName, refreshCartCount);
      });
    };
  }, [refreshCartCount]);

  return cartCount;
}

// ============================================
// DEVICE DETECTION
// ============================================

function canUseDesktopHover() {
  if (typeof window === "undefined") return false;

  return window.matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 981px)",
  ).matches;
}

// ============================================
// MEGA MENU COMPONENT
// ============================================

function MegaMenu({ data, onClose, onNavigate, onMenuEnter, onMenuLeave, id }) {
  if (!data) return null;

  return (
    <section
      id={id}
      className="pj-mega-menu"
      aria-label={data.label}
      onMouseEnter={onMenuEnter}
      onMouseLeave={onMenuLeave}
    >
      <div className="pj-mega-menu__inner">
        <div className="pj-mega-menu__main">
          <div className="pj-mega-menu__heading">
            <p className="pj-mega-menu__label">{data.label}</p>

            <button
              type="button"
              className="pj-mega-menu__close"
              aria-label="Close menu"
              onClick={onClose}
            >
              <X size={19} />
            </button>
          </div>

          <div className="pj-mega-menu__links">
            {data.links.map((item) => (
              <Link
                key={`${item.title}-${item.path}`}
                to={item.path}
                className={`pj-mega-menu__item ${
                  item.featured ? "is-featured" : ""
                }`}
                onClick={onNavigate}
              >
                <span className="pj-mega-menu__item-content">
                  <span className="pj-mega-menu__item-title">{item.title}</span>

                  <span className="pj-mega-menu__item-description">
                    {item.description}
                  </span>
                </span>

                <ArrowRight
                  className="pj-mega-menu__item-arrow"
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>

        {data.promo && (
          <aside className="pj-mega-menu__promo">
            <span className="pj-mega-menu__promo-eyebrow">
              {data.promo.eyebrow}
            </span>

            <h2>{data.promo.title}</h2>

            <p>{data.promo.description}</p>

            <Link
              to={data.promo.path}
              className="pj-mega-menu__promo-link"
              onClick={onNavigate}
            >
              {data.promo.action}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <span className="pj-mega-menu__promo-decoration" aria-hidden="true">
              {data.promo.decoration}
            </span>
          </aside>
        )}
      </div>
    </section>
  );
}

// ============================================
// MAIN NAVBAR COMPONENT
// ============================================

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const navbarRef = useRef(null);
  const searchInputRef = useRef(null);
  const menuCloseTimerRef = useRef(null);

  const { count: cartCount, toast, dismissToast } = useCart();

  const activeMenuId = activeMenu ? `pj-mega-menu-${activeMenu}` : undefined;

  // ============================================
  // DROPDOWN CLOSE TIMER
  // ============================================

  const cancelMenuClose = useCallback(() => {
    if (menuCloseTimerRef.current !== null) {
      window.clearTimeout(menuCloseTimerRef.current);
      menuCloseTimerRef.current = null;
    }
  }, []);

  const scheduleMenuClose = useCallback(() => {
    if (!canUseDesktopHover()) return;

    cancelMenuClose();

    menuCloseTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
      menuCloseTimerRef.current = null;
    }, 140);
  }, [cancelMenuClose]);

  // Clear timer if Navbar unmounts.
  useEffect(() => {
    return () => {
      if (menuCloseTimerRef.current !== null) {
        window.clearTimeout(menuCloseTimerRef.current);
      }
    };
  }, []);

  // ============================================
  // ROUTE CHANGE
  // ============================================

  useEffect(() => {
    cancelMenuClose();

    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);

    // Always move to top after page navigation.
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname, location.search, cancelMenuClose]);

  // ============================================
  // KEYBOARD AND OUTSIDE CLICK
  // ============================================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        cancelMenuClose();
        setActiveMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        cancelMenuClose();
        setActiveMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [cancelMenuClose]);

  // ============================================
  // SEARCH INPUT FOCUS
  // ============================================

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // ============================================
  // CLOSE ALL MENUS
  // ============================================

  const closeAll = useCallback(() => {
    cancelMenuClose();
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [cancelMenuClose]);

  // ============================================
  // OPEN DROPDOWN ON HOVER
  // ============================================

  const openMenuOnHover = (menu) => {
    if (!canUseDesktopHover()) return;

    cancelMenuClose();
    setSearchOpen(false);
    setActiveMenu(menu);
  };

  // ============================================
  // CLICK / TOUCH DROPDOWN
  // ============================================

  const handleMenuClick = (menu) => {
    cancelMenuClose();
    setSearchOpen(false);

    // Desktop click opens the selected dropdown.
    // It does not close a menu opened by hover.
    if (canUseDesktopHover()) {
      setActiveMenu(menu);
      return;
    }

    // Touch devices open and close by tapping.
    setActiveMenu((current) => (current === menu ? null : menu));
  };

  // ============================================
  // SEARCH
  // ============================================

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchText.trim();

    closeAll();

    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  // ============================================
  // NAVIGATION
  // ============================================

  const handleNavigate = () => {
    closeAll();

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  // ============================================
  // POINTER LEAVE HANDLERS
  // ============================================

  const handleNavbarMouseLeave = () => {
    scheduleMenuClose();
  };

  const handleMenuEnter = () => {
    cancelMenuClose();
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <header
      className="pj-navbar"
      ref={navbarRef}
      onMouseLeave={handleNavbarMouseLeave}
    >
      <div className="pj-navbar__bar">
        {/* BRAND: click logo or name to reload homepage */}
        <a href="/" className="pj-navbar__brand" aria-label="ProJenius 3D home">
          <span className="pj-navbar__logo-wrap">
            <img src={logo} alt="ProJenius" className="pj-navbar__logo" />
          </span>

          <span className="pj-navbar__brand-text">
            ProJenius <span>3D</span>
          </span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="pj-navbar__mobile-toggle"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="pj-main-navigation"
          onClick={() => {
            setMobileOpen((open) => !open);
            setActiveMenu(null);
            setSearchOpen(false);
          }}
        >
          {mobileOpen ? (
            <X size={23} />
          ) : (
            <span className="pj-navbar__hamburger">☰</span>
          )}
        </button>

        {/* MAIN NAVIGATION */}
        <nav
          id="pj-main-navigation"
          className={`pj-navbar__nav ${mobileOpen ? "is-mobile-open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isMenuOpen = activeMenu === item.menu;

            const isRouteActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname === item.path ||
                  location.pathname.startsWith(`${item.path}/`);

            // Dropdown menu triggers.
            if (item.menu) {
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`pj-navbar__link pj-navbar__menu-trigger ${
                    isMenuOpen ? "is-active" : ""
                  }`}
                  aria-expanded={Boolean(isMenuOpen)}
                  aria-controls={`pj-mega-menu-${item.menu}`}
                  onMouseEnter={() => openMenuOnHover(item.menu)}
                  onMouseLeave={scheduleMenuClose}
                  onFocus={() => openMenuOnHover(item.menu)}
                  onClick={() => handleMenuClick(item.menu)}
                >
                  <span>{item.label}</span>

                  <ChevronDown
                    size={15}
                    strokeWidth={1.8}
                    className={isMenuOpen ? "is-rotated" : ""}
                    aria-hidden="true"
                  />
                </button>
              );
            }

            // Normal navigation links.
            return (
              <NavLink
                key={item.label}
                to={item.path}
                end={item.path === "/"}
                className={`pj-navbar__link ${
                  isRouteActive ? "is-active" : ""
                }`}
                onClick={handleNavigate}
              >
                {item.label}
              </NavLink>
            );
          })}

          {/* EXTERNAL PROJENIUS WEBSITE */}
          <a
            href="https://projenius.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="pj-navbar__external-link"
            onClick={() => {
              cancelMenuClose();
              setActiveMenu(null);
              setMobileOpen(false);
            }}
          >
            <span>ProJenius Website</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </nav>

        {/* SEARCH AND CART */}
        <div className="pj-navbar__tools">
          <button
            type="button"
            className={`pj-navbar__icon-button ${
              searchOpen ? "is-active" : ""
            }`}
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => {
              cancelMenuClose();
              setSearchOpen((open) => !open);
              setActiveMenu(null);
              setMobileOpen(false);
            }}
          >
            <Search size={20} strokeWidth={1.8} />
          </button>

          <Link
            to="/cart"
            className="pj-navbar__icon-button pj-navbar__cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            onClick={handleNavigate}
          >
            <ShoppingCart size={21} strokeWidth={1.8} />

            {cartCount > 0 && (
              <span className="pj-navbar__cart-count" aria-live="polite">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* SEARCH PANEL */}
      {searchOpen && (
        <form className="pj-navbar__search-panel" onSubmit={handleSearch}>
          <Search size={19} aria-hidden="true" />

          <input
            ref={searchInputRef}
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search keychains, vases, gifts..."
            aria-label="Search products"
          />

          <button type="submit">Search</button>

          <button
            type="button"
            className="pj-navbar__search-close"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          >
            <X size={19} />
          </button>
        </form>
      )}

      {/* MEGA MENU AND BACKDROP */}
      {activeMenu && menuData[activeMenu] && (
        <>
          <button
            type="button"
            className="pj-navbar__backdrop"
            aria-label="Close menu"
            onMouseEnter={scheduleMenuClose}
            onClick={() => {
              cancelMenuClose();
              setActiveMenu(null);
            }}
          />

          <MegaMenu
            key={activeMenu}
            id={activeMenuId}
            data={menuData[activeMenu]}
            onClose={() => {
              cancelMenuClose();
              setActiveMenu(null);
            }}
            onNavigate={handleNavigate}
            onMenuEnter={handleMenuEnter}
            onMenuLeave={scheduleMenuClose}
          />
        </>
      )}
      {toast && (
        <div className="pj-cart-toast" role="status" aria-live="polite">
          <span className="pj-cart-toast__check">✓</span>

          <span>{toast.message}</span>

          <Link to="/cart" onClick={handleNavigate}>
            View Cart
          </Link>

          <button
            type="button"
            className="pj-cart-toast__close"
            aria-label="Dismiss notification"
            onClick={dismissToast}
          >
            ×
          </button>
        </div>
      )}
    </header>
  );
}
