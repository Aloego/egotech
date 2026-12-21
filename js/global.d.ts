/**
 * Shared declarations for browser scripts loaded by the website.
 * These describe APIs exposed by scripts and libraries already loaded in HTML.
 */

interface Window {
  EgoTechCart?: {
    getCount: () => number;
    updateCount: (count: number) => void;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
  };
  EgoTechCartDropdown?: {
    addToCart: (product: Record<string, unknown>) => void;
    removeFromCart: (productId: number) => void;
    getCartItems: () => unknown[];
    renderCartDropdown: () => void;
    updateCartCount: () => void;
  };
  shoppingCart?: {
    saveCart: () => void;
  };
  gm_authFailure?: () => void;
}

declare const bootstrap: typeof import("bootstrap");
