import React from "react";
import { BrochureCardProps } from "../../types/cards";
import styles from "./style.module.css";

const BrochureCard = ({ name, imgUrl }: BrochureCardProps) => {
  return (
    <div className={styles.brocureCardWrapper}>
      <div className={styles.imageContainer}>
        <span>Latest</span>
        <img src={imgUrl} alt={name} loading="lazy" />
      </div>
      <p>{name}</p>
    </div>
  );
};

export default BrochureCard;
