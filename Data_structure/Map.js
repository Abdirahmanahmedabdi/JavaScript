let monthlySales = new Map();

// Add data
monthlySales.set("Jan", 120.5);
monthlySales.set("Feb", 150.0);
monthlySales.set("Mar", 180.3);
monthlySales.set("Apr", 210.8);
monthlySales.set("May", 195.4);
monthlySales.set("Jun", 170.2);
monthlySales.set("Jul", 160.0);
monthlySales.set("Aug", 175.6);
monthlySales.set("Sep", 190.1);
monthlySales.set("Oct", 205.9);
monthlySales.set("Nov", 220.0);
monthlySales.set("Dec", 250.7);

// Get a value by key
console.log(monthlySales.get("Aug")); // 175.6

// Number of entries
console.log(monthlySales.size); // 12

// Check if a key exists
console.log(monthlySales.has("Jan")); // true

// Update a value
monthlySales.set("Jan", 130.0);
console.log(monthlySales.get("Jan")); // 130.0

// Delete a month
monthlySales.delete("Feb");
console.log(monthlySales.size); // 11

// Loop through Map (keys and values)
for (let [month, sales] of monthlySales) {
  console.log(month + ": " + sales);
}

// Get only keys
for (let month of monthlySales.keys()) {
  console.log(month);
}

// Get only values
for (let sales of monthlySales.values()) {
  console.log(sales);
}

// Calculate total sales
let total = 0;
for (let sales of monthlySales.values()) {
  total += sales;
}
console.log("Total Sales:", total);

// Calculate average sales
let average = total / monthlySales.size;
console.log("Average Sales:", average);

// Clear all data
// monthlySales.clear();
// console.log(monthlySales.size); // 0
