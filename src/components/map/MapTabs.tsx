import React, { useEffect } from "react";
import styles from "./styles.module.css";
import { Tabs, TabsProps } from "antd";
import { MapModalContents } from "./MapInfoModel";
import { useAppDispatch } from "../../redux/store";
import { fetchClusters } from "../../redux/actions/clusterAction";

const items: TabsProps["items"] = [
  {
    key: "Chhindwara",
    label: "Chindwara",
    children: <MapModalContents />,
  },
  {
    key: "western",
    label: "Western MP",
    children: <MapModalContents />,
  },
];

const MapTabs = () => {
  const dispatch = useAppDispatch();

  const getDistrictDetails = async (name: string) => {
    name = name === "Chhindwara" ? name : "Western MP";
    dispatch(fetchClusters({ name }));
  };

  useEffect(() => {
    dispatch(fetchClusters({ name: "Chhindwara" }));
  }, []);

  return (
    <div className={styles.mapTabsWrapper}>
      <Tabs
        items={items}
        onChange={(acitveKey: string) => getDistrictDetails(acitveKey)}
      />
    </div>
  );
};

export default MapTabs;
