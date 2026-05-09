import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProduct, createCatalogManager } from '../src/index.js';

test('createProduct - basic fields', () => {
  const p = createProduct({ id: 1, name: 'Widget', price: 9.99, category: 'Tools', stock: 50, description: 'A widget' });
  assert.equal(p.id, 1);
  assert.equal(p.name, 'Widget');
  assert.equal(p.formattedPrice, '$9.99');
  assert.equal(p.isInStock(), true);
  assert.equal(p.getTotalValue(), 499.50);
});

test('createProduct - applyDiscount returns new immutable product', () => {
  const p = createProduct({ id: 1, name: 'A', price: 100, category: 'X', stock: 10, description: '' });
  const discounted = p.applyDiscount(20);
  assert.equal(discounted.price, 80);
  assert.equal(p.price, 100); // original unchanged
});

test('createProduct - out of stock', () => {
  const p = createProduct({ id: 2, name: 'B', price: 5, category: 'Y', stock: 0, description: '' });
  assert.equal(p.isInStock(), false);
});

const makeManager = () => {
  const m = createCatalogManager();
  m.addProduct({ id: 1, name: 'Laptop', price: 1200, category: 'Electronics', stock: 10, description: 'Fast laptop' });
  m.addProduct({ id: 2, name: 'Phone', price: 800, category: 'Electronics', stock: 5, description: 'Smart phone' });
  m.addProduct({ id: 3, name: 'Desk', price: 300, category: 'Furniture', stock: 20, description: 'Oak desk' });
  return m;
};

test('catalogManager - addProduct duplicate throws', () => {
  const m = makeManager();
  assert.throws(() => m.addProduct({ id: 1, name: 'X', price: 1, category: 'Y', stock: 1 }), Error);
});

test('catalogManager - removeProduct', () => {
  const m = makeManager();
  const removed = m.removeProduct(3);
  assert.equal(removed.name, 'Desk');
  assert.equal(m.getAllProducts().length, 2);
});

test('catalogManager - getProductsByCategory', () => {
  const m = makeManager();
  const electronics = m.getProductsByCategory('electronics');
  assert.equal(electronics.length, 2);
});

test('catalogManager - searchProducts', () => {
  const m = makeManager();
  const results = m.searchProducts('phone');
  assert.equal(results.length, 1);
  assert.equal(results[0].name, 'Phone');
});

test('catalogManager - getExpensiveProducts', () => {
  const m = makeManager();
  const expensive = m.getExpensiveProducts(500);
  assert.equal(expensive.length, 2);
  assert.equal(expensive[0].price, 1200);
});

test('catalogManager - getTotalCatalogValue', () => {
  const m = makeManager();
  const expected = 1200 * 10 + 800 * 5 + 300 * 20;
  assert.equal(m.getTotalCatalogValue(), expected);
});

test('catalogManager - getCategoryStats', () => {
  const m = makeManager();
  const stats = m.getCategoryStats();
  assert.equal(stats['Electronics'].count, 2);
  assert.equal(stats['Furniture'].count, 1);
});
