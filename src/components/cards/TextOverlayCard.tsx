import React from "react";
import { TextOverlayCardProps } from "../../types/cards";
import styles from "./style.module.css";

const TextOverlayCard = ({
  imgUrl,
  title,
  description,
  onClick,
}: TextOverlayCardProps) => {
  return (
    <div className={styles.txtOverlayCardWrapper} onClick={onClick}>
      <img src={imgUrl} alt="photo" />
      <div className={styles.txtOverlayCardContent}>
        <h4>{title}</h4>
        <p>{description}</p>
        {/* <ul>
          {list?.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul> */}
      </div>
    </div>
  );
};

export default TextOverlayCard;
