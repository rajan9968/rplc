import MetaData from "../../components/layout/MetaData";
import { useAppDispatch, useAppSelector } from "../../redux/reduxHooks";
import { ProductState } from "../../types/redux";
import "leaflet/dist/leaflet.css";
import Map from "../../components/map";

const Home = () => {
  const product: ProductState = useAppSelector((state) => state.product);
  const dispatch = useAppDispatch();

  return (
    <div>
      <MetaData title="IDH" />
      <Map />
    </div>
  );
};

export default Home;
