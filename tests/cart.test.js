const { addItem, removeItem, getTotalItems } = require("../cart");

test("adds an item to the cart", () => {
  const cart = {};

  addItem(cart, "apple", 2);

  expect(cart.apple).toBe(2);
});

test("does not add an item with a negative quantity", () => {
  const cart = {};

  addItem(cart, "apple", -2);

  expect(cart.apple).toBeUndefined();
});document

test("does not add an item with a quantity of 0", () => {
  const cart = {};

  addItem(cart, "apple", 0);

  expect(cart.apple).toBeUndefined();
});