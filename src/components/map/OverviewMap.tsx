import React from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import { boundaries } from "../../assets/json/states";
import { OverviewMapProps } from "../../types/map";
import styles from "./styles.module.css";
import { CheckCircleOutlined, PauseCircleOutlined } from "@ant-design/icons";
import { westernMPDistricts } from "./Map";
import TitleListCard from "../cards/TitleListCard";

let center = { lat: 20.8388, lng: 76.7378 };

const dataOnMap: { title: string; list: string[] }[] = [
  {
    title: "Production pillar targets:",
    list: [
      "Increase sustainable cropping intensity to at least XX% in the landscape",
      "Increase the yield of focussed crops grown in the landscape by XX%",
      "Decrease the fallow land areas and converting them to productive land by X%",
    ],
  },
  {
    title: "Protection pillar targets:",
    list: [
      "Increase the nutrient availability and use efficiency of key nutrients in the soil by XX%",
      "Increase the Soil Organic Carbon (SOC) to X % in the landscape",
      "Increase the Water Use Efficiency (WUE) of major crops in the landscape by XX%",
      "Reduce the Greenhouse Gas (GHG) Emissions from agricultural production by XX%",
      "Increase adoption rate of agro-forestry based land use management practices to XX%",
      "Increase adoption rate of regenerative and sustainable production practices to XX%",
      "Reduce crop residue or straw burning incidences by farmers in the landscape by XX%",
    ],
  },
  {
    title: "Inclusion pillar targets:",
    list: [
      "Increase in the net income of Households in the landscape by XX% through enhancing farming profitability and crop diversification.",
      "Establishing and supporting women led bio-inputs commercial production, nature-based solutions’ manufacturing units, quality seedlings supply, marketing and service delivery facilities in the landscape",
    ],
  },
];

const MapContent = ({ area }: { area: string }) => {
  return (
    <React.Fragment>
      {area === "Chhindwara" ? (
        <div className={styles.overviewMapFooter} style={{top: "450px"}}>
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
              <span>543654</span> - Improving The Efficiency Of Replanting
              Promotes The Improvement Of The Old Garden System In Di Linh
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
      ) : (
        <div className={styles.overviewMapFooter}>
          {dataOnMap.map((data) => (
            <TitleListCard
              key={data.title}
              title={data.title}
              list={data.list}
            />
          ))}
        </div>
      )}
    </React.Fragment>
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
    center = { lat: 21.5388, lng: 78.7378 };
  }
  return (
    <div className={styles.overviewMap}>
      {center ? (
        <MapContainer
          attributionControl={false}
          dragging={false}
          doubleClickZoom={false}
          style={{
            // height: "600px",
            height: `${name === "Chhindwara" ? "700px" : "600px"}`,
            width: "100%",
            backgroundColor: "transparent",
            // backgroundColor: "orange",
            // overflowY: "auto",
            position: "static",
          }}
          center={center}
          zoom={name === "Chhindwara" ? 8 : 7}
          zoomControl={false}
          scrollWheelZoom={false}
        >
          <MapContent area={name} />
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
