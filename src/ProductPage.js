import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function ProductImage({ imageUrl }) {
  return (
    <div className="text-center">
      <img
        src="https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/317415_0_RAQxc4oHU.png?updatedAt=1757529418433?tr=w-1000"
        alt="Product"
        className="img-fluid rounded shadow"
        style={{ maxWidth: "300px" }}
      />
    </div>
  );
}

function ProductInfo({ name, price, description }) {
  return (
    <div className="mt-3">
      <h3>{name}</h3>
      <h5 className="text-success">₹{price}</h5>
      <p className="text-muted">{description}</p>
    </div>
  );
}

function AddToCartButton({ product, onAddToCart }) {
  return (
    <button
      type="button"
      className="btn btn-primary mt-3"
      data-bs-toggle="modal"
      data-bs-target="#cartModal"
      onClick={onAddToCart}
    >
      Add to Cart
    </button>
  );
}

export default function ProductPage() {
  const [product] = useState({
    name: "Iphone 17 Pro",
    price: 149900,
    description:
      "Experience the next generation of smartphones with the Iphone 17 Pro.",
    imageUrl:
      "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/317415_0_RAQxc4oHU.png?updatedAt=1757529418433?tr=w-1000",
  });

  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-lg">
        <ProductImage imageUrl={product.imageUrl} />
        <ProductInfo
          name={product.name}
          price={product.price}
          description={product.description}
        />
        <AddToCartButton product={product} onAddToCart={handleAddToCart} />
      </div>

      
      <div
        className="modal fade"
        id="cartModal"
        tabIndex="-1"
        aria-labelledby="cartModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="cartModalLabel">
                Product Added to Cart
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center">
              <img
                src={product.imageUrl}
                alt="Product"
                className="img-fluid rounded mb-3"
                style={{ maxWidth: "200px" }}
              />
              <h5>{product.name}</h5>
              <p className="text-success fw-bold">₹{product.price}</p>
              <p>{product.description}</p>
              {added && <p className="text-success">Item successfully added!</p>}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Continue Shopping
              </button>
              <button type="button" className="btn btn-success">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
