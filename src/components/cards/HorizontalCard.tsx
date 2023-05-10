import React from "react";
import moment from "moment";
import { HorizontalCardProps } from "../../types/cards";
import styles from "./style.module.css";

const HorizontalCard = ({ imgUrl, title, desc, date }: HorizontalCardProps) => {
  return (
    <div className={styles.horizontalCardWrapper}>
      <img src={imgUrl} alt="Card image" loading="lazy" />
      <div className={styles.horizontalCarContent}>
        <h4>{title}</h4>
        <p>{desc}</p>
        {/* <p className={styles.date}>
          {typeof date !== "string" ? moment(date).format("DD/MM/YYYY") : date}
        </p> */}
      </div>
    </div>
  );
};

export default HorizontalCard;
