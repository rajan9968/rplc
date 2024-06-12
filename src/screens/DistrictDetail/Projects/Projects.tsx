import React, { useEffect, useState } from "react";
import moment from "moment";
import axios from "axios";
import { SortAscendingOutlined } from "@ant-design/icons";
import { Button, Empty, Input } from "antd";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import HorizontalCard from "../../../components/cards/HorizontalCard";
import { GET_PROJECTS } from "../../../utils/endpoints";
import { RootState, useAppSelector } from "../../../redux/store";
import { ResponseDataType } from "../../../types/reports";
import RequestLoader from "../../../components/loader/RequestLoader";

const Projects = () => {
  const district: any = useAppSelector((state: RootState) => state.district);
  const [limit, setLimit] = useState<number | string>(3);
  const [projects, setProjects] = useState<ResponseDataType>({
    loading: false,
    data: null,
    total: 0,
  });

  const getProjects = async () => {
    const clusterId = district.name === "Chindwara" ? 3 : 2;
    setProjects((prev) => ({ ...prev, loading: true }));
    try {
      const { data } = await axios.get(
        `${GET_PROJECTS}?cluster_id=${clusterId}&limit=${limit}`
      );
      setProjects((prev) => ({ ...prev, data: data.data, total: data.total }));
    } catch (err) {
      console.log(err);
    } finally {
      setProjects((prev) => ({ ...prev, loading: false }));
    }
  };

  const onSearch = (value: string) => console.log(value);

  useEffect(() => {
    getProjects();
  }, [limit]);

  return (
    <TabContent>
      <div className={styles.titleWrapper}>
        <h4>Total 3 Projects</h4>
        <div className={styles.filtersWrapper}>
          <Input.Search placeholder="Search" onSearch={onSearch} />
          {/* <Button shape="round">
            Sort By <SortAscendingOutlined className={styles.btnIcon} />
          </Button> */}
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
              link={project?.link}
              date={moment(project.created_at).format("DD-MM-YYYY")}
            />
          ))
        ) : projects.loading ? (
          <RequestLoader />
        ) : (
          <Empty />
        )}
      </section>
      {projects.data?.length ? (
        <div className={styles.shoMoreBtnWrapper}>
          <Button
            onClick={() => setLimit((prev) => Number(prev) + 3)}
            disabled={projects.data?.length <= Number(projects.total)}
          >
            Show more
          </Button>
        </div>
      ) : null}
    </TabContent>
  );
};

export default Projects;
