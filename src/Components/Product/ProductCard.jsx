export default function ProductCard({ product }) {

  return (

    <div className="hafsa-product-card">


      <div className="hafsa-product-image-wrapper">

        <img
          src={product.thumbnail}
          alt={product.title}
          className="hafsa-product-image"
        />

      </div>



      <div className="hafsa-product-content">


        <span className="hafsa-product-id">
          #{product.id}
        </span>



        <h2>
          {product.title}
        </h2>



        <p className="hafsa-product-category">
          {product.category}
        </p>



        <p className="hafsa-product-description">

          {
            product.description.length > 90
            ?
            product.description.slice(0,90)+"..."
            :
            product.description
          }

        </p>



        <div className="hafsa-product-footer">


          <span className="hafsa-product-price">
            ${product.price}
          </span>



          <button className="hafsa-product-buy-btn">
            Buy Now
          </button>


        </div>


      </div>


    </div>

  );
}