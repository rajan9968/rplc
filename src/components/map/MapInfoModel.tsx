import React from "react";
import { Button, Modal } from "antd";
import {
  AreaChartOutlined,
  UsergroupAddOutlined,
  TrophyOutlined,
  FireOutlined,
  FileWordOutlined,
  BlockOutlined,
} from "@ant-design/icons";
import { MapInfoModelProps } from "../../types/map";
import styles from "./styles.module.css";
import ModelContent from "./ModelContent";
import Divider from "../divider";
import { useAppSelector } from "../../redux/store";
import { ClusterApiResponseType } from "../../types/api";
import { DistrictState } from "../../types/redux";

const MapInfoModel = ({ open, onOk, onCancel }: MapInfoModelProps) => {
  const district = useAppSelector((state) => state.district) as DistrictState;
  const data: ClusterApiResponseType | null = district.clusterData;

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      destroyOnClose
      footer={null}
      width={400}
    >
      <div className={styles.mapInfoContainer}>
        <ModelContent
          icon={<AreaChartOutlined className={styles.icon} />}
          txt="Area(s):"
          title={Number(data?.area)?.toLocaleString() + " Ha" || "0"}
        />
        <Divider />
        <ModelContent
          icon={<UsergroupAddOutlined className={styles.icon} />}
          txt="Population:"
          title={Number(data?.population)?.toLocaleString() || "0"}
        />
        <Divider />
        <ModelContent
          icon={<TrophyOutlined className={styles.icon} />}
          txt="Cropland:"
          title={Number(data?.coffee)?.toLocaleString() + " Ha" || "0"}
        />
        <Divider />
        <ModelContent
          icon={<FireOutlined className={styles.icon} />}
          txt="Forest:"
          title={Number(data?.forest)?.toLocaleString() + " Ha" || "0"}
        />
        <Divider />
        <ModelContent
          icon={<BlockOutlined className={styles.icon} />}
          txt="Partners:"
          title={Number(data?.total_partners)?.toLocaleString() || "0"}
        />
        <Divider />
        <ModelContent
          icon={<FileWordOutlined className={styles.icon} />}
          txt="Projects:"
          title={Number(data?.total_projects)?.toLocaleString() || "0"}
        />
        <Divider />
        <div className={styles.btnWrapper}>
          <Button type="text" onClick={onOk}>
            View Details
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MapInfoModel;
