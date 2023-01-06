import React, { useEffect, useState } from "react";
import { SortAscendingOutlined } from "@ant-design/icons";
import { Button, Input } from "antd";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import HorizontalCard from "../../../components/cards/HorizontalCard";
import womenAndGrass from "../../../assets/wireframe/Card_Photos/womenAndGrass.png";
import womenAndLaptop from "../../../assets/wireframe/Card_Photos/womenAndLaptop.png";
import womenGathering from "../../../assets/wireframe/Card_Photos/womenGathering.png";
import axios from "axios";
import { GET_PROJECTS } from "../../../utils/endpoints";

const Projects = () => {
  const [projects, setProjects] = useState({ loading: false, data: null });

  const getProjects = async () => {
    setProjects((prev) => ({ ...prev, loading: true }));
    try {
      const { data } = await axios.get(GET_PROJECTS);
      setProjects((prev) => ({ ...prev, data: data.data }));
    } catch (err) {
      console.log(err);
    } finally {
      setProjects((prev) => ({ ...prev, loading: false }));
    }
  };

  const onSearch = (value: string) => console.log(value);

  useEffect(() => {
    getProjects();
  }, []);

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
          imgUrl={womenAndGrass}
          title="Project A"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora."
          date={new Date()}
        />
        <HorizontalCard
          imgUrl={womenAndLaptop}
          title="Project B"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora."
          date={new Date()}
        />
        <HorizontalCard
          imgUrl={womenGathering}
          title="Project C"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aut accusantium velit autem nihil dolor ab soluta eaque facilis. Corrupti debitis exercitationem aliquam, illum natus architecto nihil totam temporibus tempora."
          date={new Date()}
        />
      </section>
    </TabContent>
  );
};

export default Projects;
