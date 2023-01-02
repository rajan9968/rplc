import React from "react";
import { TitleImageCardProps } from "../../types/cards";
import styles from "./style.module.css";

const TitleImageCard = ({ imgUrl, title }: TitleImageCardProps) => {
  return (
    <div className={styles.titleImgCardWrapper}>
      <h2>{title}</h2>
      <img src={imgUrl} alt="Card Image" loading="lazy" />
    </div>
  );
};

export default TitleImageCard;
