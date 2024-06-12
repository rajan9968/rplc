import React from "react";
import { BrochureCardProps } from "../../types/cards";
import styles from "./style.module.css";

const BrochureCard = ({ name, imgUrl, onClick }: BrochureCardProps) => {
  return (
    <div className={styles.brocureCardWrapper} onClick={onClick}>
      <div className={styles.imageContainer}>
        <span>Latest</span>
        <img src={imgUrl} alt={name} loading="lazy" />
      </div>
      <p>{name}</p>
    </div>
  );
};

export default BrochureCard;
