import React from "react";
import { SortAscendingOutlined } from "@ant-design/icons";
import { Button, Input } from "antd";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import HorizontalCard from "../../../components/cards/HorizontalCard";
import image4 from "../../../assets/wireframe/COFE.jpg";
import image5 from "../../../assets/wireframe/JayantiLogo.jpg";
import image6 from "../../../assets/wireframe/Srijan.jpg";

const Projects = () => {
  const onSearch = (value: string) => console.log(value);
  return (
    <TabContent>
      <div className={styles.titleWrapper}>
        <h4>Total 3 Projects</h4>
        <div className={styles.filtersWrapper}>
          <Input.Search placeholder="Search" onSearch={onSearch} />
          <Button shape="round">
            Sort By <SortAscendingOutlined className={styles.btnIcon} />
          </Button>
        </div>
      </div>
      <section className={styles.mainSection}>
        <HorizontalCard
          imgUrl={image4}
          title="Project A"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora."
          date={new Date()}
        />
        <HorizontalCard
          imgUrl={image5}
          title="Project B"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora."
          date={new Date()}
        />
        <HorizontalCard
          imgUrl={image6}
          title="Project C"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora."
          date={new Date()}
        />
      </section>
    </TabContent>
  );
};

export default Projects;
