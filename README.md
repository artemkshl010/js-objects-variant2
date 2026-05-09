# js-objects-variant2 — Product Catalog

Практична робота 5: Об'єкти | Варіант 2

## Структури даних

**Product** — `createProduct(data)`: незмінний об'єкт товару з методами `applyDiscount`, `isInStock`, `getTotalValue` та геттером `formattedPrice`.

**CatalogManager** — `createCatalogManager()`: менеджер каталогу з приватним сховищем через замикання.

| Метод | Опис |
|-------|------|
| `addProduct(data)` | Додати товар, валідація обов'язкових полів |
| `removeProduct(id)` | Видалити та повернути товар |
| `updateProduct(id, data)` | Оновити (immutable) |
| `getProductsByCategory(cat)` | Фільтр за категорією |
| `searchProducts(query)` | Пошук в назві та описі |
| `getExpensiveProducts(min)` | Дорожчі за min, сортовані за ціною |
| `getTotalCatalogValue()` | Сумарна вартість каталогу |
| `getCategories()` | Унікальні категорії |
| `getCategoryStats()` | Статистика по категоріях |

## Запуск тестів

```bash
npm test
```
