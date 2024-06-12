import React from "react";
import styles from './style.module.css'

const TitleListCard = ({ title, list }: { title: string; list: string[] }) => {
  return (
    <div className={styles.titleListCard}>
      <p>{title}</p>
      <ul>
        {list.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
};

export default TitleListCard;
