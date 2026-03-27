export async function getProducts() {
  const res = await fetch("http://localhost:4000/api/products");
  return res.json();
}

export async function getRestaurants() {
  const res = await fetch("http://localhost:4000/api/restaurants");
  return res.json();
}
