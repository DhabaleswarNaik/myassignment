import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function ProductList() {
  const [products, setProducts] = useState([]);       
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = () => {
      setTimeout(() => {
        const mockData = [
          { id: 1, name: "Laptop", price: 80000, category: "Electronics" },
          { id: 2, name: "Shoes", price: 3000, category: "Fashion" },
          { id: 3, name: "Watch", price: 5000, category: "Accessories" },
          { id: 4, name: "Smartphone", price: 60000, category: "Electronics" },
          { id: 5, name: "Backpack", price: 2000, category: "Travel" },
          { id: 6, name: "Smartwatch", price: 4000, category: "Electronics" },

        ];
        setProducts(mockData);
        setFilteredProducts(mockData);
      }, 1000); 
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [search, products]);

  return (
    <div>
      
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Product Dashboard</a>
          <form className="d-flex ms-auto">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search Products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>
        </div>
      </nav>

      <div className="container mt-4">
        <h3 className="mb-3 text-center">Product List</h3>
        {filteredProducts.length > 0 ? (
          <table className="table table-striped table-bordered shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price (₹)</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.price}</td>
                  <td>{product.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-muted">Loading products or no matches...</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
