import { createFileRoute } from "@tanstack/react-router";

import ProductForm from "../Components/Product/ProductForm";
import ProductList from "../Components/Product/ProductList";
import useProducts from "../Components/Product/useProducts";


export const Route = createFileRoute("/add-product")({
  component: AddProduct,
});


function AddProduct() {

  const { addNewProduct } = useProducts();


  return (

    <div className="hafsa-product-page">


     


      <ProductForm
        addNewProduct={addNewProduct}
      />


      <hr />


      <h1>
        Products
      </h1>


      <ProductList />


    </div>

  );
}