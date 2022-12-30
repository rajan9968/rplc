import React from "react";
import { TextOverlayCardProps } from "../../types/cards";
import styles from "./style.module.css";

const TextOverlayCard = ({
  imgUrl,
  title,
  description,
  list,
}: TextOverlayCardProps) => {
  return (
    <div className={styles.txtOverlayCardWrapper}>
      <img src={imgUrl} alt="photo" />
      <div className={styles.txtOverlayCardContent}>
        <h4>{title}</h4>
        <p>{description}</p>
        <ul>
          {list?.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TextOverlayCard;
