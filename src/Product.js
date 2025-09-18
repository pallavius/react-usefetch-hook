import React from "react";
import useFetch from "./useFetch";
import "./styles.css";

const Products = () => {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) return <h2 className="loading">Loading...</h2>;
  if (error) return <h2 className="error">Error: {error}</h2>;

  return (
    <div className="products">
      <h1>Products</h1>
      <ul>
        {data &&
          data.slice(0, 10).map((item) => (
            <li key={item.id} className="product-card">
              <img src={item.images[0]} alt={item.title} />
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Products;
