import { useState } from "react";
import { addProduct } from "../../Product/productApi";


export default function ProductForm({ addNewProduct = () => {} }) {


  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });


  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");



  function handleChange(e) {

    const { name, value } = e.target;


    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  }




  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);

    setMessage("");


    try {


      const newProduct = {
        title: formData.title,
        price: Number(formData.price),
        description: formData.description,
        category: formData.category,
      };



      const response = await addProduct(newProduct);



      console.log("Added Product:", response);



      // New product ko state me add karo
      addNewProduct(response);



      setMessage("✅ Product Added Successfully");



      setFormData({
        title: "",
        price: "",
        description: "",
        category: "",
      });



    } catch (error) {


      console.error(error);

      setMessage("❌ Failed to add product");


    } finally {


      setLoading(false);


    }

  }



  return (

    <div className="hafsa-product-form-container">


      <h2>
        Add New Product
      </h2>



      <form onSubmit={handleSubmit}>


        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={formData.title}
          onChange={handleChange}
          required
        />



        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />



        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />



        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />



        <button
          className="hafsa-product-submit-btn"
          disabled={loading}
        >

          {loading ? "Adding..." : "Add Product"}

        </button>


      </form>



      {
        message &&

        <p className="hafsa-product-message">
          {message}
        </p>

      }


    </div>

  );
}