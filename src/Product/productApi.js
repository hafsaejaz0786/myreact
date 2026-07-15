const BASE_URL = "https://dummyjson.com/products";

// ==========================
// GET ALL PRODUCTS
// ==========================
export async function getProducts() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  return data.products;
}

// ==========================
// ADD NEW PRODUCT
// ==========================
export async function addProduct(product) {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await fetch(`${BASE_URL}/add`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(product),
    });

    if (!response.ok) {
      throw new Error("Failed to add product");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}
