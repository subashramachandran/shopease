import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Product({ search }) {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);


  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Latest Products
      </h2>


      <div className="row">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div
              className="col-6 col-lg-3 mb-4"
              key={product.id}
            >

              <div className="card h-100 shadow-sm">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "contain",
                  }}
                />


                <div className="card-body">

                  <h5 className="card-title">
                    {product.name}
                  </h5>


                  <p>
                    {product.description}
                  </p>


                  <p className="fw-bold">
                    ₹{product.price}
                  </p>


                  <Link
                    to={`/viewdetails/${product.id}`}
                    className="btn btn-primary w-100"
                  >
                    View Details
                  </Link>


                </div>

              </div>

            </div>

          ))

        ) : (

          <h3 className="text-center text-danger">
            No products found
          </h3>

        )}

      </div>

    </div>
  );
}

export default Product;