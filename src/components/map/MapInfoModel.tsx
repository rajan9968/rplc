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

const MapInfoModel = ({ open,  onOk, onCancel }: MapInfoModelProps) => {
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
          title="61,461 Ha."
        />
        <Divider />
        <ModelContent
          icon={<UsergroupAddOutlined className={styles.icon} />}
          txt="Population:"
          title="126,561"
          info="According to 2020 data of the GSO of the Vietnam"
        />
        <Divider />
        <ModelContent
          icon={<TrophyOutlined className={styles.icon} />}
          txt="Coffe:"
          title="31,964 Ha."
          info="According to 2020 data from the DCP Dak Lak"
        />
        <Divider />
        <ModelContent
          icon={<FireOutlined className={styles.icon} />}
          txt="Forrest:"
          title="5,673 Ha."
          info="According to 2020 data of the GSO of the Vietnam"
        />
        <Divider />
        <ModelContent
          icon={<FileWordOutlined className={styles.icon} />}
          txt="Projects:"
          title="12"
          info="Total projects implemented up to now"
        />
        <Divider />
        <ModelContent
          icon={<BlockOutlined className={styles.icon} />}
          txt="Partners:"
          title="10"
          info="Total partners involved in the projects in the region"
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
