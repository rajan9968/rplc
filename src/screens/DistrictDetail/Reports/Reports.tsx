import { FilterOutlined } from "@ant-design/icons";
import { Button, DatePicker, DatePickerProps, Input } from "antd";
import React from "react";
import ImageTitleDescCard from "../../../components/cards/ImageTitleDescCard";
import styles from "./style.module.css";
import image4 from "../../../assets/wireframe/GF_logo.jpg";
import image5 from "../../../assets/wireframe/JayantiLogo.jpg";
import image6 from "../../../assets/wireframe/LF_Symbol_RGB_300dpi_Orange.png";

const Reports = () => {
  const onSearch = (value: string) => console.log(value);
  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  return (
    <div>
      <div className={styles.titleWrapper}>
        <h4>Total 3 Reports</h4>
        <div className={styles.filtersWrapper}>
          <Input.Search placeholder="Search" onSearch={onSearch} />
          <Button shape="round">
            FILTERS <FilterOutlined className={styles.btnIcon} />
          </Button>
          <DatePicker
            onChange={onChange}
            style={{ width: "250px" }}
            picker="year"
          />
        </div>
      </div>
      <section className={styles.cardsSection}>
        <ImageTitleDescCard
          imgUrl={image4}
          title="Lawn management report"
          description=" Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime
          architecto pariatur deserunt. ."
        />
        <ImageTitleDescCard
          imgUrl={image6}
          title="Lawn management report"
          description=" Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime
          architecto pariatur deserunt. Reiciendis dolore esse,"
        />
        <ImageTitleDescCard
          imgUrl={image5}
          title="Lawn management report"
          description=" Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime
          architecto pariatur deserunt. Reiciendis dolore s"
        />
      </section>
    </div>
  );
};

export default Reports;
