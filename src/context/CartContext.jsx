/**
 * FILE: CartContext.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/context/CartContext.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Shared shopping cart state and persistence.
 * EXPORTS/DECLARATIONS: CartProvider
 * IMPORTS: react
 * HOOKS: useCart, useContext, useEffect, useMemo, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "projenius-cart-v2";
const COUPON_STORAGE_KEY = "projenius-coupon-v1";

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    return stored && typeof stored === "object" && !Array.isArray(stored)
      ? stored
      : {};
  } catch {
    return {};
  }
}

function loadCoupon() {
  try {
    return JSON.parse(localStorage.getItem(COUPON_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

function calculateDiscount(coupon, subtotal) {
  if (!coupon || !Number.isFinite(Number(subtotal))) return 0;

  const value = Number(coupon.discountValue || 0);
  if (value <= 0) return 0;

  const discount =
    String(coupon.discountType || "").toLowerCase() === "percent"
      ? Math.round((Number(subtotal) * Math.min(value, 100)) / 100)
      : Math.round(value);

  return Math.min(Math.max(0, Number(subtotal)), Math.max(0, discount));
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const [coupon, setCouponState] = useState(loadCoupon);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Persist cart.
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Cart remains available for this session.
    }
  }, [items]);

  // Persist coupon.
  useEffect(() => {
    try {
      if (coupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // Coupon remains available for this session.
    }
  }, [coupon]);

  // Automatically dismiss the notification.
  useEffect(() => {
    if (!toast) return undefined;

    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2500);

    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [toast]);

  // Clean up timer when provider unmounts.
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const api = useMemo(() => {
    const cartItems = Object.values(items);

    const count = cartItems.reduce(
      (sum, item) => sum + (Number(item.quantity) || 0),
      0
    );

    const subtotal = cartItems.reduce(
      (sum, item) =>
        sum +
        Number(item.product?.price || 0) *
          (Number(item.quantity) || 0),
      0
    );

    return {
      items,
      count,
      subtotal,
      coupon,
      couponDiscount: calculateDiscount(coupon, subtotal),
      toast,

      setCoupon(value) {
        setCouponState(value || null);
      },

      clearCoupon() {
        setCouponState(null);
      },

      dismissToast() {
        setToast(null);
      },

      add(product, quantity = 1, personalization = "") {
        if (
          !product?.id ||
          !Number.isFinite(Number(product.price)) ||
          Number(product.price) < 0
        ) {
          throw new Error(
            "This product cannot be added to the cart. Refresh the catalogue and try again."
          );
        }

        const cleanPersonalization = String(personalization || "").trim();

        const lineId = cleanPersonalization
          ? `${product.id}::${cleanPersonalization.toLowerCase()}`
          : String(product.id);

        const addQuantity = Math.max(
          1,
          Math.min(99, Math.floor(Number(quantity) || 1))
        );

        setItems((old) => {
          const existing = old[lineId];

          const nextQuantity = Math.min(
            99,
            (Number(existing?.quantity) || 0) + addQuantity
          );

          return {
            ...old,
            [lineId]: {
              product,
              quantity: nextQuantity,
              personalization: cleanPersonalization,
              lineId,
            },
          };
        });

        // Show a notification for every successful add action.
        setToast({
          id: Date.now(),
          message: "Product added to cart!",
        });
      },

      setQuantity(lineId, quantity) {
        setItems((old) => {
          if (quantity <= 0) {
            const next = { ...old };
            delete next[lineId];
            return next;
          }

          return old[lineId]
            ? {
                ...old,
                [lineId]: {
                  ...old[lineId],
                  quantity: Math.min(
                    99,
                    Math.max(1, Math.floor(Number(quantity) || 1))
                  ),
                },
              }
            : old;
        });
      },

      remove(lineId) {
        setItems((old) => {
          const next = { ...old };
          delete next[lineId];
          return next;
        });
      },

      clear() {
        setItems({});
        setCouponState(null);
      },
    };
  }, [items, coupon, toast]);

  return (
    <CartContext.Provider value={api}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error("useCart requires CartProvider");
  }

  return value;
}