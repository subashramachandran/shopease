import { useEffect, useState } from "react";
import React from "react";
import { useParams,useNavigate} from "react-router-dom";

function ViewProduct() {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedProduct = data.products.find(
          (product) => product.id === Number(id)
        );

        setProduct(selectedProduct);
      })
      .catch((err) => console.log(err));
  }, [id]);


  if (!product) {
    return (
      <h3 className="text-center mt-5">
        Product Not Found
      </h3>
    );
  }


  return (
    <div className="container my-4">

         <button
    className="btn btn-secondary mb-4"
    onClick={() => navigate("/")}
  >
    ← Back
  </button>

      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">

          <div className="card shadow border-0 p-3">

            <div className="text-center">

              <img
                src={product.image}
                alt={product.name}
                className="img-fluid"
                style={{
                  maxHeight: "200px",
                  objectFit: "contain"
                }}
              />

            </div>


            <div className="card-body">

              <h3 className="fw-bold">
                {product.name}
              </h3>


              <h4 className="text-success fw-bold">
                ₹{product.price}
              </h4>


              <p>
                ⭐⭐⭐⭐⭐ ({product.rating}/5)
              </p>


              <hr />


              <p>
                <b>Brand:</b> {product.brand}
              </p>

              <p>
                <b>Category:</b> {product.category}
              </p>

              <p>
                <b>Color:</b> {product.color}
              </p>

              <p>
                <b>Warranty:</b> {product.warranty}
              </p>

              <p>
                <b>Stock:</b> {product.stock}
              </p>


              <h6>Description</h6>

              <p>
                {product.description}
              </p>


              <h6>Features</h6>

              <ul className="list-group mb-3">
                {(product.features || []).map((feature, index) => (
                  <li
                    key={index}
                    className="list-group-item"
                  >
                    ✔ {feature}
                  </li>
                ))}
              </ul>


              <button className="btn btn-primary w-100">
                Buy Now
              </button>


            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewProduct;