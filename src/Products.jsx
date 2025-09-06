import React from "react";
import useFetch from "./useFetch";

const Products = () => {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) return <h2 style={{ color: "blue" }}>loding...</h2>;
  if (error) return <h2 style={{ color: "red" }}>error: {error}</h2>;

  return (
    <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
      {data?.map((product) => (
        <div key={product.id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", textAlign: "center" }}>
          <img src={product.images[0]} alt={product.title} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "10px" }} />
          <h3>{product.title}</h3>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
