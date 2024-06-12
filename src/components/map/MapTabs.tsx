import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { Tabs, TabsProps } from "antd";
import { MapModalContents } from "./MapInfoModel";
import { RootState, useAppDispatch, useAppSelector } from "../../redux/store";
import { fetchClusters } from "../../redux/actions/clusterAction";
import { useNavigate } from "react-router-dom";
import { setName } from "../../redux/reducers/districtSlice";

const MapTabs = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const district: any = useAppSelector((state: RootState) => state.district);

  const [tabValue, setTabValue] = useState<string>("Chindwara");

  const getDistrictDetails = async (name: string) => {
    name = name === "Chindwara" ? name : "Western MP";
    dispatch(fetchClusters({ name }));
  };

  const handleRedirect = (name: string) => {
    dispatch(setName(name));
    navigate("/district-detail/overview");
  };

  useEffect(() => {
    dispatch(fetchClusters({ name: "Chindwara" }));
  }, []);

  useEffect(() => {
    if (district.name === "Chindwara") setTabValue("Chindwara");
    else setTabValue("western");
  }, [district]);

  return (
    <div className={styles.mapTabsWrapper}>
      <Tabs
        items={[
          {
            key: "western",
            label: "Western MP Compact",
            children: (
              <MapModalContents onOk={() => handleRedirect("western")} />
            ),
          },
          {
            key: "Chindwara",
            label: "Chhindwara Compact",
            children: (
              <MapModalContents onOk={() => handleRedirect("Chindwara")} />
            ),
          },
        ]}
        activeKey={tabValue}
        onChange={(acitveKey: string) => {
          setTabValue(acitveKey);
          getDistrictDetails(acitveKey);
          dispatch(setName(acitveKey));
        }}
      />
    </div>
  );
};

export default MapTabs;
