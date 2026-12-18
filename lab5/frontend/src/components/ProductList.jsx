
import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const resp = await fetch("https://dummyjson.com/products");
      const data = await resp.json();
      setProducts(data.products);
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Total {products.length} Products Found
      </h1>

      <div className="flex flex-row flex-wrap gap-6 justify-center">
        {products.map((item) => (
          <div key={item.id} className="w-72">
            <Product {...item} />
          </div>
        ))}
      </div>

    </div>
  );
};

export default ProductList;
