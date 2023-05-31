import React from "react";
import { HorizontalCardProps } from "../../types/cards";
import styles from "./style.module.css";

const HorizontalCard = ({ imgUrl, title, desc, date, link }: HorizontalCardProps) => {

  const createAncher = (titleHead: string) => {
    const titleArr: string[] = titleHead?.split(":");

    if (titleArr?.length > 1) {
      const ancherTitle = titleArr.pop();
      return titleArr[0]?.split(".")?.map((elem, index) => index !== titleArr[0]?.split(".")?.length - 1 ?
        (<h4 key={elem}>{elem}.<br /></h4>)
        : (<h4 key={elem}>{elem}:  <a href={link} rel="noreferrer" target="_blank">{ancherTitle}</a></h4>)
      );
    } else return <h4>{titleHead}</h4>

  }
  return (
    <div className={styles.horizontalCardWrapper}>
      <img src={imgUrl} alt="Card image" loading="lazy" />
      <div className={styles.horizontalCarContent}>
        {link ? createAncher(title) : (<h4>{title}</h4>)}
        <p>{desc}</p>
        {/* <p className={styles.date}>
          {typeof date !== "string" ? moment(date).format("DD/MM/YYYY") : date}
        </p> */}
      </div>
    </div>
  );
};

export default HorizontalCard;
