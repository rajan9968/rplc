import React from "react";
import { boundaries } from "../../assets/json/states";
import { MapContainer, GeoJSON } from "react-leaflet";
import axios from "axios";
import L from "leaflet";
import styles from "./styles.module.css";
import { useState } from "react";
import MapInfoModel from "./MapInfoModel";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setName } from "../../redux/reducers/districtSlice";
import mpImage from "../../assets/wireframe/mp.png";
import { GET_CLUSTER_DETAILS } from "../../utils/endpoints";
import { ClusterApiResponseType } from "../../types/api";

export const center = { lat: 23.8388, lng: 78.7378 };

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
const blueDistricts = ["Chhindwara"];

const Map = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [infoModel, setInfoModel] = useState<boolean>(false);
  const [clusterData, setClusterData] = useState<ClusterApiResponseType | null>(
    null
  );

  const getDistrictDetails = async (name: string) => {
    name = name === "Chhindwara" ? name : "Western MP";
    try {
      const { data } = await axios.get(`${GET_CLUSTER_DETAILS}?name=${name}`);
      setClusterData(data?.data[0] || null);
    } catch (err) {
      console.log("err: ", err.message);
    }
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
          : feature.properties.DISTRICT
      );
      layer.on({
        click: () => {
          getDistrictDetails(feature.properties.DISTRICT);
          dispatch(setName(feature.properties.DISTRICT));
          setInfoModel(true);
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
      color = "#254A5D";
      fillColor = "#254A5D";
    }
    if (blueDistricts.includes(featur.properties.DISTRICT)) {
      weight = 2;
      color = "#00C7B1";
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
    navigate("/district-detail/overview", { state: clusterData });
  };

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        style={{ height: "100%", width: "100vw" }}
        center={center}
        zoom={7}
        zoomControl={false}
        attributionControl={false}
      >
        <div className={styles.mapTitle}>
          <img src={mpImage} alt="mp" loading="lazy" />
          <h4>Madhya Pradesh</h4>
        </div>
        <GeoJSON
          data={boundaries}
          onEachFeature={onEachFeature}
          filter={filters}
          style={style}
        />
      </MapContainer>
      {infoModel && (
        <MapInfoModel
          open={infoModel}
          onOk={handleRedirect}
          data={clusterData}
          onCancel={() => setInfoModel(false)}
        />
      )}
    </div>
  );
};

export default Map;
