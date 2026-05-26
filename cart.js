const cartItems = [
  { name: "T-shirt", price: 25, qty: 2 },
  { name: "Jeans", price: 60, qty: 1 },
  { name: "Socks", price: 8, qty: 3 },
];

const DISCOUNT_CODES = {
  SAVE10: 0.10,
  SAVE20: 0.20,
};

let TAX_RATE = 0.2;

function getItemTotal(price, qty) {
  return price * qty;
}

function applyTax(amount) {
  return amount + amount * TAX_RATE;
}

function applyDiscount(amount, code) {
  const rate = DISCOUNT_CODES[code];
  if (rate) {
    return amount - amount * rate;
  }
  return amount;
}

function formatPrice(amount) {
  return "$" + amount.toFixed(2);
}

function calculateTotal(items, discountCode) {
  let subtotal = 0;

  for (var i = 0; i < items.length; i++) {
    const lineTotal = getItemTotal(items[i].price, items[i].qty);
    subtotal += lineTotal;
    console.log("  " + items[i].name + ": " + formatPrice(lineTotal));
  }

  console.log("Subtotal: " + formatPrice(subtotal));

  let total = applyDiscount(subtotal, discountCode);
  if (discountCode && DISCOUNT_CODES[discountCode]) {
    console.log("After discount (" + discountCode + "): " + formatPrice(total));
  }

  total = applyTax(total);
  console.log("Total (with tax): " + formatPrice(total));
  return total;
}

// ─────────────────────────────────────────────
// SEGMENT 3: Block Scope
// ─────────────────────────────────────────────
// Inside your for loop, change `let i` to `var i`.
// Add console.log(i) after the loop ends -- what do you see?
// Switch back to `let i`. What changes?
//
// Change TAX_RATE from `let` to `const`. Try reassigning it on the line below.
// What error do you get?

console.log("=== Shopping Cart ===");
calculateTotal(cartItems, "SAVE10");
