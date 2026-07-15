import useProducts from "./useProducts";
import Loader from "./Loader";
import ProductCard from "./ProductCard";
import "./ProductFiles.css";


export default function ProductList() {

  const { products, loading, error } = useProducts();


  if (loading) {
    return <Loader />;
  }


  if (error) {
    return (
      <h2 className="hafsa-product-error">
        {error}
      </h2>
    );
  }


  return (
    <div className="hafsa-product-list">

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}

    </div>
  );
}