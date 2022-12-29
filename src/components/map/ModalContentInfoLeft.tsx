import React from "react";
import { ModalContentInfoLeftProps } from "../../types/map";
import styles from "./styles.module.css";

const ModalContentInfoLeft = ({ icon, txt }: ModalContentInfoLeftProps) => {
  return (
    <div className={styles.contentLeft}>
      {icon}
      <p>{txt}</p>
    </div>
  );
};

export default ModalContentInfoLeft;
