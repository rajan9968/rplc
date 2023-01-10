import React, { useEffect, useState } from "react";
import { SortAscendingOutlined } from "@ant-design/icons";
import { Button, Empty, Input } from "antd";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import HorizontalCard from "../../../components/cards/HorizontalCard";
import axios from "axios";
import { GET_PROJECTS } from "../../../utils/endpoints";
import { RootState, useAppSelector } from "../../../redux/store";
import moment from "moment";

const Projects = () => {
  const district: any = useAppSelector((state: RootState) => state.district);
  const [projects, setProjects] = useState<{ loading: boolean; data: any }>({
    loading: false,
    data: null,
  });

  const getProjects = async () => {
    const clusterId = district.name === "Chhindwara" ? 3 : 2;
    setProjects((prev) => ({ ...prev, loading: true }));
    try {
      const { data } = await axios.get(
        `${GET_PROJECTS}?cluster_id=${clusterId}&limit=3`
      );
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
        {projects.data?.length ? (
          projects.data.map((project: any) => (
            <HorizontalCard
              key={project.id}
              imgUrl={project.image}
              title={project.title}
              desc={project.description}
              date={moment(project.created_at).format("DD-MM-YYYY")}
            />
          ))
        ) : (
          <Empty />
        )}
      </section>
      {projects.data?.length ? (
        <div className={styles.shoMoreBtnWrapper}>
          <Button>Show more</Button>
        </div>
      ) : null}
    </TabContent>
  );
};

export default Projects;
