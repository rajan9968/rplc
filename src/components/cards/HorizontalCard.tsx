import React from "react";
import moment from "moment";
import { HorizontalCardProps } from "../../types/cards";
import styles from "./style.module.css";

const HorizontalCard = ({ imgUrl, title, desc, date, link }: HorizontalCardProps) => {
  const createAncher = () => {
    const titleArr: string[] = title.split(":");
    const ancher = <h4>{titleArr[0]}:  <a href={link} rel="noreferrer" target="_blank">{titleArr[1]}</a></h4>;
    return ancher;
  }
  return (
    <div className={styles.horizontalCardWrapper}>
      <img src={imgUrl} alt="Card image" loading="lazy" />
      <div className={styles.horizontalCarContent}>
        {link ? createAncher() : (<h4>{title}</h4>)}
        <p>{desc}</p>
        {/* <p className={styles.date}>
          {typeof date !== "string" ? moment(date).format("DD/MM/YYYY") : date}
        </p> */}
      </div>
    </div>
  );
};

export default HorizontalCard;
