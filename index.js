/**
 * Create an immutable product object.
 * @param {{ id: number, name: string, price: number, category: string, stock: number, description: string }} data
 * @returns {object}
 */
export const createProduct = ({ id, name, price, category, stock, description }) => {
  const product = {
    id,
    name,
    price,
    category,
    stock,
    description,

    get formattedPrice() {
      return `$${this.price.toFixed(2)}`;
    },

    /** Returns new product with reduced price (immutable). */
    applyDiscount(percent) {
      if (percent < 0 || percent > 100) throw new RangeError('Percent must be 0–100');
      return createProduct({ ...this, price: +(this.price * (1 - percent / 100)).toFixed(2) });
    },

    isInStock() {
      return this.stock > 0;
    },

    getTotalValue() {
      return +(this.price * this.stock).toFixed(2);
    },
  };
  return Object.freeze(product);
};

/**
 * Create a product catalog manager (private storage via closure).
 * @returns {object}
 */
export const createCatalogManager = () => {
  const products = new Map();

  const clone = (p) => createProduct({ ...p });

  return {
    addProduct(data) {
      const required = ['id', 'name', 'price', 'category', 'stock'];
      for (const field of required) {
        if (data[field] === undefined || data[field] === null) {
          throw new Error(`Missing required field: ${field}`);
        }
      }
      if (products.has(data.id)) throw new Error(`Product with id ${data.id} already exists`);
      products.set(data.id, createProduct(data));
    },

    removeProduct(id) {
      const product = products.get(id);
      if (!product) throw new Error(`Product ${id} not found`);
      products.delete(id);
      return clone(product);
    },

    updateProduct(id, data) {
      const existing = products.get(id);
      if (!existing) throw new Error(`Product ${id} not found`);
      const updated = createProduct({ ...existing, ...data, id });
      products.set(id, updated);
      return clone(updated);
    },

    getProductsByCategory(category) {
      return [...products.values()]
        .filter((p) => p.category.toLowerCase() === category.toLowerCase())
        .map(clone);
    },

    searchProducts(query) {
      const q = query.toLowerCase();
      return [...products.values()]
        .filter((p) => p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q))
        .map(clone);
    },

    getExpensiveProducts(minPrice) {
      return [...products.values()]
        .filter((p) => p.price >= minPrice)
        .sort((a, b) => b.price - a.price)
        .map(clone);
    },

    getTotalCatalogValue() {
      return +[...products.values()]
        .reduce((sum, p) => sum + p.getTotalValue(), 0)
        .toFixed(2);
    },

    getCategories() {
      return [...new Set([...products.values()].map((p) => p.category))];
    },

    getCategoryStats() {
      const stats = {};
      for (const p of products.values()) {
        if (!stats[p.category]) stats[p.category] = { count: 0, totalValue: 0 };
        stats[p.category].count++;
        stats[p.category].totalValue += p.getTotalValue();
      }
      for (const cat of Object.keys(stats)) {
        stats[cat].avgPrice = +([...products.values()]
          .filter((p) => p.category === cat)
          .reduce((sum, p, _, arr) => sum + p.price / arr.length, 0)
          .toFixed(2));
        stats[cat].totalValue = +stats[cat].totalValue.toFixed(2);
      }
      return stats;
    },

    getAllProducts() {
      return [...products.values()].map(clone);
    },
  };
};
