import React from "react";
import { Link } from "react-router-dom";
import clothes from "../../data/products";

const ProductList = () => {
    return (
        <div>
            {clothes.map(product => (
                <div key={product.id}>
                    <Link to={`/product/${product.id}`}>
                        <img src={product.img} alt={product.name} width="150px" />
                        <h2>{product.name}</h2>
                        <p>₹{product.price}</p>
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
