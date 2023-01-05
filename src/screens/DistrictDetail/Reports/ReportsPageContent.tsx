import React from "react";
import { Button, Collapse, DatePicker, DatePickerProps, Input } from "antd";
import styles from "./style.module.css";
import TextOverlayCard from "../../../components/cards/TextOverlayCard";
import ImageTitleDescCard from "../../../components/cards/ImageTitleDescCard";
import waterImage from "../../../assets/wireframe/Card_Photos/water.png";
import womenAndLaptop from "../../../assets/wireframe/Card_Photos/womenAndLaptop.png";
import frutesImage from "../../../assets/wireframe/Card_Photos/fruitesAndVeg.png";
import oldWomenWithLaptop from "../../../assets/wireframe/Card_Photos/oldWomenWithLaptop.png";
import teacherImg from "../../../assets/wireframe/Card_Photos/teacher.png";
import { ReportsPageContentProps } from "../../../types/reports";

const list = [
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
];

const ReportsPageContent = ({ source }: ReportsPageContentProps) => {
  const onSearch = (value: string) => console.log(value);
  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  const handleCardClick = () => {
    // setShowDetail(true);
  };

  return (
    <React.Fragment>
      <div className={styles.titleWrapper}>
        <h4>Total 3 Reports</h4>
        <div className={styles.filtersWrapper}>
          <Input.Search placeholder="Search" onSearch={onSearch} />
          <DatePicker
            onChange={onChange}
            style={{ width: "250px" }}
            picker="year"
          />
        </div>
      </div>

      <section className={styles.cardsSection}>
        <ImageTitleDescCard
          imgUrl={waterImage}
          title="Report 1"
          description=" Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime
          architecto pariatur deserunt. ."
          onClick={handleCardClick}
        />
        <ImageTitleDescCard
          imgUrl={frutesImage}
          title="Report 2"
          description=" Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime
          architecto pariatur deserunt. Reiciendis dolore esse,"
          onClick={handleCardClick}
        />
        <ImageTitleDescCard
          imgUrl={womenAndLaptop}
          title="Report 2"
          description=" Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime
          architecto pariatur deserunt. Reiciendis dolore s"
          onClick={handleCardClick}
        />
      </section>
      <div className={styles.successStoriesCardsBtnWrapper}>
        <Button>Show more</Button>
      </div>
      {source === "Reports" && (
        <section className={styles.successStories}>
          <Collapse expandIconPosition="end">
            <Collapse.Panel header="Success Stories" key="1">
              <div className={styles.successStoriesCardsWrapper}>
                <TextOverlayCard
                  imgUrl={oldWomenWithLaptop}
                  title="Success story 1"
                  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
                  list={list}
                />
                <TextOverlayCard
                  imgUrl={teacherImg}
                  title="Success story 2"
                  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
                  list={list}
                />
                <TextOverlayCard
                  imgUrl={womenAndLaptop}
                  title="Success story 2"
                  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
                  list={list}
                />
              </div>
              <div className={styles.successStoriesCardsBtnWrapper}>
                <Button>Show more</Button>
              </div>
            </Collapse.Panel>
          </Collapse>
        </section>
      )}
    </React.Fragment>
  );
};

export default ReportsPageContent;
