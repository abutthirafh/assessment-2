# Kiosk Inventory Plan

## 1. Example Item

```javascript
{
  name: "Rice",
  price: 2000,
  quantity: 10
}
```

## 2. Data Structure

I will use an array of objects called `items`.

Each object will contain:
- name
- price
- quantity

Example:

```javascript
const items = [
  { name: "Rice", price: 2000, quantity: 10 },
  { name: "Beans", price: 1500, quantity: 8 },
  { name: "Sugar", price: 1200, quantity: 5 },
  { name: "Milk", price: 1000, quantity: 12 },
  { name: "Bread", price: 800, quantity: 6 }
];
```

## 3. Four Functions

### A. addItem(items, item)
- Input: An array of items and a new item.
- Output: The updated array containing the new item.
- Purpose: Adds a new item to the list.

### B. sellItem(items, name, quantity)
- Input: An array, item name and quantity to sell.
- Output: The updated array after a successful sale.
- Purpose: Reduces the item's quantity. If the item does not exist or stock is insufficient, the sale is refused and the original list is returned.

### C. lowStock(items, limit)
- Input: An array of items and a stock limit.
- Output: A new array containing items whose quantity is below the limit.
- Purpose: Identifies items with low stock.

### D. stockValue(items)
- Input: An array of items.
- Output: The total value of all available stock.
- Purpose: Calculates price multiplied by quantity for every item and adds the results.

## 4. Tests and Expected Results

1. addItem: Adding Indomie should increase the list from five items to six items.
2. sellItem: Selling 2 bags of Rice should reduce its quantity from 10 to 8.
3. lowStock: With a limit of 7, Bread should appear in the low-stock list.
4. stockValue: The total stock value should be 64,800.

## 5. Implementation Order

1. Create the items array.
2. Implement addItem().
3. Implement sellItem().
4. Implement lowStock().
5. Implement stockValue().
6. Test all four functions.