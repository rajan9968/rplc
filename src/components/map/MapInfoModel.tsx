import React from "react";
import { Button, Modal } from "antd";
import {
  AreaChartOutlined,
  UsergroupAddOutlined,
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
import icon from "../../assets/wireframe/cropland.svg";

const MapInfoModel = ({ open, onOk, onCancel }: MapInfoModelProps) => {
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      destroyOnClose
      footer={null}
      width={400}
    >
      <MapModalContents onOk={onOk} />
    </Modal>
  );
};

export default MapInfoModel;

export function MapModalContents({ onOk }: { onOk: () => void }) {
  const district = useAppSelector((state) => state.district) as DistrictState;
  const data: ClusterApiResponseType | null = district.clusterData;

  return (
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
        icon={
          <img
            style={{
              width: "15px",
              marginTop: "-0.4rem",
              marginRight: "0.4rem",
            }}
            src={icon}
          />
        }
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
  );
}
