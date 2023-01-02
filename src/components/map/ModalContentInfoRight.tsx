import React from "react";
import { ModalContentInfoRightProps } from "../../types/map";
import styles from "./styles.module.css";

const ModalContentInfoRight = ({ title, info }: ModalContentInfoRightProps) => {
  return (
    <div>
      <p className={styles.modalInfoRightTitle}>{title}</p>
      {!!info && <p className={styles.modalInfoRightInfo}>{info}</p>}
    </div>
  );
};

export default ModalContentInfoRight;
