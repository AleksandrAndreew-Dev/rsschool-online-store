import { describe, it, expect, beforeEach } from 'vitest';
import type { Product } from '../../data/products';
import {
  clearCart,
  getCartItems,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyPromoCode,
  getCartSummary,
} from '../../utils/cart-state';

const mockProduct1: Product = {
  id: '1',
  name: 'Tonometer Omron',
  category: 'Medtech',
  price: 100,
};

const mockProduct2: Product = {
  id: '2',
  name: 'Vitamin D3',
  category: 'Supplements',
  price: 50,
};

describe('Cart state and promo code logic', () => {
  beforeEach(() => {
    clearCart();
  });
  it('adds a product and increases quantity on repeat add', () => {
    addToCart(mockProduct1);
    expect(getCartItems()).toHaveLength(1);
    expect(getCartItems()[0].quantity).toBe(1);

    addToCart(mockProduct1);
    expect(getCartItems()[0].quantity).toBe(2);
    expect(getCartItems()[0].subtotal).toBe(200);
  });

  it('changes quantity and stops at 1', () => {
    addToCart(mockProduct1);
    increaseQuantity('1');
    expect(getCartItems()[0].quantity).toBe(2);

    decreaseQuantity('1');
    decreaseQuantity('1');
    expect(getCartItems()[0].quantity).toBe(1);
  });

  it('removes item by id', () => {
    addToCart(mockProduct1);
    addToCart(mockProduct2);
    removeFromCart('1');
    expect(getCartItems()).toHaveLength(1);
  });

  it('calculates total price', () => {
    addToCart(mockProduct1);
    addToCart(mockProduct2);
    expect(getCartSummary().total).toBe(150);
  });

  it('applies SALE10 promo code for 10% discount', () => {
    addToCart(mockProduct1);
    const result = applyPromoCode('sale10');

    expect(result.success).toBe(true);
    expect(getCartSummary().discount).toBe(10);
    expect(getCartSummary().total).toBe(90);
  });

  it('rejects wrong promo code', () => {
    addToCart(mockProduct1);
    const result = applyPromoCode('WRONG');

    expect(result.success).toBe(false);
    expect(getCartSummary().discount).toBe(0);
    expect(getCartSummary().total).toBe(100);
  });

  it('does not apply SALE10 twice', () => {
    addToCart(mockProduct1);
    applyPromoCode('SALE10');
    const secondTry = applyPromoCode('SALE10');

    expect(secondTry.success).toBe(false);
    expect(getCartSummary().discount).toBe(10);
    expect(getCartSummary().total).toBe(90);
  });
});
