import type { Product } from '../data/products';
import type { CartItem } from '../components/cart-items';

export interface PromoResult {
  success: boolean;
  message: string;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  total: number;
  isPromoApplied: boolean;
}

let items: CartItem[] = [];
let isPromoApplied = false;

export function getCartItems(): CartItem[] {
  return [...items];
}

export function addToCart(product: Product): void {
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
    existing.subtotal = Number((existing.product.price * existing.quantity).toFixed(2));
  } else {
    items.push({
      product,
      quantity: 1,
      subtotal: Number(product.price.toFixed(2)),
    });
  }
}

export function increaseQuantity(productId: string): void {
  const item = items.find((entry) => entry.product.id === productId);
  if (item) {
    item.quantity += 1;
    item.subtotal = Number((item.product.price * item.quantity).toFixed(2));
  }
}

export function decreaseQuantity(productId: string): void {
  const item = items.find((entry) => entry.product.id === productId);
  if (item && item.quantity > 1) {
    item.quantity -= 1;
    item.subtotal = Number((item.product.price * item.quantity).toFixed(2));
  }
}

export function removeFromCart(productId: string): void {
  items = items.filter((entry) => entry.product.id !== productId);
}

export function clearCart(): void {
  items = [];
  isPromoApplied = false;
}

export function applyPromoCode(code: string): PromoResult {
  const normalized = code.trim().toUpperCase();
  if (normalized !== 'SALE10') {
    return {
      success: false,
      message: 'Неверный промокод',
    };
  }
  if (isPromoApplied) {
    return {
      success: false,
      message: 'Промокод SALE10 уже применён',
    };
  }
  isPromoApplied = true;
  return {
    success: true,
    message: 'Промокод SALE10 применён (скидка 10%)',
  };
}

export function getCartSummary(): CartSummary {
  const subtotal = Number(items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
  const discount = isPromoApplied ? Number((subtotal * 0.1).toFixed(2)) : 0;
  const total = Number((subtotal - discount).toFixed(2));

  return {
    subtotal,
    discount,
    total,
    isPromoApplied,
  };
}
