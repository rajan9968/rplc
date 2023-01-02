import { Modal } from "antd";
import React from "react";
import { EmptyModalProps } from "../../types/modals";
import styles from "./style.module.css";

const EmptyModal = ({ open, onCancel, onOk, children }: EmptyModalProps) => {
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      onOk={onOk}
      footer={!onOk && null}
      className={styles.emptyModalWrapper}
    >
      {children}
    </Modal>
  );
};

export default EmptyModal;
