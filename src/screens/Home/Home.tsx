import React from "react";
import MetaData from "../../components/layout/MetaData";
import "leaflet/dist/leaflet.css";
import Map from "../../components/map";

const Home = () => {
  return (
    <div>
      <MetaData title="IDH" />
      <Map />
    </div>
  );
};

export default Home;
