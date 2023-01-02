import React from "react";
import { UserCardProps } from "../../types/cards";
import styles from "./style.module.css";

const UserCard = ({ imgUrl, name, designation }: UserCardProps) => {
  return (
    <div className={styles.userCardWrapper}>
      <img src={imgUrl} alt="User image" />
      <p className={styles.name}>{name}</p>
      <p className={styles.designation}>{designation}</p>
    </div>
  );
};

export default UserCard;
