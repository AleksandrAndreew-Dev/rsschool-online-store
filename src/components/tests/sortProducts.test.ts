import { describe, test, expect } from 'vitest';
import { sortProducts } from '../../utils/catalog/catalog-sort.ts';
import type { Product } from '../../data/products.ts';

describe('sortProducts', () => {
  const createMockProduct = (id: string, price: number): Product => {
    return {
      id: '1',
      name: `Drug: ${id}`,
      category: 'Drugs',
      price,
    };
  };
  const productsMock = [
    createMockProduct('1', 10),
    createMockProduct('2', 20),
    createMockProduct('3', 35),
    createMockProduct('4', 50),
  ];

  test('sorts in asc', () => {
    const sortedProducts = sortProducts(productsMock, 'price-asc');
    expect(sortedProducts.map((product) => product.price)).toEqual([10, 20, 35, 50]);
  });
  test('sorts in desc', () => {
    const sortedProducts = sortProducts(productsMock, 'price-desc');
    expect(sortedProducts.map((product) => product.price)).toEqual([50, 35, 20, 10]);
  });
  test('sorts in defafult', () => {
    const sortedProducts = sortProducts(productsMock, 'default');
    expect(sortedProducts.map((product) => product.price)).toEqual([10, 20, 35, 50]);
  });
  test('sorting function accepts empty array', () => {
    expect(sortProducts([], 'price-asc')).toEqual([]);
  });
  test('sorting function does not change original array', () => {
    const before = [...productsMock];
    sortProducts(before, 'price-desc');
    expect(before).toEqual(productsMock);
  });
});
