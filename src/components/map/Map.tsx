import React from "react";
import { boundaries } from "../../assets/json/states";
import { MapContainer, GeoJSON } from "react-leaflet";
import L from "leaflet";
import styles from "./styles.module.css";
import { useState } from "react";
import MapInfoModel from "./MapInfoModel";
import { useNavigate } from "react-router-dom";
import { setName } from "../../redux/reducers/districtSlice";
import { fetchClusters } from "../../redux/actions/clusterAction";
import { useAppDispatch } from "../../redux/store";
import { EnvironmentFilled } from "@ant-design/icons";
import MapTabs from "./MapTabs";

export const center = { lat: 23.9388, lng: 71.4978 };

export const westernMPDistricts: string[] = [
  "Alirajpur",
  "Barwani",
  "Burhanpur",
  "Dhar",
  "Khandwa",
  "Khargone",
  "Jhabua",
  "Ratlam",
];
const blueDistricts = ["Chindwara"];

const Map = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [infoModel, setInfoModel] = useState<boolean>(false);

  const getDistrictDetails = async (name: string) => {
    name = name === "Chindwara" ? name : "Western MP";
    dispatch(fetchClusters({ name }));
  };

  const onEachFeature = (feature: any, layer: L.Layer) => {
    if (
      [...westernMPDistricts, ...blueDistricts].includes(
        feature.properties.DISTRICT
      )
    ) {
      layer.bindPopup(
        westernMPDistricts.includes(feature.properties.DISTRICT)
          ? "Western MP"
          : feature.properties.DISTRICT === "Chindwara" ? "Chhindwara"
            : feature.properties.DISTRICT
      );
      layer.on({
        click: () => {
          // getDistrictDetails(feature.properties.DISTRICT);
          // setInfoModel(true);
          dispatch(setName(feature.properties.DISTRICT));
          navigate("/district-detail/overview");
        },

        mouseover: () => {
          layer.openPopup();
        },
      });
    }
  };

  const filters = (featur: any) => featur.properties.ST_NM === "Madhya Pradesh";
  const style = (featur: any) => {
    let weight = 1;
    let color = "gray";
    let fillColor = "white";
    if (westernMPDistricts.includes(featur.properties.DISTRICT)) {
      weight = 2;
      color = "#326781";
      fillColor = "#254A5D";
    }
    if (blueDistricts.includes(featur.properties.DISTRICT)) {
      weight = 2;
      color = "#007466";
      fillColor = "#00C7B1";
    }
    return {
      weight,
      color,
      fillColor,
      fillOpacity: 0.9,
    };
  };

  const handleRedirect = () => {
    setInfoModel(false);
    navigate("/district-detail/overview");
  };

  return (
    <div className={styles.mapWrapper}>
      <div className={styles.mapTitle}>
        <EnvironmentFilled className={styles.locationIcon} />
        <h4>Madhya Pradesh</h4>
      </div>
      <MapTabs />
      <MapContainer
        style={{ height: "100%", width: "100vw" }}
        center={center}
        zoom={6}
        zoomControl={false}
        attributionControl={false}
        scrollWheelZoom={false}
        dragging={false}
        doubleClickZoom={false}
      >
        <div
          style={{
            backgroundImage: `url(/WomanOnGrass1.png)`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            opacity: "0.5",
            height: "calc(100vh - 64px)",
            paddingTop: "1rem",
          }}
        >
          <GeoJSON
            data={boundaries}
            onEachFeature={onEachFeature}
            filter={filters}
            style={style}
          />
        </div>
      </MapContainer>
      {infoModel && (
        <MapInfoModel
          open={infoModel}
          onOk={handleRedirect}
          onCancel={() => setInfoModel(false)}
        />
      )}
    </div>
  );
};

export default Map;
