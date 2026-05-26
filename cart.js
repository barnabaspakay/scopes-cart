const cartItems = [
  { name: "T-shirt", price: 25, qty: 2 },
  { name: "Jeans", price: 60, qty: 1 },
  { name: "Socks", price: 8, qty: 3 },
];

const DISCOUNT_CODES = {
  SAVE10: 0.10,
  SAVE20: 0.20,
};

// totalPrice lives inside calculateTotal — not in global scope
function calculateTotal(items) {
  let totalPrice = 0;

  for (var i = 0; i < items.length; i++) {
    totalPrice += items[i].price * items[i].qty;
  }

  console.log("Total: $" + totalPrice.toFixed(2));
  return totalPrice;
}

// ─────────────────────────────────────────────
// SEGMENT 2: Function Decomposition
// ─────────────────────────────────────────────
// Break calculateTotal into small, focused helpers:
//   getItemTotal(price, qty)       -> returns price * qty
//   applyTax(amount)               -> returns amount with 20% tax added
//   applyDiscount(amount, code)    -> returns discounted amount (or original if no match)
//   formatPrice(amount)            -> returns a string like "$12.50"
// Then rewrite calculateTotal to call these helpers.

function getItemTotal(price, qty) {
  // your code here
}

function applyTax(amount) {
  // your code here
}

function applyDiscount(amount, code) {
  // your code here
}

function formatPrice(amount) {
  // your code here
}

// ─────────────────────────────────────────────
// SEGMENT 3: Block Scope
// ─────────────────────────────────────────────
// Inside your for loop, change `let i` to `var i`.
// Add console.log(i) after the loop ends -- what do you see?
// Switch back to `let i`. What changes?
//
// Declare TAX_RATE as `const`. Try reassigning it on the line below.
// What error do you get?
let TAX_RATE = 0.2;

calculateTotal(cartItems);
