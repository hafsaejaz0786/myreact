import { useEffect, useState } from "react";
import { getProducts } from "../../Product/productApi";


export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function addNewProduct(product) {
    setProducts((prev) => [product, ...prev]);
  }

  return {
    products,
    loading,
    error,
    addNewProduct,
  };
}