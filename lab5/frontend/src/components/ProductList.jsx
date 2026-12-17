import{ useState } from "react";

const ProductList = () => {
    const [products, setProducts] = useState([]);

const fetchProducts = ()=>{
    fetch("https://dummyjson.com/products");
}

  return <div>Product List</div>;
  
};

export default ProductList;
