import { boundaries } from "../../assets/json/states";
import { MapContainer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import styles from "./styles.module.css";
import { useState } from "react";
import MapInfoModel from "./MapInfoModel";
import { useNavigate } from "react-router-dom";

export const center = { lat: 23.8388, lng: 78.7378 };

const yellowDistricts: string[] = [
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

  const [infoModel, setInfoModel] = useState({
    open: false,
    name: "",
  });

  const onEachFeature = (feature: any, layer: L.Layer) => {
    if (
      [...yellowDistricts, ...blueDistricts].includes(
        feature.properties.DISTRICT
      )
    ) {
      layer.bindPopup(feature.properties.DISTRICT);
      layer.on({
        click: (e: any) => {
          setInfoModel({
            open: true,
            name: feature.properties.DISTRICT,
          });
        },

        mouseover: (e: any) => {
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
    if (yellowDistricts.includes(featur.properties.DISTRICT)) {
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

  const handleOnOk = (name: string) => {
    setInfoModel({ open: false, name: "" });
    navigate("/district-detail", { state: { name } });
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
          <img src="src/assets/wireframe/mp.jpg" alt="mp" />
          <h4>Madhya Pradesh</h4>
        </div>
        <GeoJSON
          data={boundaries}
          onEachFeature={onEachFeature}
          filter={filters}
          style={style}
        />
      </MapContainer>
      {infoModel.open && (
        <MapInfoModel
          open={infoModel.open}
          name={infoModel.name}
          onOk={handleOnOk}
          onCancel={() => setInfoModel({ open: false, name: "" })}
        />
      )}
    </div>
  );
};

export default Map;
