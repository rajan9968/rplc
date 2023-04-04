import React, { useEffect } from "react";
import styles from "./styles.module.css";
import { Tabs, TabsProps } from "antd";
import { MapModalContents } from "./MapInfoModel";
import { useAppDispatch } from "../../redux/store";
import { fetchClusters } from "../../redux/actions/clusterAction";
import { useNavigate } from "react-router-dom";

const MapTabs = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const getDistrictDetails = async (name: string) => {
    name = name === "Chhindwara" ? name : "Western MP";
    dispatch(fetchClusters({ name }));
  };

  const handleRedirect = () => {
    navigate("/district-detail/overview");
  };

  useEffect(() => {
    dispatch(fetchClusters({ name: "Chhindwara" }));
  }, []);

  return (
    <div className={styles.mapTabsWrapper}>
      <Tabs
        items={[
          {
            key: "Chhindwara",
            label: "Chindwara",
            children: <MapModalContents onOk={handleRedirect} />,
          },
          {
            key: "western",
            label: "Western MP",
            children: <MapModalContents onOk={handleRedirect} />,
          },
        ]}
        onChange={(acitveKey: string) => getDistrictDetails(acitveKey)}
      />
    </div>
  );
};

export default MapTabs;
