import React from "react";
import styles from "./loader.module.css";

const Loader = () => {
  return (
    <div className={styles.container}>
      <svg className={styles.svg}>
        <path></path>
      </svg>
      <svg className={styles.svg}>
        <path></path>
      </svg>
    </div>
  );
};

export default Loader;
