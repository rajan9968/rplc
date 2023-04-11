import React from "react";
import { ImageTitleDescCardProps } from "../../types/cards";
import styles from "./style.module.css";

const ImageTitleDescCard = ({
  imgUrl,
  title,
  description,
  onClick,
}: ImageTitleDescCardProps) => {
  return (
    <div className={styles.imgTitleDescCardWrapper} onClick={onClick}>
      <img src={imgUrl} alt="Photo" loading="lazy" />
      <div className={styles.imgTitleDescCardContent}>
        <h4>{title}</h4>
        {/* <p>{description}</p> */}
      </div>
    </div>
  );
};

export default ImageTitleDescCard;
