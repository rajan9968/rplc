import React from "react";
import { DatePicker } from "antd";
import { MapContainer, GeoJSON } from "react-leaflet";
import { boundaries } from "../../assets/json/states";
import { OverviewMapProps } from "../../types/map";
import styles from "./styles.module.css";
import { CheckCircleOutlined, PauseCircleOutlined } from "@ant-design/icons";
import { westernMPDistricts } from "./Map";

let center = { lat: 21.8388, lng: 76.7378 };

const MapContent = () => {
  return (
    <div className={styles.overviewMapFooter}>
      <ul className={styles.overviewMapList}>
        <li>70% of farmers increase their icome by 15%</li>
        <li>70% of coffee area has medium and high intercopping density</li>
        <li>100% of farmers apply good farming practicess</li>
      </ul>
      <h3 className={styles.overviewMapListTitle}>
        <PauseCircleOutlined className={styles.overviewMapListIcon} />
        List of project in progress
      </h3>
      <ul className={styles.overviewMapListSecondary}>
        <li>
          <span>178439</span> - Sustainable Development Of Landscape Of
          Minilandscape In The Central Highlands Provinces
        </li>
        <li>
          <span>543654</span> - Improving The Efficiency Of Replanting Promotes
          The Improvement Of The Old Garden System In Di Linh
        </li>
      </ul>
      <h3 className={styles.overviewMapListTitle}>
        <CheckCircleOutlined className={styles.overviewMapListIcon} />
        List of completed projects
      </h3>
      <ul className={styles.overviewMapListSecondary}>
        <li>
          <span>345566</span> - Raising Awareness Of Households About
          Sustainable Farming And Economic Impact In Di Linh
        </li>
      </ul>
    </div>
  );
};

const OverviewMap = ({ name }: OverviewMapProps) => {
  const onEachFeature = (feature: any, layer: L.Layer) => {
    if (westernMPDistricts.includes(feature.properties.DISTRICT)) {
      layer.bindPopup(feature.properties.DISTRICT);
      layer.on({
        mouseover: () => {
          layer.openPopup();
        },
      });
    }
  };

  const filters = (featur: any) => {
    if (name === "Chhindwara") return featur.properties.DISTRICT === name;
    else if (westernMPDistricts.includes(featur.properties.DISTRICT))
      return true;
    return false;
  };

  const style = (featur: any) => {
    const weight = 2;
    let color = "#254A5D";
    let fillColor = "#254A5D";
    if (featur.properties.DISTRICT === "Chhindwara") {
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

  if (name === "Chhindwara") {
    center = { lat: 21.8388, lng: 78.7378 };
  }
  return (
    <div className={styles.overviewMap}>
      {center ? (
        <MapContainer
          attributionControl={false}
          dragging={false}
          doubleClickZoom={false}
          style={{
            minHeight: "100vh",
            width: "100%",
            backgroundColor: "transparent",
          }}
          center={center}
          zoom={name === "Chhindwara" ? 8 : 7}
          zoomControl={false}
          scrollWheelZoom={false}
        >
          <div className={styles.overviewMapTitle}>
            <h3>Phase Target</h3>
            <DatePicker.RangePicker picker="year" />
          </div>
          <MapContent />
          <GeoJSON
            data={boundaries}
            filter={filters}
            style={style}
            onEachFeature={onEachFeature}
          />
        </MapContainer>
      ) : null}
    </div>
  );
};

export default OverviewMap;
