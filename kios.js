// KIOSK INVENTORY MANAGEMENT SYSTEM

// STEP 1: Create a list of at least five items

const items = [
  { name: "Rice", price: 2000, quantity: 10 },
  { name: "Beans", price: 1500, quantity: 8 },
  { name: "Sugar", price: 1200, quantity: 5 },
  { name: "Milk", price: 1000, quantity: 12 },
  { name: "Bread", price: 800, quantity: 6 }
];

// FUNCTION 1: addItem(items, item)
// Adds a new item to the list

function addItem(items, item) {

  // Create a new array containing old items and the new item
  return [...items, item];

}


// FUNCTION 2: sellItem(items, name, quantity)
// Reduces the quantity of an item after a sale

function sellItem(items, name, quantity) {

  // Find the item the customer wants to buy
  const item = items.find(item => item.name === name);

  // Check if the item does not exist
  // Also check if quantity is invalid or stock is insufficient
  if (!item || quantity <= 0 || item.quantity < quantity) {

    // Display an error message
    console.log("Sale refused: Item not found or insufficient stock.");

    // Return the original list without making changes
    return items;
  }

  // Create an updated array with the reduced quantity
  return items.map(item =>
    item.name === name
      ? { ...item, quantity: item.quantity - quantity }
      : item
  );

}


// FUNCTION 3: lowStock(items, limit)
// Returns items whose quantity is below the limit

function lowStock(items, limit) {

  // Filter the list and return only items below the limit
  return items.filter(item => item.quantity < limit);

}


// FUNCTION 4: stockValue(items)
// Calculates the total value of all available stock

function stockValue(items) {

  // Multiply each item's price by its quantity
  // Add all the results together
  return items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

}


// TESTING THE FOUR FUNCTIONS

// TEST 1: Test addItem()

const newItems = addItem(items, {
  name: "Indomie",
  price: 500,
  quantity: 20
});

console.log("Test 1 - addItem:", newItems.length === 6);


// TEST 2: Test sellItem()

const soldItems = sellItem(items, "Rice", 2);

const rice = soldItems.find(item => item.name === "Rice");

console.log("Test 2 - sellItem:", rice.quantity === 8);


// TEST 3: Test lowStock()

const lowItems = lowStock(items, 7);

console.log("Test 3 - lowStock:", lowItems.length === 2);


// TEST 4: Test stockValue()

const total = stockValue(items);

console.log("Test 4 - stockValue:", total === 54800);


// DISPLAY RESULTS

console.log("Original Items:", items);

console.log("Items After Adding:", newItems);

console.log("Items After Selling:", soldItems);

console.log("Low Stock Items:", lowItems);

console.log("Total Stock Value:", total);

 // ========================================
 // FUNCTION 5: restock(items, name, quantity)
 // Increases the quantity of an existing item
 // ========================================



function restock(items, name, quantity) {

  // Find the item we want to restock
  const item = items.find(item => item.name === name);

  // Check if the item does not exist
  // Also check if the quantity is zero or negative
  if (!item || quantity <= 0) {

    // Display an error message
    console.log("Restock failed: Invalid item or quantity.");

    // Return the original list without changing it
    return items;
  }

  // Create a new array with the updated quantity
  return items.map(item =>
    item.name === name
      ? { ...item, quantity: item.quantity + quantity }
      : item
  );
}

// TEST 5: Test restock()

const restockedItems = restock(items, "Rice", 5);

// Find Rice in the updated inventory
const updatedRice = restockedItems.find(item => item.name === "Rice");

// Check whether Rice now has 15 bags
console.log("Test 5 - restock:", updatedRice.quantity === 15);


function sortByPrice(items) {

  // Copy the original array and arrange items by price
  return [...items].sort((a, b) => a.price - b.price);

}

const sortedItems = sortByPrice(items);

// Display the sorted items
console.log("Sorted Items:", sortedItems);

// TEST 6: Test sortByPrice()
// Display the sorted inventory
console.log("Sorted Items:", sortedItems);

// Check whether the first item is the cheapest
console.log("Test 6 - sortByPrice:", sortedItems[0].name === "Bread");