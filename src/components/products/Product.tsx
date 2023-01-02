import React from "react";
import { Link } from "react-router-dom";
import { Rate } from "antd";
import { IProduct } from "../../types/product";
import styles from "./product.module.css";

interface IProductProps {
  product: IProduct;
}

const Product = ({ product }: IProductProps) => {
  return (
    <Link to={product._id} className={styles.card}>
      <img
        src="https://funkylife.in/wp-content/uploads/2022/06/girls-dp-by-funkylife-1.jpg"
        alt={product.name}
      />
      <div className={styles.info}>
        <p>{product.name}</p>
        <div>
          <Rate
            allowHalf
            value={product.ratings}
            disabled
            className={styles.rating}
            // style={{ fontSize: "1vmax", marginRight: "0.4rem", color: "tomato" }}
          />
          <span className={styles.revieCount}>
            {product.numberOfReviews} Review
          </span>
        </div>
        <span className={styles.price}>&#8377; {product.price}</span>
      </div>
    </Link>
  );
};

export default Product;
