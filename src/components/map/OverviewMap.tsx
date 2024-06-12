import React from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import { boundaries } from "../../assets/json/states";
import { OverviewMapProps } from "../../types/map";
import styles from "./styles.module.css";
import { westernMPDistricts } from "./Map";
import TitleListCard from "../cards/TitleListCard";

let center = { lat: 20.473324, lng: 75.7378 };

const dataOnMap: { title: string; list: string[] }[] = [
  {
    title: "Production pillar targets:",
    list: [
      "Increase sustainable cropping intensity to at least 160% in the landscape by 2027",
      "Increase the yield of focussed crops grown in the landscape by 10-25%",
      "Decrease fallow land areas by 5% by converting them to productive land",
      "Reducing upland Wheat/paddy area by 20% in the landscape and replacing them with tree-based and less water intensive native crops (oil-seeds, millets, pulses)",
      "Increase adoption rate of agro forestry-based land use management practices to 30%"
    ],
  },
  {
    title: "Protection pillar targets:",
    list: [
      "Increase the nutrient availability and use efficiency of key nutrients in the soil by 25%",
      "Increase the Soil Organic Carbon (SOC) to 0.1 % in the landscape.",
      "Ensuring that there is no net increase in emissions from agricultural production by 2030.",
      "Reduce crop residue or straw burning incidences by farmers in the landscape by 50%.",
      "Maximise days generated under MGNREGA programme of Government of India towards Integrated Natural Resource Management (including restoration of common lands, and uplands)"
    ],
  },
  {
    title: "Inclusion pillar targets:",
    list: [
      "Increase in the net income of Households in the landscape by 50% through enhancing farming profitability and crop diversification.",
      "Establishing and supporting gender intentional enterprises (bio-resource centres, nurseries, seed banks, farmer collectives, processing units) that support a regenerative landscape.",
      "Develop and submit a robust Gram Panchayat Development Plan (GPDP) to Administrative Blocks covering at least 50% of the intervened villages.",
      "Integrate voice of women and other marginalised communities into village councils and their developmental plans. "
    ],
  },
];

const MapContent = ({ area }: { area: string }) => {
  return (
    <React.Fragment>
      {area === "Chindwara" ? (
        <div className={styles.overviewMapFooter} style={{ top: "300px" }}>
          <h3 className={styles.overviewMapListTitle}>
            Production pillar targets:
          </h3>
          <ul className={styles.overviewMapList}>
            <li>
              Increase sustainable cropping intensity to at least 160% in the
              landscape
            </li>
            <li>
              Increase the yield of focussed crops grown in the landscape by 25%
            </li>
            <li>
              Decrease the fallow land areas and converting them to productive
              land by 5%
            </li>
          </ul>
          <h3 className={styles.overviewMapListTitle}>
            Protection pillar targets:
          </h3>
          <ul className={styles.overviewMapList}>
            <li>
              Increase the nutrient availability and use efficiency of key
              nutrients in the soil by 12.5%
            </li>
            <li>
              Increase the Soil Organic Carbon (SOC) to 1.10% in the landscape
            </li>
            <li>
              Increase the Water Use Efficiency (WUE) of major crops in the
              landscape by 17.5%
            </li>
            <li>
              Reduce the Greenhouse Gas (GHG) Emissions from agricultural
              production by 10%
            </li>
            <li>
              Increase adoption rate of agro-forestry based land use management
              practices to 30%
            </li>
            <li>
              Increase adoption rate of regenerative and sustainable production
              practices to 60%
            </li>
            <li>
              Reduce crop residue or straw burning incidences by farmers in the
              landscape by 50%
            </li>
          </ul>
          <h3 className={styles.overviewMapListTitle}>
            Inclusion pillar targets:
          </h3>
          <ul className={styles.overviewMapList}>
            <li>
              Increase in the net income of Households in the landscape by 30%
              through enhancing farming profitability and crop diversification.
            </li>
            <li>
              Establishing and supporting women led bio-inputs commercial
              production, nature-based solutions’ manufacturing units, quality
              seedlings supply, marketing and service delivery facilities in the
              landscape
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
    if (name === "Chindwara") return featur.properties.DISTRICT === name;
    else if (westernMPDistricts.includes(featur.properties.DISTRICT))
      return true;
    return false;
  };

  const style = (featur: any) => {
    const weight = 2;
    let color = "#254A5D";
    let fillColor = "#254A5D";
    if (featur.properties.DISTRICT === "Chindwara") {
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

  if (name === "Chindwara") {
    center = { lat: 21.100163, lng: 78.938202 };
  }
  return (
    <div className={styles.overviewMap}>
      {center ? (
        <MapContainer
          key={Math.random()}
          attributionControl={false}
          dragging={false}
          doubleClickZoom={false}
          style={{
            height: `${name === "Chindwara" ? "700px" : "800px"}`,
            width: "100%",
            backgroundColor: "transparent",
            position: "static",
            // overflowY: 'auto',
          }}
          center={center}
          zoom={name === "Chindwara" ? 8 : 7}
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
