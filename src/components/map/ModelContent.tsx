import React from "react";
import { ModalContentProps } from "../../types/map";
import ModalContentInfoLeft from "./ModalContentInfoLeft";
import ModalContentInfoRight from "./ModalContentInfoRight";
import styles from "./styles.module.css";

const ModelContent = ({ icon, txt, title, info }: ModalContentProps) => {
  return (
    <div className={styles.modalContent}>
      <ModalContentInfoLeft icon={icon} txt={txt} />
      <ModalContentInfoRight title={title} info={info} />
    </div>
  );
};

export default ModelContent;
